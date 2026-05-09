const todoService = require("../src/todoService");

describe("Integration Tests — todoService.js (CRUD flow)", () => {

  beforeEach(() => todoService.reset());// Reset before each test to start with empty memory

  test("create → get flow", () => {//create a todo item then return the created item to check integration between create and get 
    const created = todoService.createTodo("Buy milk");
    const found = todoService.getTodoById(created.id);
    expect(found).toEqual(created);
  });

  test("create → update flow", () => {//create a todo item then update/partial the created item to check integration between create and update 
    const todo = todoService.createTodo("Walk dog");
    const updated = todoService.updateTodo(todo.id, { completed: true });
    expect(updated.completed).toBe(true);
    expect(updated.title).toBe("Walk dog");
  });

  test("create → delete flow", () => {//create a todo item then delete the created item to check integration between create and delete 
    const todo = todoService.createTodo("Read book");
    todoService.deleteTodo(todo.id);
    expect(todoService.getTodoById(todo.id)).toBeNull();// check null is returned after delete
  });

  test("getAllTodos returns all created todos", () => {//create todo items then return all the items to check integration between create and getall 
    todoService.createTodo("Task 1");
    todoService.createTodo("Task 2");
    expect(todoService.getAllTodos()).toHaveLength(2);
  });

  test("delete non-existent todo throws", () => {//throw exception if we delete a todo that doesn't exist
    expect(() => todoService.deleteTodo(999)).toThrow("Todo not found");
  });

  test("update non-existent todo throws", () => {//throw exception if we try to update a todo that doesn't exist
    expect(() => todoService.updateTodo(999, {})).toThrow("Todo not found");
  });

});
