# What2Eat / 今天吃什么

A mobile app that solves the daily "What to eat today?" question by collecting meal preferences and recommending restaurants based on time, location, and user preferences.

## 功能特点

### MVP 功能
- **偏好设置**：设置饮食限制、过敏原、口味偏好、预算和最大距离
- **餐厅搜索**：按城市、关键词和半径搜索餐厅（含模拟数据备用）
- **餐饮记录**：记录餐厅名称、菜品名称、分量和备注
- **每日推荐**：获取早餐、午餐和晚餐的个性化前3名餐厅推荐

### 后续规划
- 接入真实餐厅 API（美团、大众点评）
- LLM 驱动的偏好分析
- 社交功能（与朋友分享餐食）
- 周/月度餐饮分析

---

## 目录

- [环境准备](#环境准备)
- [项目结构](#项目结构)
- [快速启动（Windows）](#快速启动windows)
- [手动启动](#手动启动)
- [运行移动应用](#运行移动应用)
- [不同环境启动](#不同环境启动)
- [配置说明](#配置说明)
- [常见问题](#常见问题)
- [验证启动成功](#验证启动成功)
- [API 接口说明](#api-接口说明)

---

## 环境准备

### 前置要求

| 软件 | 版本要求 | 说明 |
|------|----------|------|
| Node.js | >= 18.0.0 | JavaScript 运行时 |
| npm | >= 9.0.0 | 包管理器 |
| Git | 任意版本 | 代码版本控制 |

### 检查环境

在终端中运行以下命令检查是否满足要求：

```bash
# 检查 Node.js 版本
node --version

# 检查 npm 版本
npm --version

# 检查 Git 版本
git --version
```

如果显示版本号，说明环境已准备好。如果显示错误，请访问 [Node.js 官网](https://nodejs.org/) 下载安装 LTS 版本。

### 可选软件

| 软件 | 用途 | 备注 |
|------|------|------|
| VS Code | 代码编辑器 | 推荐 |
| Expo Go (手机 App) | 在手机上预览移动应用 | iOS/Android |
| Docker | 容器化部署 | 可选 |

---

## 项目结构

```
what2eat/
├── apps/
│   └── mobile/          # React Native (Expo) 移动应用
├── services/
│   └── api/             # Node.js + Express API 服务
├── packages/
│   └── shared/          # 共享类型和工具函数
├── docs/                 # 文档
├── scripts/              # 实用脚本
├── start.bat            # Windows 一键启动
├── start.sh             # Linux/Mac 一键启动
├── .env.example         # 环境变量模板
└── README.md            # 项目说明
```

---

## 快速启动（Windows）

### 方法一：使用一键启动脚本

1. 双击运行 `start.bat`

这将自动执行：
1. 安装根目录依赖
2. 安装 API 服务依赖
3. 安装移动应用依赖
4. 初始化数据库
5. 启动 API 服务 (http://localhost:3000)

### 方法二：使用 PowerShell

```powershell
.\start.bat
```

---

## 手动启动

### 步骤 1：安装依赖

在项目根目录运行：

```bash
# 安装根目录依赖
npm install

# 安装 API 服务依赖
cd services/api
npm install
cd ../..

# 安装移动应用依赖
cd apps/mobile
npm install
cd ../..
```

或者使用一次性命令：

```bash
npm install --legacy-peer-deps
```

### 步骤 2：初始化数据库

```bash
cd services/api
npm run prisma:generate
npm run prisma:push
cd ../..
```

这将创建 SQLite 数据库并生成 Prisma 客户端。

### 步骤 3：启动 API 服务

```bash
# 在项目根目录运行
npm run dev:api
```

API 服务启动后访问 http://localhost:3000

---

## 运行移动应用

### 方式一：Web 版（推荐用于开发测试）

```bash
cd apps/mobile
npm run dev
```

启动后按 `w` 键打开浏览器预览，或按 `s` 键显示二维码。

### 方式二：在手机端运行

1. 安装 **Expo Go** 应用：
   - iOS: 在 App Store 搜索 "Expo Go"
   - Android: 在 Google Play 搜索 "Expo Go"

2. 确保手机和电脑连接同一 WiFi 网络

3. 在 `apps/mobile` 目录运行：

```bash
cd apps/mobile
npm run dev
```

4. 启动后按 `s` 键显示二维码

5. 用 Expo Go 扫描二维码

### 方式三：使用 Android/iOS 模拟器

```bash
# 安装模拟器后运行
cd apps/mobile
npm run android   # Android 模拟器
npm run ios       # iOS 模拟器
```

---

## 不同环境启动

### 开发环境

```bash
# 启动所有服务（API + 移动应用）
npm run dev

# 仅启动 API 服务
npm run dev:api

# 仅启动移动应用
npm run dev:mobile
```

### 测试环境

```bash
# 设置测试环境变量
set NODE_ENV=test

# 运行测试
npm test

# 启动 API 服务（测试模式）
npm run dev:api
```

### 生产环境

```bash
# 构建移动应用
cd apps/mobile
npm run build

# 构建 API 服务
cd services/api
npm run build

# 启动生产服务
npm run start
```

---

## 配置说明

### 环境变量

在项目根目录创建 `.env` 文件：

```env
# API 服务配置
PORT=3000
NODE_ENV=development
DATABASE_URL=file:./dev.db

# 可选配置
OPENAI_API_KEY=your-openai-api-key
RESTAURANT_API_PROVIDER=mock
```

### 主要配置项说明

| 变量名 | 说明 | 默认值 | 必填 |
|--------|------|--------|------|
| PORT | API 服务端口 | 3000 | 否 |
| NODE_ENV | 运行环境 | development | 否 |
| DATABASE_URL | 数据库连接字符串 | file:./dev.db | 否 |
| OPENAI_API_KEY | OpenAI API 密钥 | - | 否 |
| RESTAURANT_API_PROVIDER | 餐厅 API 提供商 | mock | 否 |

---

## 常见问题

### 问题 1：端口被占用

**错误信息**：`Error: listen EADDRINUSE: address already in use :::3000`

**解决方案**：

```bash
# Windows: 查找占用端口的进程
netstat -ano | findstr :3000

# 终止占用进程
taskkill /F /PID <进程ID>
```

或修改 `.env` 中的 PORT 为其他端口。

### 问题 2：npm install 失败

**错误信息**：`npm ERR! peer dep conflict`

**解决方案**：

```bash
# 使用 --legacy-peer-deps 标志
npm install --legacy-peer-deps
```

### 问题 3：Prisma 客户端生成失败

**错误信息**：`Error: Cannot find module '@prisma/client'`

**解决方案**：

```bash
cd services/api
npm run prisma:generate
npm run prisma:push
```

### 问题 4：移动应用无法启动

**错误信息**：`Error: expo: command not found`

**解决方案**：

```bash
cd apps/mobile
npm install
npx expo install
```

### 问题 5：数据库文件损坏

**错误信息**：`Error: Database file at dev.db is corrupted`

**解决方案**：

```bash
cd services/api
rm dev.db
npm run prisma:push
```

### 问题 6：移动应用无法连接 API

**解决方案**：

1. 确认 API 服务正在运行：http://localhost:3000
2. 检查移动应用的 API 地址配置
3. 如果使用手机，确保手机和电脑在同一 WiFi 下

---

## 验证启动成功

### API 服务验证

在浏览器或终端中访问以下地址：

| 地址 | 预期结果 |
|------|----------|
| http://localhost:3000 | 返回 API 信息 JSON |
| http://localhost:3000/health | 返回 `{"status":"ok"}` |
| http://localhost:3000/preferences | 返回偏好设置 JSON |
| http://localhost:3000/restaurants/search | 返回餐厅列表 JSON |
| http://localhost:3000/recommendations/today | 返回推荐结果 JSON |

使用 curl 验证：

```bash
curl http://localhost:3000/health
```

### 移动应用验证

1. Web 版：浏览器打开后显示应用界面
2. 手机端：Expo Go 显示应用界面

---

## API 接口说明

### 健康检查

```http
GET /health
```

返回：
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### 偏好设置

```http
GET /preferences
PUT /preferences
```

请求体：
```json
{
  "dietaryRestrictions": ["不吃辣"],
  "allergies": ["海鲜"],
  "tastePreferences": ["清淡", "麻辣"],
  "budget": "medium",
  "maxDistance": 5
}
```

### 餐厅搜索

```http
GET /restaurants/search?city=北京&keyword=火锅&radius=3
```

### 餐饮记录

```http
POST /meals
GET /meals
```

### 今日推荐

```http
GET /recommendations/today
```

返回：
```json
{
  "breakfast": [
    {
      "restaurant": { ... },
      "score": 95,
      "reason": "推荐理由"
    }
  ],
  "lunch": [...],
  "dinner": [...]
}
```

---

## 技术栈

- **移动应用**: React Native (Expo) + TypeScript
- **API 服务**: Node.js + TypeScript + Express
- **数据库**: SQLite (开发) / PostgreSQL (生产) + Prisma ORM
- **API 文档**: Swagger/OpenAPI
- **LLM**: OpenAI (可选，带备用方案)

---

## 脚本说明

| 脚本 | 说明 |
|------|------|
| `start.bat` | Windows 一键启动 |
| `start.sh` | Linux/Mac 一键启动 |
| `scripts/init-db.bat` | 初始化数据库 |
| `scripts/test-api.bat` | 测试 API 端点 |

---

## Docker 部署（可选）

```bash
# 使用 Docker 构建和运行
docker-compose up
```

---

## 许可证

MIT
