# CocktailsTestTask

Веб-приложение для ведения каталога коктейлей: просмотр, фильтрация, создание, редактирование и удаление рецептов с пошаговыми инструкциями и фотографиями.

## Стек технологий

**Backend**
- .NET 10 / ASP.NET Core Web API
- Swashbuckle.AspNetCore (OpenAPI / Swagger)
- Хранение данных — JSON-файл (без базы данных)

**Frontend**
- Angular 21 (standalone-компоненты, сигналы)
- Angular Material + Angular CDK
- Tailwind CSS 4
- RxJS

## Структура проекта

```
├── api/                        # ASP.NET Core Web API
│   ├── Jsons/
│   │   └── cocktails.json      # данные о коктейлях
│   └── appsettings.json
│
└── client/                     # Angular-приложение
    └── src/app/
        ├── features/
        │   └── Cocktails/
        │       ├── components/
        │       │   ├── cocktailMain
        │       │   ├── cocktailsListCards
        │       │   ├── cocktailsListTable
        │       │   ├── detailed
        │       │   └── filtration
        │       ├── models/
        │       ├── pipes/
        │       ├── routes/
        │       └── services/
        ├── guards/
        ├── layouts/
        ├── locale/
        └── shared/
```

## Требования

- **.NET SDK 10.0** или новее
- **Node.js** — LTS-версия, совместимая с Angular 21 
- **npm** 11 или новее

## Установка и запуск

### 1. Клонирование репозитория

```bash
git clone https://github.com/DmitryGorny/CocktailsTestTask.git
cd CocktailsTestTask
```

### 2. Backend (`api`)

```bash
cd api
dotnet restore
dotnet run
```

Для автоматического перезапуска при изменении файлов можно использовать:

```bash
dotnet watch run
```

При запущенном backend'е Swagger UI со списком эндпоинтов обычно доступен по адресу `/swagger`.

### 3. Frontend (`client`)

```bash
cd ../client
npm install
npm start
```

Это запустит dev-сервер Angular (по умолчанию `http://localhost:4200`).

> Перед запуском убедитесь, что адрес API, прописанный в `src/environments/environment.ts` (или `environment.development.ts`), совпадает с портом, на котором поднялся backend.

## Хранение данных

Данные о коктейлях хранятся в JSON-файле:

```
api/Jsons/cocktails.json
```

Путь к этому файлу задаётся в `api/appsettings.json`:

```json
{
  "JsonFilePath": "./Jsons/cocktails.json"
}
```

### Как подключить свою папку с данными

1. Откройте `api/appsettings.json`.
2. Измените значение `JsonFilePath` на нужный путь — абсолютный или относительный к рабочей директории процесса:

```json
{
  "JsonFilePath": "C:/my-data/cocktails.json"
}
```

3. Перезапустите backend — `appsettings.json` не перечитывается «на лету», изменения применятся только после рестарта процесса.

Файл должен содержать валидный JSON-массив объектов, соответствующих модели коктейля: 
```json
{
    "id": 6,
    "name": "Mojito",
    "description": "A Cuban highball with rum, mint, lime and soda water.",
    "imageBase64": 'Здесь должна быть картинка в формате base64 начинающаяся с data:image/jpeg;base64 или null'
    "taste": "\u0421\u0432\u0435\u0436\u0438\u0439",
    "creationTime": "2026-08-24T09:50:00Z",
    "recipe": {
      "steps": [
        {
          "order": 1,
          "text": "Finish",
          "imageBase64": 'Здесь должна быть картинка в формате base64 начинающаяся с data:image/jpeg;base64 или null'
        }
      ]
    }
  }
```

## Основные компоненты и сервисы (client)

- **cocktailMain** — контейнер главной страницы: список коктейлей, фильтры и переключение между видами отображения.
- **cocktailsListCards** / **cocktailsListTable** — два варианта отображения списка: карточки и таблица.
- **filtration** — панель фильтров (название, описание, вкус, диапазон даты создания).
- **detailed** — просмотр, создание и редактирование коктейля:
  - `detailed-template` — компонент-контейнер страницы, управляет состоянием и загрузкой данных;
  - `detailed-header` — название, фото, описание, вкус;
  - `detailed-steps` — шаги приготовления с фото и текстом.
- **guards** — защита роутов (в т.ч. очистка состояния черновика при уходе со страницы редактирования).
- **services** — HTTP-клиент к API и клиентский стейт (список, фильтрация, черновик редактируемого коктейля).
- **shared** —  общие UI-элементы.

## Эндпоинты API

Базовый путь: `/api/Cocktails`

| Метод  | Путь                          | Описание                                   |
|--------|-------------------------------|---------------------------------------------|
| GET    | `/api/Cocktails?start={start}&size={size}` | Постраничный список коктейлей (превью) |
| GET    | `/api/Cocktails/{id}`         | Полная карточка коктейля вместе с рецептом |
| POST   | `/api/Cocktails`              | Создание коктейля с шагами приготовления   |
| PATCH  | `/api/Cocktails/{id}`         | Обновление коктейля с шагами               |
| DELETE | `/api/Cocktails/{id}`         | Удаление коктейля                          |

Полная и всегда актуальная OpenAPI-схема доступна через Swagger UI при запущенном backend'е (`/swagger`).
