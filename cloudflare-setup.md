# Setting Up Cloudflare CDN for the Frontend

To serve the React frontend through Cloudflare's CDN and ensure fast global load times, follow these steps.

## Option 1: Cloudflare Pages (Recommended for React/Vite SPAs)

Cloudflare Pages is the easiest way to host and distribute your frontend globally.

### Step 1: Connect your Repository
1. Log in to your [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Navigate to **Workers & Pages** > **Overview**.
3. Click **Create application** > **Pages** > **Connect to Git**.
4. Connect your GitHub/GitLab account and select the repository containing this project.

### Step 2: Configure the Build Settings
For this Vite React project, use the following settings:
- **Framework preset**: `Vite` (or `None`)
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Root directory**: `frontend` (Important since it's a monorepo structure)

### Step 3: Set Environment Variables (Optional)
If your frontend needs to know where the backend is hosted (e.g., `VITE_API_URL`), add it under the **Environment variables** section during setup.

### Step 4: Deploy
Click **Save and Deploy**. Cloudflare will automatically build and distribute your frontend globally on its CDN.

---

## Option 2: Traditional Cloudflare CDN (Proxying an existing server)

If you are hosting the frontend on a server like VPS, AWS, or Heroku, you can put Cloudflare in front of it.

### Step 1: Add your Domain
1. In the Cloudflare Dashboard, click **Add a Site** and enter your domain name.
2. Select a plan (the Free plan is sufficient for standard CDN caching).
3. Cloudflare will scan your DNS records. Verify them and click **Continue**.

### Step 2: Change Nameservers
1. Go to your domain registrar (e.g., Namecheap, GoDaddy).
2. Replace your current nameservers with the Cloudflare nameservers provided.
3. Wait for DNS propagation (can take a few minutes to hours).

### Step 3: Configure Caching and Security
1. Ensure the orange cloud icon (Proxied) is enabled next to your DNS A/CNAME records for your frontend.
2. Under **SSL/TLS**, set encryption mode to **Full (strict)** if your server has an SSL certificate, or **Flexible** if not.
3. Under **Caching** > **Configuration**, you can leave the standard caching level, which will automatically cache static assets (JS, CSS, images) from your React build.

### Caching Rules for SPA (Single Page Application)
React SPAs have dynamic client-side routing. Ensure you setup a Page Rule to handle standard cache behaviors or rely on standard settings which automatically cache `.js` and `.css` files efficiently.
