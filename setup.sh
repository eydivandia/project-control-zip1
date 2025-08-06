#!/bin/bash

echo "🛠 راه‌اندازی خودکار سیستم کنترل پروژه..."

# نصب Docker اگر وجود ندارد
if ! command -v docker &> /dev/null
then
  echo "🔧 نصب Docker..."
  apt update
  apt install -y docker.io
  systemctl enable docker
  systemctl start docker
fi

# نصب Docker Compose اگر وجود ندارد
if ! command -v docker-compose &> /dev/null
then
  echo "🔧 نصب Docker Compose..."
  apt install -y docker-compose
fi

# اجرای docker-compose
echo "🚀 اجرای پروژه با Docker Compose..."
docker-compose up --build -d

echo "✅ پروژه با موفقیت راه‌اندازی شد!"
echo "🌐 دسترسی به سیستم: http://your-server-ip"
