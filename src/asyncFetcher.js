// Async functions to test
async function fetchUserData(userId) {
  if (!userId) throw new Error("userId is required");
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id: userId, name: "Jane Doe", email: "jane@example.com" }), 100);
  });
}

async function fetchTodosFromAPI() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=3");
  if (!response.ok) throw new Error("Failed to fetch");
  return response.json();
}

module.exports = { fetchUserData, fetchTodosFromAPI };
