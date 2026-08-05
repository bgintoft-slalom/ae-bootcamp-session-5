/**
 * End-to-End UI Tests for Todo Application
 * Tests critical user journeys: create, toggle, delete, edit, and error handling
 * Maximum 5 tests per test-engineer guidelines
 */
const { test, expect } = require('@playwright/test');
const { TodoPage } = require('./pages/TodoPage');

test.describe('Todo Application - Critical User Journeys', () => {
  let todoPage;
  
  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });
  
  test('user can create a new todo', async () => {
    // Add a new todo item
    await todoPage.addTodo('Buy groceries');
    
    // Verify todo is visible in the list
    const todo = todoPage.getTodoByText('Buy groceries');
    await expect(todo).toBeVisible();
    
    // Verify todo count increased
    const count = await todoPage.getTodoCount();
    expect(count).toBeGreaterThan(0);
  });
  
  test('user can toggle todo completion status', async () => {
    // Add a todo first
    await todoPage.addTodo('Finish report');
    
    // Toggle completion
    await todoPage.toggleTodo('Finish report');
    
    // Verify todo is marked as completed
    const isCompleted = await todoPage.isTodoCompleted('Finish report');
    expect(isCompleted).toBe(true);
    
    // Toggle back to incomplete
    await todoPage.toggleTodo('Finish report');
    const isIncomplete = await todoPage.isTodoCompleted('Finish report');
    expect(isIncomplete).toBe(false);
  });
  
  test('user can delete a todo', async () => {
    // Add a todo first
    await todoPage.addTodo('Delete me');
    
    // Verify it exists
    const todoBeforeDelete = todoPage.getTodoByText('Delete me');
    await expect(todoBeforeDelete).toBeVisible();
    
    // Delete the todo
    await todoPage.deleteTodo('Delete me');
    
    // Verify todo is removed
    const todoAfterDelete = todoPage.getTodoByText('Delete me');
    await expect(todoAfterDelete).not.toBeVisible();
  });
  
  test('user can edit an existing todo', async () => {
    // Add a todo first
    await todoPage.addTodo('Original text');
    
    // Verify original text exists
    const originalTodo = todoPage.getTodoByText('Original text');
    await expect(originalTodo).toBeVisible();
    
    // Edit the todo
    await todoPage.editTodo('Original text', 'Updated text');
    
    // Verify updated text appears
    const updatedTodo = todoPage.getTodoByText('Updated text');
    await expect(updatedTodo).toBeVisible();
    
    // Verify original text is gone
    const oldTodo = todoPage.getTodoByText('Original text');
    await expect(oldTodo).not.toBeVisible();
  });
  
  test('user sees error message when API fails', async ({ page }) => {
    // Intercept API calls and simulate failure
    await page.route('**/api/todos', (route) => {
      route.abort('failed');
    });
    
    // Attempt to add a todo
    await todoPage.todoInput.fill('This will fail');
    await todoPage.addButton.click();
    
    // Wait a moment for error to appear
    await page.waitForTimeout(1000);
    
    // Verify error message is displayed
    const errorMessage = todoPage.getErrorMessage();
    await expect(errorMessage).toBeVisible();
  });
});