@echo off
chcp 65001 >nul
cd /d "C:\Users\71715\Downloads\codex\elmboot"

echo ========================================
echo   移动点餐系统 - 后端启动脚本
echo ========================================
echo.

REM 检查 mvn
where mvn >nul 2>nul
if errorlevel 1 (
    echo [错误] 未找到 mvn 命令，请确保 Maven 已安装并添加到环境变量
    pause
    exit /b 1
)

echo [信息] 正在编译并启动 SpringBoot 服务...
echo [信息] 端口: 8081
echo [信息] 数据库: MySQL elm
echo.

call mvn spring-boot:run

if errorlevel 1 (
    echo.
    echo [错误] 后端启动失败，请检查：
    echo   1. MySQL 是否已启动
echo   2. elm 数据库是否已创建（执行 sql/init.sql）
echo   3. application.properties 中的数据库密码是否正确
    pause
)
