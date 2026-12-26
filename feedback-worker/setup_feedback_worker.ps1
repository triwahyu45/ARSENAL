$ErrorActionPreference = "Stop"
Set-Location -Path $PSScriptRoot

Write-Host ""
Write-Host "=== ARSENAL Private Feedback Worker Setup ===" -ForegroundColor Cyan
Write-Host "Token Anda TIDAK pernah dikirim ke AI/chat — langsung masuk ke Cloudflare Secret." -ForegroundColor Yellow
Write-Host ""

Write-Host "[1/4] Membuka halaman buat Fine-Grained GitHub Token di browser..." -ForegroundColor Green
Write-Host "  -> Token name     : arsenal-feedback-inbox"
Write-Host "  -> Repo access    : Only select repositories -> triwahyu45/ARSENAL-INBOX"
Write-Host "  -> Permissions    : Issues = Read and write | Metadata = Read-only | Administration = Read-only"
Write-Host "  -> Klik Generate token, lalu COPY tokennya (jangan tempel di chat!)."
Start-Process "https://github.com/settings/personal-access-tokens/new"
Read-Host "`nTekan ENTER kalau token sudah dicopy ke clipboard"

Write-Host "`n[2/4] Login Cloudflare (klik Approve di browser yang terbuka)..." -ForegroundColor Green
& npx.cmd wrangler login

Write-Host "`n[3/4] Menyimpan GITHUB_TOKEN ke Cloudflare Secret (tempel token di prompt bawah ini, input tersembunyi)..." -ForegroundColor Green
& npx.cmd wrangler secret put GITHUB_TOKEN

Write-Host "`n[4/4] Deploy Worker + rate-limiter dari wrangler.toml..." -ForegroundColor Green
& npx.cmd wrangler deploy

Write-Host ""
Write-Host "SELESAI! Copy URL *.workers.dev di atas, tambahkan '/v1/feedback' di belakangnya, lalu kirim URL itu ke chat AI." -ForegroundColor Cyan
Read-Host "Tekan ENTER untuk menutup"
