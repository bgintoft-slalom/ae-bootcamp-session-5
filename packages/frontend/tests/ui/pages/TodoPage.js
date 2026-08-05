/**
 * TodoPage - Page Object Model for Todo Application
 * Encapsulates UI interactions and selectors for maintainability
 */
export class TodoPage {
  constructor(page) {
    this.page = page;
    
    // Selectors defined once - accessibility-first approach
    this.todoInput = page.getByPlaceholder('What needs to be done?');
    this.addButton = page.getByRole('button', { name: /add/i });
    this.todoList = page.getByRole('list');
  }
  
  /**
   * Navigate to the application
   */
  async goto() {
    await this.page.goto('http://localhost:3000');
    await this.page.waitForLoadState('networkidle');
  }
  
  /**
   * Add a new todo item
   * @param {string} text - The todo text
   */
  async addTodo(text) {
    await this.todoInput.fill(text);
    await this.addButton.click();
    // Wait for state change, not arbitrary timeout
    await this.page.waitForSelector(`text=${text}`, { timeout: 5000 });
  }
  
  /**
   * Get a todo item by its text
   * @param {string} text - The todo text
   * @returns {Locator} The todo element
   */
  getTodoByText(text) {
    return this.page.getByText(text, { exact: true });
  }
  
  /**
   * Toggle a todo's completion status
   * @param {string} text - The todo text
   */
  async toggleTodo(text) {
    const todo = this.getTodoByText(text);
    const container = todo.locator('..');
    const checkbox = container.getByRole('checkbox');
    await checkbox.click();
    // Wait for state change
    await this.page.waitForTimeout(100);
  }
  
  /**
   * Delete a todo item
   * @param {string} text - The todo text
   */
  async deleteTodo(text) {
    const todo = this.getTodoByText(text);
    const container = todo.locator('..');
    const deleteBtn = container.getByRole('button', { name: /delete/i });
    await deleteBtn.click();
    // Wait for element to be removed
    await this.page.waitForSelector(`text=${text}`, { state: 'detached', timeout: 5000 });
  }
  
  /**
   * Edit a todo item
   * @param {string} oldText - Current todo text
   * @param {string} newText - New todo text
   */
  async editTodo(oldText, newText) {
    const todo = this.getTodoByText(oldText);
    const container = todo.locator('..');
    
    // Click the edit button
    const editBtn = container.getByRole('button', { name: /edit todo/i });
    await editBtn.click();
    
    // Wait for edit input to appear and find it within the list
    await this.page.waitForTimeout(200);
    const editInput = this.todoList.getByRole('textbox').first();
    await editInput.clear();
    await editInput.fill(newText);
    
    // Click Save button
    const saveBtn = this.page.getByRole('button', { name: /save/i });
    await saveBtn.click();
    
    // Wait for updated text to appear
    await this.page.waitForSelector(`text=${newText}`, { timeout: 5000 });
  }
  
  /**
   * Get the count of todo items
   * @returns {Promise<number>} Number of todos
   */
  async getTodoCount() {
    const todos = await this.todoList.locator('li').count();
    return todos;
  }
  
  /**
   * Check if a todo is marked as completed
   * @param {string} text - The todo text
   * @returns {Promise<boolean>} True if completed
   */
  async isTodoCompleted(text) {
    const todo = this.getTodoByText(text);
    const container = todo.locator('..');
    const checkbox = container.getByRole('checkbox');
    return await checkbox.isChecked();
  }
  
  /**
   * Get error message if displayed
   * @returns {Locator} Error message element
   */
  getErrorMessage() {
    return this.page.getByText(/failed to/i);
  }
}
