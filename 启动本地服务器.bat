@echo off
chcp 65001 >nul
echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                                                               ║
echo ║            灵弈 AI智能图书推荐平台 - 本地服务器               ║
echo ║                                                               ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.
echo 正在检测Python环境...
echo.

python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ✗ 未检测到Python，请先安装Python
    echo.
    echo 您可以：
    echo 1. 从 https://www.python.org 下载并安装Python
    echo 2. 或者直接双击 启动说明.bat 在浏览器中打开
    echo.
    pause
    exit /b
)

echo ✓ 已检测到Python
echo.
echo 正在启动本地Web服务器...
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo   服务器地址: http://localhost:8080
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo   用户登录: user001 / 123456
echo   管理员登录: admin001 / admin123
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo   提示: 按 Ctrl+C 可停止服务器
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.

timeout /t 2 >nul
start http://localhost:8080

python -m http.server 8080

