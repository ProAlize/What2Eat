#!/bin/bash

echo "========================================"
echo "  What2Eat 一键启动脚本"
echo "  今天吃什么 - 解决每天吃什么的难题"
echo "========================================"
echo ""

echo "[1/4] 检查并安装依赖..."
if [ ! -d "node_modules" ]; then
    echo "正在安装依赖，请稍候..."
    npm install --legacy-peer-deps
    if [ $? -ne 0 ]; then
        echo "❌ 依赖安装失败"
        exit 1
    fi
fi

echo "[2/4] 检查 API 服务依赖..."
if [ ! -d "services/api/node_modules" ]; then
    echo "正在安装 API 服务依赖..."
    cd services/api && npm install --legacy-peer-deps && cd ../..
fi

echo "[3/4] 初始化数据库..."
echo "正在生成 Prisma 客户端..."
cd services/api && npm run prisma:generate
echo "正在同步数据库..."
npm run prisma:push
cd ../..

echo ""
echo "========================================"
echo "  启动服务"
echo "========================================"
echo ""

echo "[4/4] 启动 API 服务..."
echo "API 服务将在 http://localhost:3000 运行"
cd services/api && npm run dev &

echo ""
echo "✅ 启动完成！"
echo ""
echo "请在浏览器中访问以下地址："
echo "  - API 文档: http://localhost:3000"
echo "  - 健康检查: http://localhost:3000/health"
echo ""
echo "移动应用启动命令:"
echo "  cd apps/mobile"
echo "  npm run dev"
echo ""
