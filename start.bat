@echo off
chcp 65001 >nul
echo ========================================
echo   What2Eat 一键启动脚本
echo   今天吃什么 - 解决每天吃什么的难题
echo ========================================
echo.

REM 检查端口是否被占用
echo [0/4] 检查端口 3000...
netstat -ano | findstr ":3000" >nul
if %errorlevel%==0 (
    echo ⚠️ 端口 3000 已被占用，尝试终止现有进程...
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3000" ^| findstr "LISTENING"') do (
        taskkill /F /PID %%a >nul 2>&1
    )
    echo 已终止占用进程
    timeout /t 2 >nul
)

echo [1/4] 检查并安装依赖...
if not exist "node_modules" (
    echo 正在安装依赖，请稍候...
    call npm install --legacy-peer-deps
    if errorlevel 1 (
        echo ❌ 依赖安装失败
        pause
        exit /b 1
    )
)

echo [2/4] 检查 API 服务依赖...
if not exist "services\api\node_modules" (
    echo 正在安装 API 服务依赖...
    call npm install --prefix services\api --legacy-peer-deps
)

echo [3/4] 初始化数据库...
echo 正在生成 Prisma 客户端...
call npm run prisma:generate --prefix services\api 2>nul
echo 正在同步数据库...
call npm run prisma:push --prefix services\api 2>nul

echo.
echo ========================================
echo   启动服务
echo ========================================
echo.

echo [4/4] 启动 API 服务...
start "What2Eat API" cmd /k "cd services\api && npm run dev"

echo.
echo ✅ 启动完成！
echo.
echo 请在浏览器中访问以下地址：
echo   - API 文档: http://localhost:3000
echo   - 健康检查: http://localhost:3000/health
echo.
echo 移动应用启动命令:
echo   cd apps\mobile
echo   npm run dev
echo.
echo 按任意键退出...
pause >nul
