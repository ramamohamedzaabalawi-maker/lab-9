# Lab 8 – Mini-Twitter REST API (Express)

Data is stored in JavaScript arrays, so it resets when the server restarts.

## Run

```bash
npm install
npm start          # or: npm run dev  (auto-restarts on save)
```

The server runs on http://localhost:3000

## Endpoints

| Method | Path                   | Body                                | Response            |
|--------|------------------------|-------------------------------------|---------------------|
| GET    | `/posts`               | –                                   | 200, all posts      |
| GET    | `/posts/:id`           | –                                   | 200 post / 404      |
| POST   | `/posts`               | `{ "name": "...", "content": "..." }` | 201 created post / 400 |
| PUT    | `/posts/:id`           | `{ "name"?: "...", "content"?: "..." }` | 200 updated post / 404 |
| DELETE | `/posts/:id`           | –                                   | 204 / 404 (also deletes its comments) |
| GET    | `/posts/:id/comments`  | –                                   | 200 comments / 404  |
| POST   | `/posts/:id/comments`  | `{ "comment": "..." }`              | 201 created comment / 404 / 400 |

`title` is accepted instead of `name` on POST/PUT (the slide example uses `title`, the Lab 7 frontend uses `name`).

## Quick test in Postman

1. POST `http://localhost:3000/posts` → Body → raw → JSON: `{ "name": "Hello", "content": "first post" }`
2. GET `http://localhost:3000/posts`
3. PUT `http://localhost:3000/posts/1` → `{ "content": "edited" }`
4. POST `http://localhost:3000/posts/1/comments` → `{ "comment": "nice" }`
5. GET `http://localhost:3000/posts/1/comments`
6. DELETE `http://localhost:3000/posts/1`

## Connect the Lab 7 frontend (optional)

In `mini-twitter/src/api/api.js` change the URL to:

```js
const MOCK_SERVER_URL = "http://localhost:3000";
```

`cors()` is enabled in `server.js` so the React app (port 5173) is allowed to call the server (port 3000).
