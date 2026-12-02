$(function () {
  const $listContainer = $("#ft_list");
  const COOKIE_NAME = "ft_todo_list";

  function saveTodosToCookie(todos) {
    const encoded = encodeURIComponent(JSON.stringify(todos));
    const maxAge = 60 * 60 * 24 * 30;
    document.cookie = `${COOKIE_NAME}=${encoded}; max-age=${maxAge}; path=/; SameSite=Lax`;
  }

  function loadTodosFromCookie() {
    const cookies = document.cookie ? document.cookie.split("; ") : [];
    const target = cookies.find(function (row) {
      return row.startsWith(`${COOKIE_NAME}=`);
    });
    if (!target) {
      return [];
    }

    try {
      const rawValue = decodeURIComponent(target.substring(COOKIE_NAME.length + 1));
      const parsed = JSON.parse(rawValue);
      return Array.isArray(parsed)
        ? parsed.filter(function (item) {
            return typeof item === "string";
          })
        : [];
    } catch (e) {
      return [];
    }
  }

  function getCurrentTodos() {
    return $listContainer
      .children("div")
      .map(function () {
        return $(this).text();
      })
      .get();
  }

  function createTodoElement(text) {
    const $todoItem = $("<div></div>").text(text);

    $todoItem.on("click", function () {
      const confirmed = confirm(`Do you want to remove "${text}"?`);
      if (confirmed) {
        $todoItem.remove();
        saveTodosToCookie(getCurrentTodos());
      }
    });

    return $todoItem;
  }

  function addTodoTop(text) {
    $listContainer.prepend(createTodoElement(text));
  }

  $("#new-btn").on("click", function () {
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

  const savedTodos = loadTodosFromCookie();
  for (let i = savedTodos.length - 1; i >= 0; i -= 1) {
    addTodoTop(savedTodos[i]);
  }
});
