# What2Eat / 今天吃什么

A mobile app that solves the daily "What to eat today?" question by collecting meal preferences and recommending restaurants based on time, location, and user preferences.

## Features

### MVP Features
- **Preference Management**: Set dietary restrictions, allergies, taste preferences, budget, and max distance
- **Restaurant Search**: Search restaurants by city, keyword, and radius (with mock fallback)
- **Meal Logging**: Record meals with restaurant name, dish name, portion, and notes
- **Daily Recommendations**: Get personalized top 3 restaurant recommendations for breakfast, lunch, and dinner

### Roadmap (Post-MVP)
- Real restaurant API integration (Meituan, Dianping)
- LLM-powered preference analysis
- Social features (share meals with friends)
- Weekly/monthly meal analytics

## Quick Start

### Windows (Recommended)

```bash
# 一键启动
start.bat
```

这将自动：
1. 安装依赖
2. 初始化数据库
3. 启动 API 服务 (http://localhost:3000)

### Manual Start

```bash
# 安装依赖
npm install --legacy-peer-deps

# 初始化数据库
cd services/api
npm run prisma:generate
npm run prisma:push
cd ../..

# 启动 API 服务
npm run dev:api
```

### 运行移动应用

```bash
cd apps/mobile
npm install --legacy-peer-deps
npm run dev
```

## Architecture

```
what2eat/
├── apps/
│   └── mobile/          # React Native (Expo) mobile app
├── services/
│   └── api/             # Node.js + Express API service
├── packages/
│   └── shared/          # Shared types and utilities
├── docs/                # Documentation
├── scripts/             # Utility scripts
├── start.bat            # Windows 一键启动
├── start.sh             # Linux/Mac 一键启动
└── .env.example         # Environment variables template
```

## Tech Stack

- **Mobile**: React Native (Expo) + TypeScript
- **API**: Node.js + TypeScript + Express
- **Database**: SQLite (dev) / PostgreSQL (prod) with Prisma ORM
- **API Documentation**: Swagger/OpenAPI
- **LLM**: OpenAI (optional, with fallback)

## Setup

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0
- For mobile development: Expo CLI

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
```

### Running Development Servers

```bash
# Run both API and mobile
npm run dev

# Run API only
npm run dev:api

# Run mobile only
npm run dev:mobile
```

The API will be available at http://localhost:3000
The mobile app will be available at the Expo dev server

## Scripts

| Script | Description |
|--------|-------------|
| `start.bat` | Windows 一键启动 |
| `start.sh` | Linux/Mac 一键启动 |
| `scripts/init-db.bat` | 初始化数据库 |
| `scripts/test-api.bat` | 测试 API 端点 |

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | API server port | 3000 |
| NODE_ENV | Environment | development |
| DATABASE_URL | Database connection string | file:./dev.db |
| OPENAI_API_KEY | OpenAI API key (optional) | - |
| RESTAURANT_API_PROVIDER | Restaurant API provider (optional) | mock |

## API Endpoints

### Preferences
- `GET /preferences` - Get user preferences
- `PUT /preferences` - Update user preferences

### Restaurants
- `GET /restaurants/search` - Search restaurants by city, keyword, radius
  - Query params: city, keyword, radius, lat, lng

### Meals
- `POST /meals` - Create a meal log entry
- `GET /meals` - Get meal history (supports dateRange query)

### Recommendations
- `GET /recommendations/today` - Get today's recommendations
  - Returns breakfast, lunch, dinner each with top 3 restaurants
  - Each item includes score and reason

### API Documentation
Swagger UI is available at `/api-docs` when the server is running.

## API Testing

```bash
# Windows
scripts\test-api.bat

# Or manual testing
curl http://localhost:3000/health
curl http://localhost:3000/preferences
curl http://localhost:3000/restaurants/search?keyword=火锅
curl http://localhost:3000/recommendations/today
```

## Docker (Optional)

```bash
# Build and run with Docker
docker-compose up
```

## Contribution Guidelines

1. Follow the existing code style and conventions
2. Use TypeScript for all new code
3. Run tests before committing
4. Follow the milestone-based workflow (see PLANS.md)

## License

MIT
