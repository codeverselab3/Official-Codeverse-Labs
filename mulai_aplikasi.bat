@echo off
cd /d "%~dp0"
title Codeverse Labs — Dev Server
if not exist "node_modules" (
  echo Menginstal dependencies...
  call npm.cmd install --no-audit --no-fund
)
if not exist ".env.local" (
  echo Catatan: .env.local belum ditemukan. Salin .env.example menjadi .env.local dan isi kredensial Supabase Anda.
)
echo Menjalankan Codeverse Labs di http://localhost:3000 ...
call npm.cmd run dev
pause
