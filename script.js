
const title = document.querySelector("h1");

if (title) {
  console.log(title.textContent);
}

const counter = document.getElementById("counter-text");
const taskList = document.getElementById("task-list");
const themeBtn = document.getElementById("theme-btn");
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const message = document.getElementById("message");
const hint = document.getElementById("hint");

function updateCounter() {
  const all = document.querySelectorAll(".task");
  const done = document.querySelectorAll(".task.done");

  if (counter) {
    counter.textContent = "Задач: " + all.length + ", выполнено: " + done.length;
  }
}

updateCounter();

if (themeBtn) {
  themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      themeBtn.textContent = "Светлая тема";
    } else {
      themeBtn.textContent = "Тёмная тема";
    }
  });
}

if (menuBtn && nav) {
  menuBtn.addEventListener("click", function () {
    nav.classList.toggle("open");
  });
}

function toggleTask(event) {
  event.currentTarget.classList.toggle("done");
  updateCounter();
}

const tasks = document.querySelectorAll(".task");

tasks.forEach(task => {
  task.addEventListener("click", toggleTask);
});

if (form && input && taskList && message) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
      message.textContent = "Введите название задачи";
      return;
    }

    const task = document.createElement("p");
    task.className = "task";
    task.textContent = text;

    task.addEventListener("click", toggleTask);

    taskList.append(task);

    message.textContent = "Задача добавлена";

    input.value = "";

    if (hint) {
      hint.textContent = "";
    }

    updateCounter();
  });
}

if (input && hint) {
  input.addEventListener("input", function () {
    hint.textContent = "Символов: " + input.value.length + " из 30";

    if (input.value.length > 30) {
      hint.style.color = "red";
    } else {
      hint.style.color = "gray";
    }
  });
}
