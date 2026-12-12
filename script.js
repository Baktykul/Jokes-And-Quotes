const CONFIG = {
  JOKE_URL:
    "https://v2.jokeapi.dev/joke/Any?lang=ru&blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single",
};

const QUOTES = [
  {
    text: "«Умный любит учиться, а дурак — учить.»",
    author: "— Антон Чехов",
    category: "life",
    style: "",
  },
  {
    text: "«Я не ленивый. Я в режиме энергосбережения.»",
    author: "— Daily Quotes",
    category: "irony",
    style: "",
  },
  {
    text: "«Маленький шаг сегодня — всё ещё больше, чем идеальный план на завтра.»",
    author: "— Заметки редакции",
    category: "motivation",
    style: "italic",
  },
  {
    text: "«Счастье не в счастье, а лишь в его достижении.»",
    author: "— Фёдор Достоевский",
    category: "life",
    style: "",
  },
  {
    text: "«Утро вечера мудренее. Но кофе надёжнее обоих.»",
    author: "— Заметки редакции",
    category: "irony",
    style: "",
  },
  {
    text: "«Быть можно дельным человеком и думать о красе ногтей.»",
    author: "— Александр Пушкин",
    category: "life",
    style: "",
  },
];

const HERO_QUOTES = [
  {
    text: "Надо любить <em>жизнь</em> больше, чем смысл жизни.",
    author: "— Фёдор Достоевский",
  },
  {
    text: "Всё, что нас не убивает, делает нас <em>смешнее</em>.",
    author: "— Народная мудрость",
  },
  {
    text: "Делай сегодня то, что другие <em>не хотят</em>, завтра будешь жить так, как другие не могут.",
    author: "— Джаред Лето",
  },
];

const FALLBACK_JOKES = [
  "— Как вы всё успеваете?<br>— А я ничего не успеваю.<br>— А как же вы так спокойно об этом говорите?<br>— Это я успеваю.",
  "— Почему вы всегда опаздываете?<br>— Потому что я оптимист. Я думаю, что у меня есть ещё время.",
  "— Вы можете хранить секреты?<br>— Конечно. Я уже забыл всё, что вы мне говорили вчера.",
];

let currentQuoteIndex = 0;

function fetchRandomHeroQuote() {
  currentQuoteIndex = (currentQuoteIndex + 1) % HERO_QUOTES.length;
  const q = HERO_QUOTES[currentQuoteIndex];
  document.getElementById("heroQuote").innerHTML = q.text;
  document.getElementById("heroAuthor").innerText = q.author;
}

function renderQuotes(filter = "all") {
  const grid = document.getElementById("quotesGrid");
  grid.innerHTML = "";

  const filtered =
    filter === "all" ? QUOTES : QUOTES.filter((q) => q.category === filter);

  filtered.forEach((q) => {
    const card = document.createElement("div");
    card.className = "quote-card";
    card.innerHTML = `
          <div class="card-top">
              <span class="card-category">${getCategoryName(q.category)}</span>
              <button class="card-copy" onclick="copyCardText(this)" data-text="${
                q.text
              } ${q.author}">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              </button>
          </div>
          <div class="card-text" ${
            q.style ? `style="font-style: ${q.style}"` : ""
          }>${q.text}</div>
          <div class="card-author">${q.author}</div>
      `;
    grid.appendChild(card);
  });
}

function getCategoryName(cat) {
  const names = { motivation: "Мотивация", irony: "Ирония", life: "Жизнь" };
  return names[cat] || "Цитата";
}

function filterQuotes(category, btn) {
  document
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderQuotes(category);
}

async function fetchJoke() {
  const jokeElement = document.getElementById("jokeText");
  const originalText = jokeElement.innerHTML;
  jokeElement.innerHTML = "Загрузка...";

  try {
    const response = await fetch(CONFIG.JOKE_URL);
    if (!response.ok) throw new Error("API Error");
    const data = await response.json();
    jokeElement.innerText = data.joke;
  } catch (error) {
    const randomJoke =
      FALLBACK_JOKES[Math.floor(Math.random() * FALLBACK_JOKES.length)];
    jokeElement.innerHTML = randomJoke;
  }
}

function copyCardText(btn) {
  const text = btn.getAttribute("data-text");
  navigator.clipboard.writeText(text).then(() => {
    const originalSvg = btn.innerHTML;
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="#E5C07B" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>';
    setTimeout(() => (btn.innerHTML = originalSvg), 2000);
  });
}

function copyText(...ids) {
  const text = ids
    .map((id) => {
      const el = document.getElementById(id);
      return el.tagName === "H1" ? el.innerText : el.innerText;
    })
    .join(" ");

  navigator.clipboard.writeText(text).then(() => {
    const btn = event.currentTarget;
    const originalSvg = btn.innerHTML;
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="#E5C07B" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>';
    setTimeout(() => (btn.innerHTML = originalSvg), 2000);
  });
}

function shareText(elementId) {
  const text = document.getElementById(elementId).innerText;
  if (navigator.share) {
    navigator.share({ title: "Daily Quotes", text: text });
  } else {
    navigator.clipboard.writeText(text);
    alert("Текст скопирован в буфер обмена!");
  }
}

function handleSubscribe(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector("button");
  const input = form.querySelector("input");

  btn.innerText = "Успешно!";
  btn.style.background = "#4CAF50";
  input.value = "";

  setTimeout(() => {
    btn.innerText = "Подписаться";
    btn.style.background = "var(--accent)";
  }, 3000);
}

document.addEventListener("DOMContentLoaded", () => {
  renderQuotes("all");
});
// Работа мобильного меню
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".mobile-menu-btn");
  const nav = document.getElementById("mobileNav");

  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
  });

  // Закрытие меню после нажатия на ссылку
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
    });
  });
});
