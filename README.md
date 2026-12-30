# Ivrit Quest

Дитяча пригодницька гра для вивчення івриту з нуля. Мова інтерфейсу українська. React, TypeScript, Vite, PWA. Прогрес зберігається в `localStorage`.

```bash
npm install
npm run dev      # локальний запуск
npm test         # перевірка контенту та ігрового двигуна
npm run build    # збірка в dist/
npm run audio    # записати озвучення, якого бракує
```

## Де що лежить

| Папка | Що там |
| --- | --- |
| `src/content/topics/<тема>/topic.ts` | слова, переклади, речення, рівні |
| `src/content/topics/<тема>/art.tsx` | малюнки теми |
| `src/content/topics/<тема>/Scene.tsx` | краєвид карти рівнів (необов’язково) |
| `src/content/upcoming.ts` | місця «Скоро» на карті |
| `src/engine/` | вибір завдань, повторення, зірочки, нагороди |
| `src/audio/` | озвучення та звуки гри |
| `src/assets/fox/` | пози лисички, спільний кадр 900×1233 |

## Нова тема

1. Створіть `src/content/topics/animals/topic.ts` з `export default` типу `Topic`. Зразок: `colors/topic.ts`. Id слів починаються з id теми: `animals.dog`.
2. Додайте малюнки в `art.tsx` поруч. Ключ малюнка збігається з `art.kind` слова.
3. За бажанням намалюйте `Scene.tsx`. Без нього буде звичайний краєвид.
4. Запустіть `npm test`: він знайде помилки в контенті. Потім `npm run audio`.

Тема сама з’явиться на карті, у колекції слів, повтореннях і нагородах. Двигун змінювати не треба.

## Озвучення

Гра спершу шукає готовий файл, потім голос івритом на самому пристрої. Якщо немає ні того, ні іншого, вона мовчить і не дає завдань на слух. Голоси інших мов не використовуються ніколи.

`npm run audio` записує всі слова й речення голосом Google Cloud (дозволені лише Standard і WaveNet), у звичайному та повільному темпі. Ключ передається тільки під час запису і не потрапляє ні в код, ні у гру:

```bash
GOOGLE_TTS_API_KEY=... npm run audio
```

Найпростіше: додайте ключ у репозиторій як секрет `GOOGLE_TTS_API_KEY` (Settings → Secrets and variables → Actions). Тоді GitHub сам запише нові фрази під час публікації.

Власні записи: покладіть файли в `public/audio/he` і впишіть їх у `src/audio/manifest.json`.

## Публікація

Кожен push у `main` публікує гру на GitHub Pages (Settings → Pages → Source: GitHub Actions). Для Cloudflare Pages: команда `npm run build`, папка `dist`.
