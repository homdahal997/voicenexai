# VoiceNex AI

Marketing site built with Next.js 16, React 19, Tailwind CSS 4, and the App Router.

## Requirements

- Node.js `>=20.9.0`
- npm `>=10`

## Local development

Run the development server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build options

### Standard Next.js server

```bash
npm install
npm run build
npm run start
```

### Standalone build for VPS deployment

This project is configured with Next.js `output: "standalone"`.

```bash
npm install
npm run build:standalone
npm run start:standalone
```

The standalone build outputs a self-contained server under `.next/standalone/` and copies the required static assets into it.

## Hostinger VPS deployment

Recommended approach: run the standalone build behind Nginx and keep the Node process alive with PM2.

For a domain-specific guide for your server, see:

- `deploy/HOSTINGER-UBUNTU-24.04.md`
- `deploy/nginx/voicenexai.com.conf`

### 1. Prepare the VPS

Install:

- Node.js 20 or 22 LTS
- npm
- Nginx
- PM2

Example:

```bash
sudo apt update
sudo apt install -y nginx
sudo npm install -g pm2
```

Install Node.js from NodeSource or your preferred Node 20/22 package source.

### 2. Upload the project

Clone or upload the repository to the VPS, then install dependencies:

```bash
npm ci
```

### 3. Build the production bundle

```bash
npm run build:standalone
```

### 4. Start the app with PM2

An `ecosystem.config.cjs` file is included in the repo.

```bash
pm2 start ecosystem.config.cjs --env production
pm2 save
pm2 startup
```

The app will listen on:

- `HOSTNAME=127.0.0.1`
- `PORT=3000`

### 5. Configure Nginx as a reverse proxy

Example Nginx site config:

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_buffering off;
    }
}
```

Enable the config and reload Nginx.

### 6. Add SSL

After DNS points to the VPS, use Let's Encrypt / Certbot to enable HTTPS.

## Deployment checklist

- Node version is `20.9+`
- `npm ci` completed successfully
- `npm run build:standalone` completed successfully
- PM2 process is online
- Nginx proxies to `127.0.0.1:3000`
- DNS points to the VPS
- SSL certificate is installed

## Notes

- No required environment variables are currently defined in the app.
- This is currently a single-instance deployment plan.
- If you later add runtime secrets, keep them in VPS environment variables or a process manager config, not in git.
