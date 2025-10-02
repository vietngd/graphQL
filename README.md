```
Nodejs 22.16
```

----build dev---

## 1. Run dev

- Lấy code mới nhất từ branch dev.
- Chạy npm install
- Tùy chỉnh các thong tin cấu hình trong file .env

```
NODE_ENV=development
PORT=4000
```

- Chạy lệnh

```bash
npm run dev
```

- Dùng docker compose

```bash
docker-compose up
```

## 2. Build prod

```bash
npm run build
```

```bash
npm run prod
```
