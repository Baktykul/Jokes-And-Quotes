# 🖋️ Daily Quotes

Одностраничный сайт в эстетике «Dark Academia» с элегантной типографикой, стеклянными карточками и золотыми акцентами. Сайт объединяет в себе вдохновляющие цитаты и легкий юмор.

## 🔗 Полезные ссылки

- 🌐 **Ссылка на сам сайт:** [https://docs.google.com/presentation/d/1mvWJ26Q2defKlel7vxLN2Pssl6exuMoH/edit?usp=sharing&ouid=106434467013095606439&rtpof=true&sd=true](https://docs.google.com/presentation/d/1mvWJ26Q2defKlel7vxLN2Pssl6exuMoH/edit?usp=sharing&ouid=106434467013095606439&rtpof=true&sd=true)
- 📊 **Презентация (Google Диск):** [https://docs.google.com/presentation/d/1mvWJ26Q2defKlel7vxLN2Pssl6exuMoH/edit?usp=sharing&ouid=106434467013095606439&rtpof=true&sd=true](https://docs.google.com/presentation/d/1mvWJ26Q2defKlel7vxLN2Pssl6exuMoH/edit?usp=sharing&ouid=106434467013095606439&rtpof=true&sd=true)
- 🎨 **Макет в Figma:** [https://www.figma.com/design/xq5RP0XqeXkf1yWu0t6j0Y/Jokes-and-Q.?node-id=0-1&t=18Jxoj6HMv8muXcL-1](https://www.figma.com/design/xq5RP0XqeXkf1yWu0t6j0Y/Jokes-and-Q.?node-id=0-1&t=MrRqfdZ3jmFReKTt-1)

## ✨ Основные функции

- **Стиль Dark Mode:** Глубокий темный фон, шрифты с засечками (Playfair Display) и акцентный золотой цвет.
- **Цитата момента (Hero):** Кнопка смены главной цитаты и быстрое копирование в один клик.
- **Стена мудрости:** Masonry-сетка (как в Pinterest) с карточками разной высоты. Работают фильтры категорий («Мотивация», «Ирония», «Жизнь»).
- **Разряди обстановку:** Секция с шутками в виде чат-бабла. Подключен API для генерации случайных шуток с резервным массивом на случай сбоя сети.
- **Форма подписки:** Имитация подписки на «цитату дня» с визуальным подтверждением успеха.
- **Адаптивность:** Полная поддержка мобильных устройств, включая выезжающее меню-бургер и перестройку колонок.

## 📁 Структура проекта

Все три файла должны находиться в одной папке:

- `index.html` — семантическая разметка, встроенная SVG-фавиконка.
- `style.css` — стилизация, переменные цветов, Masonry-сетка и медиазапросы.
- `script.js` — логика фильтров, работа с API шуток, буфер обмена и анимации.

## 🚀 Как запустить

1. Скачайте файлы (`index.html`, `style.css`, `script.js`) в одну директорию.
2. Откройте файл `index.html` в любом современном браузере.
3. Сайт готов к работе. Никакие серверы или сборщики не требуются.

## 🛠 Стек технологий

- HTML5
- CSS3 (CSS Variables, CSS Columns для Masonry-сетки, Flexbox)
- Vanilla JavaScript (ES6+, Fetch API, Clipboard API)
