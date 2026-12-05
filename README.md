# KANE // DEV PORTFOLIO (React + Vite)

Модульный React-проект портфолио, готовый к деплою на GitHub Pages.

## 🚀 Запуск локально

1. Установите зависимости:
```bash
npm install
```

2. Запустите dev-сервер:
```bash
npm run dev
```

---

## 📦 Инструкция по деплою на GitHub Pages

### Шаг 1: Настройка `package.json` или `vite.config.js`
В `vite.config.js` для GitHub Pages указано `base: './'`. Это обеспечивает корректные относительные пути для ресурсов на `username.github.io/repository-name/`.

### Шаг 2: Создание репозитория и деплой
1. Инициализируйте Git и сделайте коммит:
```bash
git init
git add .
git commit -m "Initial commit"
```

2. Привяжите ваш GitHub-репозиторий и отправьте код:
```bash
git remote add origin https://github.com/your-username/your-repo-name.git
git branch -M main
git push -u origin main
```

3. Выполните команду деплоя:
```bash
npm run deploy
```
Эта команда автоматически соберет проект (`npm run build`) и отправит папку `dist` в ветку `gh-pages`.

### Шаг 3: Настройки на странице GitHub
1. Перейдите в ваш репозиторий на GitHub -> **Settings** -> **Pages**.
2. В секции **Build and deployment**:
   - **Source**: Deploy from a branch
   - **Branch**: Выберите `gh-pages` / `/ (root)`.
3. Сохраните. Ваше портфолио будет доступно через 1-2 минуты!
