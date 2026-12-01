# Копия сайта для согласования (этап 0 ТЗ)

Все правки по ТЗ «доработка tmk-limited.com» живут в ветке `staging`. Основной сайт (`main`) не меняется до письменного «утверждаю».

## Что уже сделано в коде

| Переменная | Где задаётся | Что делает |
|---|---|---|
| `NEXT_PUBLIC_SITE_ENV=staging` | при сборке (`.github/workflows/deploy-staging.yml`) | GA4 и Метрика не загружаются (события пишутся в консоль браузера), `robots.txt` → `Disallow: /`, на всех ответах `X-Robots-Tag: noindex, nofollow`, meta robots noindex, заявки уходят только на `CONTACT_TEST_TO` с темой «[ТЕСТ] …» |
| `CONTACT_TEST_TO` | env процесса pm2 `tmk-limited-staging` | тестовая почта (даёт SEO-специалист). Если не задана — заявка не отправляется, в рабочую почту ничего не уходит |
| `STAGING_BASIC_AUTH=login:password` | env процесса pm2 (необязательно) | запасная Basic Auth в `src/proxy.ts`, если nginx ещё не настроен |

## Что сделать на сервере (один раз)

1. DNS у PS.kz: `A test.tmk-limited.com → IP VPS`.
2. Каталог `/var/www/test.tmk-limited.com`, процесс pm2 `tmk-limited-staging` на порту **3006** (`next start -p 3006`) с переменными `SMTP_*` и `CONTACT_TEST_TO`.
3. nginx:

```nginx
server {
  server_name test.tmk-limited.com;
  auth_basic "TMK Limited staging";
  auth_basic_user_file /etc/nginx/.htpasswd-tmk-staging;   # htpasswd -c ... <login>
  add_header X-Robots-Tag "noindex, nofollow" always;
  location / { proxy_pass http://127.0.0.1:3006; proxy_set_header Host $host; proxy_set_header X-Forwarded-For $remote_addr; }
  # + certbot для https
}
```

4. Секреты GitHub `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_SSH_KEY` уже есть. Пока сервер не готов, workflow `deploy-staging.yml` запускается только вручную (GitHub → Actions → «Deploy staging copy» → Run workflow, ветка `staging`). Когда сервер готов — вернуть в нём автозапуск `push: branches: [staging]`.
5. Логин и пароль передать руководителю и SEO-специалисту лично. Копию не добавлять в Search Console и Вебмастер.

## Проверка этапа 0

```bash
curl -I https://test.tmk-limited.com/                        # 401
curl -I -u login:pass https://test.tmk-limited.com/          # X-Robots-Tag: noindex, nofollow
curl -u login:pass https://test.tmk-limited.com/robots.txt   # Disallow: /
curl -s -u login:pass https://test.tmk-limited.com/ | grep -c 'G-FRMRS7EX1W\|113898105'   # 0
```

## Фото Workflow и Extra Space

- **Workflow (раздел 6 ТЗ):** фото Time Square (8), Venus (14) и Koktem Grand (12) взяты с сайта tmk-workflow.kz. Koktem Towers (7): 01 — фото фасада (передано 30.11), 02–07 — с tmk-workflow.kz. Коктем-2 (1): фасад с дрона с tmk-workflow.kz. Teniz Towers (1): фото фасада (передано 30.11; на фасаде рекламные баннеры — согласовать с руководством). БЦ «Санкт-Петербург» (2): 01 — общий план (передано 30.11), 02 — с Wikimedia Commons, до 1920 px, в `public/images/tmk/workflow/<офис>/`. Рендеры названы `NN-vizualizaciya.jpg` и получают подпись «визуализация». Заменённое фото всегда сохранять под новым именем файла (например `01-facade.jpg`), иначе браузеры до 4 часов показывают старое из кеша. Мелкие картинки (рендеры коммерции Time Square, 9 этаж Koktem Towers, кабинеты 40 м² Venus) не взяты.
- **Extra Space:** 12 фото склада с extraspace.kz в `public/images/tmk/extraspace/` — блок «Фото склада» на странице Valar Group и карточка на странице «Проекты».
- **Нурлы-Тау** (3 фото) и **БЦ «Санкт-Петербург»** (фото 02) — с Wikimedia Commons, как в разделе 6 ТЗ. Нурлы-Тау 01 — CC0 (без подписи); Нурлы-Тау 02–03 — «Фото: Alexandru Panoiu, CC BY 2.0»; Санкт-Петербург 02 — «Фото: Agent026, CC BY 4.0». Подпись обязательна по лицензии, в галерее она ссылается на страницу фото на Commons. Данные — `credit` в `src/lib/workflow-offices.ts`.

## SEO и GEO сверх ТЗ

- `/llms.txt` — карта сайта для ИИ-ассистентов (llmstxt.org), собирается из тех же словарей, что и страницы (`src/app/llms.txt/route.ts`).
- Разметка на Workflow: организация Workflow с 8 адресами (Place: название, адрес, класс, фото, ссылка), связана с холдингом через `parentOrganization`.
- Разметка Service: форматы офисов Workflow, форматы хранения Extra Space, услуги TMK TechnoHorizon. В разметке только то, что видно на странице.

## Перенос на основной сайт (раздел 9 ТЗ)

Сливать в `main` ровно утверждённый коммит. На основном сайте `NEXT_PUBLIC_SITE_ENV` не задаётся — счётчики включены, robots открыт, заявки идут в рабочую почту. Даты в `pageUpdatedAt` (`src/lib/seo.ts`) обновлять только при реальной смене текста страницы.
