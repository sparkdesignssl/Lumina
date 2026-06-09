# Lumina | Premium Web Asset & CSS Generator

Lumina is a highly polished, responsive developer utility site built to generate CSS Glassmorphism, custom SVG blobs, rich gradients, and soft multi-layered shadows. It features a complete Stripe paywall checkout simulation to unlock Tailwind CSS and React components, making it a turnkey template for passive income.

## ✨ Features

- **CSS Glassmorphism Builder:** Adjust opacity, blur, border details, and shadow spreads with a live canvas.
- **Seeded SVG Blob Generator:** Algorithmic closed cubic bezier curves that generate smooth organic vectors.
- **Dynamic CSS Gradients:** Supports linear and radial modes with angle tuning and up to 3 custom color stops.
- **Layered Soft Shadows:** Ambient depth simulation using mathematical multi-layered box shadows.
- **Monetization Mechanics:** Built-in sponsor cards, premium locks, pricing panels, and simulated Stripe checkout screens.
- **Rich Aesthetics:** Sleek dark space theme, glowing sliders, glassmorphic header, and ambient floating mesh particles.

## 🚀 How to Run Locally

Since Lumina is built as a zero-dependency, static single-page application (SPA), it does not require node packaging. 

Simply open the project folder and double-click `index.html` to open it in your browser. Alternatively, serve it via any simple local web server:

```bash
# Using Python
python -m http.server 8000

# Using Node (if installed)
npx serve .
```

---

## 💰 Monetization & Deployment Guide

To turn this project into a passive income generator, follow these three deployment steps:

### 1. Host for Free ($0 Overhead)
Host the site on platforms with free tiers to ensure a 100% net profit margin:
- **Netlify / Vercel:** Connect this directory to your GitHub repository. Vercel and Netlify will deploy it automatically with custom domain support.
- **GitHub Pages:** Go to your repository settings -> Pages, select `/root` branch, and enable hosting.

### 2. Replace Stripe Payment Simulation
Currently, `app.js` runs a Stripe payment checkout mockup. To plug in a real subscription or purchase gateway:
1. Create a free account at [Stripe](https://stripe.com).
2. Go to **Products** and create a product named "Lumina Pro Lifetime Access" for $9.00.
3. Generate a **Stripe Payment Link** in the Stripe Dashboard.
4. Update `app.js` in the `checkoutBtn` event listener:
   ```javascript
   // Replace simulated checkout modal trigger with redirect to Stripe Payment Link
   elements.checkoutBtn.addEventListener('click', () => {
       window.location.href = "https://buy.stripe.com/your_payment_link_id";
   });
   ```
5. Set up a webhook or use Stripe Customer Portal to redirect back to your site with a URL query parameter like `?session_id=checkout_success`.
6. Parse this URL parameter on load to permanently activate `lumina_pro_unlocked` in local storage:
   ```javascript
   if (window.location.search.includes('session_id=')) {
       localStorage.setItem('lumina_pro_unlocked', 'true');
       // Clean up URL query parameters
       window.history.replaceState({}, document.title, window.location.pathname);
   }
   ```

### 3. Add Advertising & Sponsors
Sponsorship slots are pre-formatted inside the left sidebar panel (`controls-panel` -> `sponsor-card`).
- **Google AdSense:** Paste your AdSense script tag in `index.html` and replace the placeholder `.sponsor-card` markup with your responsive display ad block.
- **Carbon Ads / BuySellAds:** Popular ad networks tailored for developers. Apply on their platforms and paste their JS tags directly inside the container.
- **Affiliate Programs:** Link the sponsor buttons to developer tools, premium hosting (e.g. Hostinger, Vercel affiliates), or template packs.

---

## 🔍 SEO Strategy for Organic Traffic

To rank organically for high-intent developer keywords:
1. **Target Long-tail Terms:** Write secondary pages or blogs targeting terms like "how to build glassmorphism in Tailwind", "best layered box shadows css", or "svg blob react generator".
2. **OpenGraph & Twitter Cards:** Customize the meta headers in `index.html` to display rich graphics when shared on Twitter or Discord.
3. **Structured Schema Data:** Include `SoftwareApplication` JSON-LD schema inside `index.html` headers so Google displays a structured review snippet on search result lists.
