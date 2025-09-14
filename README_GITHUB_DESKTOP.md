# Публикация через GitHub Desktop + GitHub Pages

## Шаги
1. В GitHub Desktop выбери **File → New repository…**.
2. **Name:** любое (например, gasgen-power-solutions)  
   **Local path:** укажи распакованную папку (в ней сразу лежат package.json, vite.config.ts, src/, .github/ и т.д.).
3. Нажми **Create repository**.
4. Во вкладке **Changes** появятся все файлы → напиши Summary `init commit` → **Commit to main**.
5. Нажми **Publish repository** → выбери Public → **Publish**.
6. В GitHub открой **Settings → Pages** → в блоке **Build and deployment** выбери **GitHub Actions**.
7. Подожди пару минут, пока сработает workflow `Deploy Vite to GitHub Pages`.  
   Готовый сайт появится по адресу: `https://USERNAME.github.io/REPO_NAME/`.

---
### Что я добавил
- В `vite.config.ts` строку:
```ts
base: process.env.BASE_PATH || '/',
```
- Workflow `.github/workflows/pages.yml` для авто-деплоя.
- SPA fallback: `404.html` = `index.html`.

Теперь всё должно работать «из коробки».
