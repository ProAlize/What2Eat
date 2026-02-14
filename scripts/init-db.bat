@echo off
chcp 65001 >nul
echo ========================================
echo   What2Eat 数据库初始化脚本
echo ========================================
echo.

cd services\api

echo [1/2] 生成 Prisma 客户端...
call npm run prisma:generate
if errorlevel 1 (
    echo ❌ Prisma 客户端生成失败
    pause
    exit /b 1
)

echo [2/2] 同步数据库...
call npm run prisma:push
if errorlevel 1 (
    echo ❌ 数据库同步失败
    pause
    exit /b 1
)

echo.
echo ✅ 数据库初始化完成！
echo.
pause
