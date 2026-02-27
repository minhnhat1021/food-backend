# OMS Recipe - Hệ Thống Quản Lý Đơn Hàng & Tồn Kho
Hệ thống OMS mini cho Bếp trung tâm: quản lý món ăn theo công thức nguyên liệu,
tự động kiểm tra tồn kho và trừ nguyên liệu khi tạo đơn hàng.

## ERD

┌─────────────────┐       ┌──────────────────────┐       ┌─────────────────┐
│   ingredients   │       │     recipe_items      │       │     dishes      │
├─────────────────┤       ├──────────────────────┤       ├─────────────────┤
│ id (PK)         │◄──────│ ingredient_id (FK)    │       │ id (PK)         │
│ name            │       │ dish_id (FK)     ─────│──────►│ name            │
│ unit            │       │ quantity_required     │       │ description     │
│ stock_quantity  │       └──────────────────────┘       │ price           │
└─────────────────┘                                       └─────────────────┘

┌─────────────────┐       ┌──────────────────────┐
│     orders      │       │     order_items       │
├─────────────────┤       ├──────────────────────┤
│ id (PK)         │◄──────│ order_id (FK)         │
│ status          │       │ dish_id (FK)          │
│ total_price     │       │ quantity              │
│ note            │       │ unit_price            │
└─────────────────┘       └──────────────────────┘

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | NestJS + TypeScript + TypeORM + Redis |
| Frontend | ReactJS + Ant Design + React Query |
| Database | PostgreSQL  |
| Infra | Docker + Docker Compose |

# Clone
git clone https://github.com/your-username/oms-recipe.git && cd oms-recipe


# Frontend: http://localhost:8000

# Backend
npm i

# Build và chạy
docker-compose up --build -d

# Sửa DB_HOST=localhost trong backend/.env
docker-compose up --build -d : chạy để tạo database, redis
npm run migration:run : tạo bảng trong db
npm run seed : tạo dữ liệu  mẫu 
npm run start:dev : chạy backend

# Frontend 
npm i
npm run dev

## Design Decision: Xử Lý Race Condition

VẤN ĐỀ: Khi 2 request tạo đơn đồng thời:
  1. Cả 2 đọc tồn kho đều thấy "đủ"
  2. Cả 2 trừ kho  tồn kho âm

GIẢI PHÁP: Pessimistic Lock row trong PostgreSQL transaction

BEGIN
  -- Chỉ 1 transaction có thể tiến hành tại một thời điểm trước khi commit
  -- Kiểm tra stock, trừ stock, tạo order
  sau COMMIT sẽ giải phóng lock

Code (TypeORM):
  await queryRunner.manager
    .createQueryBuilder()
    .setLock('pessimistic_write')  
    .whereInIds()
    .getMany();

Toàn bộ nằm trong 1 transaction , nếu bất kỳ bước nào fail, rollback tất cả, đặt lock trong 1 đoạn nằm trong transaction