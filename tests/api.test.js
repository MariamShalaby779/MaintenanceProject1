// API Testing — mocking fetch to simulate GET/POST/PUT/DELETE

global.fetch = jest.fn(); //fake server

const BASE_URL = "https://jsonplaceholder.typicode.com/todos";

async function apiGetTodo(id) { // get a todo by id -> success return in json form fail throw error
  const res = await fetch(`${BASE_URL}/${id}`);
  if (!res.ok) throw new Error("Not found");
  return res.json();
}

async function apiCreateTodo(data) {// يضيف داتا
  const res = await fetch(BASE_URL, { method: "POST", body: JSON.stringify(data) });
  return res.json();
}

async function apiUpdateTodo(id, data) {// يعدل داتا
  const res = await fetch(`${BASE_URL}/${id}`, { method: "PUT", body: JSON.stringify(data) });
  return res.json();
}

async function apiDeleteTodo(id) {// يمسح داتا
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  return res.status;
}

describe("API Tests — simulated HTTP requests", () => {

  beforeEach(() => fetch.mockClear());

  test("GET — fetches a todo by id", async () => {
    fetch.mockResolvedValue({ ok: true, json: async () => ({ id: 1, title: "Test Todo" }) });
    const todo = await apiGetTodo(1);
    expect(todo).toEqual({ id: 1, title: "Test Todo" });
    expect(fetch).toHaveBeenCalledWith(`${BASE_URL}/1`);
  });

  test("GET — throws on 404", async () => {
    fetch.mockResolvedValue({ ok: false });
    await expect(apiGetTodo(999)).rejects.toThrow("Not found");
  });

  test("POST — creates a new todo", async () => {
    const newTodo = { id: 201, title: "New Task", completed: false };
    fetch.mockResolvedValue({ json: async () => newTodo });
    const result = await apiCreateTodo({ title: "New Task" });
    expect(result.id).toBe(201);
    expect(fetch).toHaveBeenCalledWith(BASE_URL, expect.objectContaining({ method: "POST" }));
  });

  test("PUT — updates an existing todo", async () => {
    fetch.mockResolvedValue({ json: async () => ({ id: 1, completed: true }) });
    const result = await apiUpdateTodo(1, { completed: true });
    expect(result.completed).toBe(true);
    expect(fetch).toHaveBeenCalledWith(`${BASE_URL}/1`, expect.objectContaining({ method: "PUT" }));
  });

  test("DELETE — returns 200 status", async () => {
    fetch.mockResolvedValue({ status: 200 });
    const status = await apiDeleteTodo(1);
    expect(status).toBe(200);
    expect(fetch).toHaveBeenCalledWith(`${BASE_URL}/1`, expect.objectContaining({ method: "DELETE" }));
  });

});
