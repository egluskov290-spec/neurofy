const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); }

let selected = "idea";
const templates = {
  idea: [
    "Покажи один полезный приём за 15 секунд и объясни, кому он пригодится.",
    "Сравни распространённую ошибку и простой способ её избежать.",
    "Сними мини-историю: проблема → неожиданное решение → короткий вывод."
  ],
  script: [
    "Хук: «Ты тоже так делаешь?». Основная часть: покажи проблему и два шага решения. Финал: предложи сохранить видео.",
    "Хук: «3 вещи, которые я хотел знать раньше». Далее перечисли три коротких пункта. Финал: спроси, какой пункт оказался полезнее.",
    "Хук: «Вот почему у тебя не получается…». Объясни одну причину, покажи пример и дай практический совет."
  ],
  prompt: [
    "Создай вертикальное видео 9:16, динамичный монтаж, чистая композиция, выразительное освещение, без текста и водяных знаков.",
    "Сделай кинематографичный короткий ролик: один главный объект, плавное движение камеры, реалистичные детали, вертикальный формат 9:16.",
    "Создай яркую обложку для короткого видео: крупный главный объект, высокий контраст, свободное место под заголовок."
  ]
};

const buttons = [...document.querySelectorAll(".type")];
buttons.forEach(btn => btn.addEventListener("click", () => {
  buttons.forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  selected = btn.dataset.type;
}));

const generate = document.getElementById("generate");
generate.addEventListener("click", () => {
  const topic = document.getElementById("topic").value.trim();
  const status = document.getElementById("status");
  const box = document.getElementById("resultBox");
  if (!topic) { status.textContent = "Сначала напиши тему."; return; }
  const choices = templates[selected];
  const base = choices[Math.floor(Math.random() * choices.length)];
  document.getElementById("result").textContent = `${base}\n\nТема: ${topic}`;
  box.classList.remove("hidden");
  status.textContent = "Готово! Это демонстрационная генерация по шаблонам, не настоящая нейросеть.";
  if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred("success");
});

document.getElementById("copy").addEventListener("click", async () => {
  const value = document.getElementById("result").textContent;
  try {
    await navigator.clipboard.writeText(value);
    document.getElementById("copy").textContent = "Скопировано ✓";
  } catch {
    document.getElementById("copy").textContent = "Выдели текст и скопируй";
  }
});