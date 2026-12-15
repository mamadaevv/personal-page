# Статические ассеты (`public/assets`)

Картинки, видео и прочие файлы для сайта лежат **здесь**, в подпапках по проекту (`template-elements-demo/`, `ai-platform-primo-rpa/`, `shared/icons/` и т.д.).

Сборка страниц (`npm run build:pages`) **не копирует** ассеты из других каталогов — только HTML из `src/pages` + partials. Этот каталог поддерживается вручную (или отдельными скриптами вроде оптимизации изображений).

## WebP из PNG/JPEG

Из корня репозитория:

```bash
npm run optimize-images -- public/assets/имя-папки
```

Подробности: `docs/image-optimization.md`.
