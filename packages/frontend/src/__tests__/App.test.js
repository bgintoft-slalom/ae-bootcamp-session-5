import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from '../App';

// Create a test query client
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

// Mock fetch for tests
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve([]),
  })
);

test('renders TODO App heading', async () => {
  const testQueryClient = createTestQueryClient();

  render(
    <QueryClientProvider client={testQueryClient}>
      <App />
    </QueryClientProvider>
  );

  const headingElement = await screen.findByText(/TODO App/i);
  expect(headingElement).toBeInTheDocument();
});

describe('Delete Functionality', () => {
  test('should display delete button for each todo', async () => {
    const testQueryClient = createTestQueryClient();
    const mockTodos = [
      { id: 1, title: 'Test Todo 1', completed: false },
      { id: 2, title: 'Test Todo 2', completed: true },
    ];

    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTodos),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    // Wait for todos to load
    await screen.findByText('Test Todo 1');

    // Each todo should have a delete button (identified by DeleteIcon)
    const deleteIcons = screen.getAllByTestId('DeleteIcon');
    expect(deleteIcons).toHaveLength(2);
  });

  test('should call DELETE API when delete button is clicked', async () => {
    const user = userEvent.setup();
    const testQueryClient = createTestQueryClient();
    const mockTodos = [
      { id: 1, title: 'Test Todo 1', completed: false },
    ];

    // Mock initial fetch
    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTodos),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    await screen.findByText('Test Todo 1');

    // Mock delete request
    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({}),
      })
    );

    // Mock refetch after delete
    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      })
    );

    const deleteButton = screen.getByRole('button', { name: /delete todo/i });
    await user.click(deleteButton);

    // Verify DELETE API was called
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        '/api/todos/1',
        expect.objectContaining({
          method: 'DELETE',
        })
      );
    });
  });

  test('should remove todo from list after successful delete', async () => {
    const user = userEvent.setup();
    const testQueryClient = createTestQueryClient();
    const mockTodos = [
      { id: 1, title: 'Test Todo 1', completed: false },
      { id: 2, title: 'Test Todo 2', completed: false },
    ];

    // Mock initial fetch
    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTodos),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    await screen.findByText('Test Todo 1');
    await screen.findByText('Test Todo 2');

    // Mock delete request
    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({}),
      })
    );

    // Mock refetch after delete - todo 1 is now gone
    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([mockTodos[1]]),
      })
    );

    const deleteButtons = screen.getAllByRole('button', { name: /delete todo/i });
    await user.click(deleteButtons[0]); // Delete first todo

    // Wait for todo to be removed
    await waitFor(() => {
      expect(screen.queryByText('Test Todo 1')).not.toBeInTheDocument();
    });
    
    // Second todo should still be there
    expect(screen.getByText('Test Todo 2')).toBeInTheDocument();
  });
});

describe('Stats Calculation', () => {
  test('should display correct count of incomplete todos', async () => {
    const testQueryClient = createTestQueryClient();
    const mockTodos = [
      { id: 1, title: 'Todo 1', completed: false },
      { id: 2, title: 'Todo 2', completed: false },
      { id: 3, title: 'Todo 3', completed: true },
    ];

    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTodos),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    // Wait for todos to load
    await screen.findByText('Todo 1');

    // Should show 2 items left (incomplete)
    expect(screen.getByText('2 items left')).toBeInTheDocument();
  });

  test('should display correct count of completed todos', async () => {
    const testQueryClient = createTestQueryClient();
    const mockTodos = [
      { id: 1, title: 'Todo 1', completed: false },
      { id: 2, title: 'Todo 2', completed: true },
      { id: 3, title: 'Todo 3', completed: true },
    ];

    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTodos),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    // Wait for todos to load
    await screen.findByText('Todo 1');

    // Should show 2 completed
    expect(screen.getByText('2 completed')).toBeInTheDocument();
  });

  test('should show 0 for both stats when no todos exist', async () => {
    const testQueryClient = createTestQueryClient();

    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    // Wait for component to render
    await screen.findByText(/TODO App/i);

    // Should show 0 for both
    expect(screen.getByText('0 items left')).toBeInTheDocument();
    expect(screen.getByText('0 completed')).toBeInTheDocument();
  });
});

describe('Empty State', () => {
  test('should display empty state message when no todos exist', async () => {
    const testQueryClient = createTestQueryClient();

    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    // Wait for loading to complete and empty state to appear
    await waitFor(() => {
      expect(screen.getByText(/no todos yet/i)).toBeInTheDocument();
    });
  });

  test('should not display empty state message when todos exist', async () => {
    const testQueryClient = createTestQueryClient();
    const mockTodos = [
      { id: 1, title: 'Test Todo', completed: false },
    ];

    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTodos),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    // Wait for todos to load
    await screen.findByText('Test Todo');

    // Should not show empty state message
    expect(screen.queryByText(/no todos yet/i)).not.toBeInTheDocument();
  });
});

describe('Error Handling', () => {
  test('should display error message when API fetch fails', async () => {
    const testQueryClient = createTestQueryClient();

    // Mock fetch to fail
    global.fetch.mockImplementationOnce(() =>
      Promise.reject(new Error('Network error'))
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    // Wait for error message to appear
    await waitFor(() => {
      expect(screen.getByText(/error loading todos/i)).toBeInTheDocument();
    });
  });

  test('should not display error message when API fetch succeeds', async () => {
    const testQueryClient = createTestQueryClient();
    const mockTodos = [
      { id: 1, title: 'Test Todo', completed: false },
    ];

    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTodos),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    // Wait for todos to load
    await screen.findByText('Test Todo');

    // Should not show error message
    expect(screen.queryByText(/error loading todos/i)).not.toBeInTheDocument();
  });
});

describe('Edit Functionality', () => {
  test('should display edit button for each todo', async () => {
    const testQueryClient = createTestQueryClient();
    const mockTodos = [
      { id: 1, title: 'Test Todo 1', completed: false },
      { id: 2, title: 'Test Todo 2', completed: true },
    ];

    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTodos),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    // Wait for todos to load
    await screen.findByText('Test Todo 1');

    // Each todo should have an edit button (identified by EditIcon)
    const editIcons = screen.getAllByTestId('EditIcon');
    expect(editIcons).toHaveLength(2);
  });

  test('should show input field when edit button is clicked', async () => {
    const user = userEvent.setup();
    const testQueryClient = createTestQueryClient();
    const mockTodos = [
      { id: 1, title: 'Original Title', completed: false },
    ];

    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTodos),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    await screen.findByText('Original Title');

    const editButton = screen.getByRole('button', { name: /edit todo/i });
    await user.click(editButton);

    // Should show input field with current title
    const input = screen.getByDisplayValue('Original Title');
    expect(input).toBeInTheDocument();
  });

  test('should update todo when save is clicked after editing', async () => {
    const user = userEvent.setup();
    const testQueryClient = createTestQueryClient();
    const mockTodos = [
      { id: 1, title: 'Original Title', completed: false },
    ];

    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTodos),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    await screen.findByText('Original Title');

    // Click edit button
    const editButton = screen.getByRole('button', { name: /edit todo/i });
    await user.click(editButton);

    // Change the title
    const input = screen.getByDisplayValue('Original Title');
    await user.clear(input);
    await user.type(input, 'Updated Title');

    // Mock the update API call
    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ id: 1, title: 'Updated Title', completed: false }),
      })
    );

    // Mock refetch after update
    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([{ id: 1, title: 'Updated Title', completed: false }]),
      })
    );

    // Click save button
    const saveButton = screen.getByRole('button', { name: /save/i });
    await user.click(saveButton);

    // Verify API was called
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        '/api/todos/1',
        expect.objectContaining({
          method: 'PUT',
          body: JSON.stringify({ title: 'Updated Title' }),
        })
      );
    });

    // Verify updated title appears
    await waitFor(() => {
      expect(screen.getByText('Updated Title')).toBeInTheDocument();
    });
  });

  test('should cancel edit and restore original title when cancel is clicked', async () => {
    const user = userEvent.setup();
    const testQueryClient = createTestQueryClient();
    const mockTodos = [
      { id: 1, title: 'Original Title', completed: false },
    ];

    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTodos),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    await screen.findByText('Original Title');

    // Click edit button
    const editButton = screen.getByRole('button', { name: /edit todo/i });
    await user.click(editButton);

    // Change the title
    const input = screen.getByDisplayValue('Original Title');
    await user.clear(input);
    await user.type(input, 'Changed Title');

    // Click cancel button
    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    await user.click(cancelButton);

    // Original title should still be displayed
    expect(screen.getByText('Original Title')).toBeInTheDocument();
    
    // Input should be gone
    expect(screen.queryByDisplayValue('Changed Title')).not.toBeInTheDocument();
  });
});

describe('Accessibility - Aria Labels', () => {
  test('should have aria-label on edit button', async () => {
    const testQueryClient = createTestQueryClient();
    const mockTodos = [
      { id: 1, title: 'Test Todo', completed: false },
    ];

    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTodos),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    await screen.findByText('Test Todo');

    // Edit button should have aria-label
    const editButton = screen.getByRole('button', { name: /edit todo/i });
    expect(editButton).toBeInTheDocument();
  });

  test('should have aria-label on delete button', async () => {
    const testQueryClient = createTestQueryClient();
    const mockTodos = [
      { id: 1, title: 'Test Todo', completed: false },
    ];

    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTodos),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    await screen.findByText('Test Todo');

    // Delete button should have aria-label
    const deleteButton = screen.getByRole('button', { name: /delete todo/i });
    expect(deleteButton).toBeInTheDocument();
  });
});

describe('Mutation Error Handling', () => {
  test('should display error message when adding a todo fails', async () => {
    const user = userEvent.setup();
    const testQueryClient = createTestQueryClient();

    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    await screen.findByText(/TODO App/i);

    // Mock failed POST request
    global.fetch.mockImplementationOnce(() =>
      Promise.reject(new Error('Network error'))
    );

    const input = screen.getByPlaceholderText(/what needs to be done/i);
    const addButton = screen.getByRole('button', { name: /add/i });

    await user.type(input, 'New Todo');
    await user.click(addButton);

    // Should display error message
    await waitFor(() => {
      expect(screen.getByText(/failed to add todo/i)).toBeInTheDocument();
    });
  });

  test('should display error message when deleting a todo fails', async () => {
    const user = userEvent.setup();
    const testQueryClient = createTestQueryClient();
    const mockTodos = [
      { id: 1, title: 'Test Todo', completed: false },
    ];

    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTodos),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    await screen.findByText('Test Todo');

    // Mock failed DELETE request
    global.fetch.mockImplementationOnce(() =>
      Promise.reject(new Error('Network error'))
    );

    const deleteButton = screen.getByRole('button', { name: /delete todo/i });
    await user.click(deleteButton);

    // Should display error message
    await waitFor(() => {
      expect(screen.getByText(/failed to delete todo/i)).toBeInTheDocument();
    });
  });

  test('should display error message when updating a todo fails', async () => {
    const user = userEvent.setup();
    const testQueryClient = createTestQueryClient();
    const mockTodos = [
      { id: 1, title: 'Original Title', completed: false },
    ];

    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTodos),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    await screen.findByText('Original Title');

    // Click edit button
    const editButton = screen.getByRole('button', { name: /edit todo/i });
    await user.click(editButton);

    // Change the title
    const input = screen.getByDisplayValue('Original Title');
    await user.clear(input);
    await user.type(input, 'Updated Title');

    // Mock failed PUT request
    global.fetch.mockImplementationOnce(() =>
      Promise.reject(new Error('Network error'))
    );

    // Click save button
    const saveButton = screen.getByRole('button', { name: /save/i });
    await user.click(saveButton);

    // Should display error message
    await waitFor(() => {
      expect(screen.getByText(/failed to update todo/i)).toBeInTheDocument();
    });
  });

  test('should display error message when toggling a todo fails', async () => {
    const user = userEvent.setup();
    const testQueryClient = createTestQueryClient();
    const mockTodos = [
      { id: 1, title: 'Test Todo', completed: false },
    ];

    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTodos),
      })
    );

    render(
      <QueryClientProvider client={testQueryClient}>
        <App />
      </QueryClientProvider>
    );

    await screen.findByText('Test Todo');

    // Mock failed PATCH request
    global.fetch.mockImplementationOnce(() =>
      Promise.reject(new Error('Network error'))
    );

    const checkbox = screen.getByRole('checkbox');
    await user.click(checkbox);

    // Should display error message
    await waitFor(() => {
      expect(screen.getByText(/failed to toggle todo/i)).toBeInTheDocument();
    });
  });
});

afterEach(() => {
  jest.clearAllMocks();
});
