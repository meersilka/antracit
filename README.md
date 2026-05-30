# АНТРАЦИТ — архитектурное бюро

Демо-лендинг архитектурного бюро в брутализм-editorial стиле. Контраст к минималистичным предыдущим лендингам — заметная типографика, ASCII-арт декор, брутальные UI-панели в стиле ретро-интерфейсов.

**Живой деплой:** https://antracit.vercel.app

## Что внутри

- Палитра уголь + тёплый кремовый + бронза (cream + ink + brass)
- Брутальный topbar и моноширинный nav
- Hero с большим serif-заголовком и боковой архитектурной фотографией
- Status-панели в стиле ретро-OS (с рамкой и заголовком IXI)
- Манифест бюро на крупном editorial-serif
- Блок статистики с большими цифрами и ASCII-горами
- Три featured-проекта с magazine-style вёрсткой (включая инверсный тёмный блок)
- Метод работы (4 этапа с временем выполнения)
- Тёмный CTA-блок с OFFICE-панелью
- ASCII-силуэты как декор между секциями
- GSAP-анимации, ScrollTrigger ревилы, Lenis смуз-скролл

## Стек

- HTML / CSS / vanilla JavaScript
- GSAP 3 + ScrollTrigger
- Lenis smooth scroll
- Google Fonts: Cormorant Garamond, Inter, JetBrains Mono
- Фото — Pexels

## Структура

```
.
├── index.html
├── style.css
├── script.js
└── images/
    ├── hero.jpg
    ├── project1.jpg ... project3.jpg
    ├── interior1.jpg, interior2.jpg
    ├── detail.jpg
    └── team.jpg
```

## Локально

Открыть `index.html` в браузере.

## Деплой

Через Vercel + GitHub: любой `git push` на `main` пересобирает.
