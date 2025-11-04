@echo off
cd /d "%~dp0"

REM 启动前端HTTP服务器（完全静默，输出重定向到日志文件）
python -m http.server 8000 > frontend_log.txt 2>&1

