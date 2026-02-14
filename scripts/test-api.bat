@echo off
chcp 65001 >nul
echo ========================================
echo   What2Eat API 测试脚本
echo ========================================
echo.

echo [1/6] 测试健康检查...
curl -s http://localhost:3000/health
echo.
echo.

echo [2/6] 获取偏好设置...
curl -s http://localhost:3000/preferences
echo.
echo.

echo [3/6] 更新偏好设置...
curl -s -X PUT -H "Content-Type: application/json" -d "{\"dietType\":\"辣\",\"taste\":\"麻辣\",\"budgetMin\":30,\"budgetMax\":100,\"maxDistanceKm\":3}" http://localhost:3000/preferences
echo.
echo.

echo [4/6] 搜索餐厅...
curl -s "http://localhost:3000/restaurants/search?keyword=火锅"
echo.
echo.

echo [5/6] 添加餐饮记录...
curl -s -X POST -H "Content-Type: application/json" -d "{\"restaurantName\":\"海底捞\",\"itemName\":\"麻辣锅\",\"portion\":3,\"note\":\"很好吃\"}" http://localhost:3000/meals
echo.
echo.

echo [6/6] 获取今日推荐...
curl -s http://localhost:3000/recommendations/today
echo.
echo.

echo ========================================
echo   测试完成！
echo ========================================
pause
