const listContainer = document.getElementById("ft_list");
const newButton = document.getElementById("new-btn");
const COOKIE_NAME = "ft_todo_list";

function saveTodosToCookie(todos) {
  const encoded = encodeURIComponent(JSON.stringify(todos));
  const maxAge = 60 * 60 * 24 * 30; // 30 days
  document.cookie = `${COOKIE_NAME}=${encoded}; max-age=${maxAge}; path=/; SameSite=Lax`;
}

function loadTodosFromCookie() {
  const cookies = document.cookie ? document.cookie.split("; ") : [];
  const target = cookies.find((row) => row.startsWith(`${COOKIE_NAME}=`));
  if (!target) {
    return [];
  }

  try {
    const rawValue = decodeURIComponent(target.substring(COOKIE_NAME.length + 1));
    const parsed = JSON.parse(rawValue);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch (e) {
    return [];
  }
}

function getCurrentTodos() {
  return Array.from(listContainer.children).map((itemEl) => itemEl.textContent);
}

function createTodoElement(text) {
  const todoItem = document.createElement("div");
  todoItem.textContent = text;

  todoItem.addEventListener("click", () => {
    const confirmed = confirm(`Do you want to remove "${text}"?`);
    if (confirmed) {
      todoItem.remove();
      saveTodosToCookie(getCurrentTodos());
    }
  });

  return todoItem;
}

function addTodoTop(text) {
  const todoElement = createTodoElement(text);
  listContainer.prepend(todoElement);
}

newButton.addEventListener("click", () => {
  const input = prompt("Enter a new TO DO:");
  if (input === null) {
    return;
  }

  const trimmed = input.trim();
  if (trimmed === "") {
    return;
  }

  addTodoTop(trimmed);
  saveTodosToCookie(getCurrentTodos());
});

// Load saved cookies in order from top to bottom
const savedTodos = loadTodosFromCookie();
for (let i = savedTodos.length - 1; i >= 0; i -= 1) {
  addTodoTop(savedTodos[i]);
}
