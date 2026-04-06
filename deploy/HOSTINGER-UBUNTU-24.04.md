# VoiceNex AI deployment on Hostinger VPS (Ubuntu 24.04 LTS)

This guide deploys the app for the domain `voicenexai.com` using:

- Ubuntu 24.04 LTS
- Node.js 22 LTS
- PM2
- Nginx
- Let's Encrypt / Certbot

## 1. Install system packages

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y nginx curl git unzip ufw
```

## 2. Install Node.js 22 LTS

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
node -v
npm -v
```

## 3. Install PM2 and Certbot

```bash
sudo npm install -g pm2
sudo apt install -y certbot python3-certbot-nginx
```

## 4. Open firewall

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw --force enable
sudo ufw status
```

## 5. Upload the project

Clone the repository or upload the app into a directory such as:

```bash
mkdir -p /var/www/voicenexai
cd /var/www/voicenexai
```

If using git:

```bash
git clone <your-repository-url> .
```

## 6. Install dependencies and build

```bash
cd /var/www/voicenexai
npm ci
npm run build:standalone
```

## 7. Start the app with PM2

```bash
cd /var/www/voicenexai
pm2 start ecosystem.config.cjs --env production
pm2 save
pm2 startup
```

Then run the extra command PM2 prints for system startup.

Check status:

```bash
pm2 status
pm2 logs voicenexai --lines 100
```

## 8. Configure Nginx

Copy the included config file into Nginx:

```bash
sudo cp deploy/nginx/voicenexai.com.conf /etc/nginx/sites-available/voicenexai.com
sudo ln -s /etc/nginx/sites-available/voicenexai.com /etc/nginx/sites-enabled/voicenexai.com
sudo nginx -t
sudo systemctl reload nginx
```

If the default site is still enabled, remove it:

```bash
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

## 9. Point DNS to the VPS

In Hostinger DNS, point both records to the VPS public IP:

- `A` record for `@` -> your VPS IP
- `A` record for `www` -> your VPS IP

Wait for DNS to propagate before requesting SSL.

## 10. Install SSL certificates

```bash
sudo certbot --nginx -d voicenexai.com -d www.voicenexai.com
```

Choose the redirect option when prompted.

Test renewal:

```bash
sudo certbot renew --dry-run
```

## 11. Verify the deployment

```bash
curl -I http://127.0.0.1:3001
curl -I https://voicenexai.com
pm2 status
sudo systemctl status nginx
```

## Update workflow

When you deploy a new version:

```bash
cd /var/www/voicenexai
git pull
npm ci
npm run build:standalone
pm2 restart voicenexai
```

## Useful commands

```bash
pm2 logs voicenexai --lines 100
pm2 restart voicenexai
pm2 stop voicenexai
pm2 delete voicenexai
sudo nginx -t
sudo systemctl reload nginx
```

## Notes

- PM2 starts the app on `127.0.0.1:3001`.
- Nginx proxies public traffic to `127.0.0.1:3001`.
- `www.voicenexai.com` is redirected to `https://voicenexai.com` in the included Nginx config.
- If you later add environment variables, place them in PM2 or a server-side env file, not in the repo.