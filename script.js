
const title = document.querySelector("h1");
console.log(title.textContent);

const counter = document.getElementById("counter");
const taskList = document.getElementById("task-list");

function updateCounter() {
  // Находим все задачи на странице
  const all = document.querySelectorAll(".task");

  // Считаем только выполненные задачи
  const done = document.querySelectorAll(".task.done");

  // Выводим общее количество и количество выполненных задач
  counter.textContent = "Задач: " + all.length + ", выполнено: " + done.length;
}


updateCounter();

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "Светлая тема";
  } else {
    themeBtn.textContent = "Тёмная тема";
  }
});

const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
  nav.classList.toggle("open");
});

function toggleTask(event) {
  event.currentTarget.classList.toggle("done");
  updateCounter();
}

const tasks = document.querySelectorAll(".task");

tasks.forEach(task => {
  task.addEventListener("click", toggleTask);
});

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const message = document.getElementById("message");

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
  hint.textContent = "";

  updateCounter();
});

const hint = document.getElementById("hint");

input.addEventListener("input", function () {
  hint.textContent = "Символов: " + input.value.length + " из 30";

  if (input.value.length > 30) {
    hint.style.color = "red";
  } else {
    hint.style.color = "gray";
  }
});
