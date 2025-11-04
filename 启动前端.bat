@echo off
chcp 65001 >nul
title 灵弈AI - 前端服务器
color 0B

cd /d "%~dp0"

echo.
echo ============================================================
echo   灵弈AI图书推荐平台 - 前端服务器
echo ============================================================
echo.
echo [启动] 正在启动前端HTTP服务器...
echo [地址] http://localhost:8000
echo [提示] 按 Ctrl+C 停止服务器
echo ============================================================
echo.

python -m http.server 8000

echo.
echo [信息] 前端服务器已停止
pause

