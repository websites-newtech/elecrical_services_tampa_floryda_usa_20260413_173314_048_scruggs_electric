# Scruggs Electric II LLC — Website

A complete, production-ready static website for Scruggs Electric II LLC — professional electrical contractors.

---

## 📁 File Structure

```
website/
├── index.html              # Main single-page website
├── assets/
│   ├── css/
│   │   └── main.css        # Custom styles (animations, components, layout)
│   └── js/
│       └── main.js         # Interactions (menu, scroll spy, form, animations)
├── design_decisions.md     # Design rationale & aesthetic decisions
└── README.md               # This file
```

---

## 🚀 Deployment

### Option 1: Netlify (Recommended — Free, instant)
1. Go to [netlify.com](https://netlify.com) and sign up
2. Drag the entire `website/` folder onto the Netlify dashboard
3. Your site is live in seconds at `yoursite.netlify.app`
4. Add a custom domain in Site Settings → Domain Management

### Option 2: GitHub Pages (Free)
1. Create a new GitHub repository
2. Upload all files from the `website/` folder to the repo root
3. Go to Settings → Pages → Source: `main` branch, `/ (root)`
4. Site will be live at `https://yourusername.github.io/repo-name`

### Option 3: Any Static Host
The website is pure HTML/CSS/JS — upload to:
- **Hostinger** — drag & drop File Manager
- **Bluehost / GoDaddy** — upload via cPanel File Manager  
- **Cloudflare Pages** — connect GitHub repo, auto-deploy

No build process, no npm, no Node.js required.

---

## 🔧 Customization

### Update Contact Information
In `index.html`, find and update:
```html
<a href="tel:+1">Call for Availability</a>
```
Replace with real phone number:
```html
<a href="tel:+15551234567">(555) 123-4567</a>
```

### Connect the Contact Form
Currently the form simulates submission. To make it live:

**Option A: Formspree (easiest)**
1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form, get your endpoint URL
3. In `main.js`, find the `setTimeout` in `initContactForm()`
4. Replace with:
```js
const formData = new FormData(form);
fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  body: formData,
  headers: { 'Accept': 'application/json' }
})
.then(response => {
  if (response.ok) {
    // show success
    successMsg.style.display = 'flex';
    form.reset();
  }
})
.catch(() => {
  // show error
});
```

**Option B: EmailJS**
1. Sign up at [emailjs.com](https://www.emailjs.com)
2. Follow their SDK setup instructions

### Update Colors
All brand colors are defined in `index.html` Tailwind config and `assets/css/main.css`:
```css
:root {
  --color-yellow: #f0a500;  /* Main gold accent */
  --color-amber:  #d4900a;  /* Hover state */
  --color-black:  #0f0f0f;  /* Hero background */
  --color-dark:   #1a1a1a;  /* Section backgrounds */
}
```

### Add a Logo
Once you have a logo file:
1. Save it as `assets/images/logo.png` (or `.svg`)
2. In `index.html`, find the logo section in the navbar and replace the bolt SVG:
```html
<img src="assets/images/logo.png" alt="Scruggs Electric II LLC logo" width="140" height="40">
```

### Add Real Photos
Place photos in `assets/images/`:
- `hero-bg.jpg` — Hero background (electrical work, team, equipment)
- `team.jpg` — About section team photo
- Add `<img>` tags where appropriate

Recommended free sources: [Unsplash](https://unsplash.com), [Pexels](https://pexels.com) — search "electrician," "electrical work," "contractor"

---

## 📱 Browser Support

- Chrome 90+ ✅
- Firefox 88+ ✅
- Safari 14+ ✅
- Edge 90+ ✅
- Mobile Safari (iOS 14+) ✅
- Chrome Mobile ✅

---

## ✅ Features

- [x] Fully responsive (mobile-first)
- [x] Sticky navbar with scroll-activated background
- [x] Mobile hamburger menu with animated toggle
- [x] Smooth scroll navigation
- [x] Scroll spy (active nav link highlighting)
- [x] Staggered page-load hero animations
- [x] Intersection Observer scroll animations
- [x] Contact form with validation + honeypot spam protection
- [x] `prefers-reduced-motion` support
- [x] Keyboard navigation support
- [x] ARIA labels and roles
- [x] 44px+ touch targets
- [x] Custom gold/amber scrollbar
- [x] Footer with year auto-update
- [x] Open Graph meta tags

---

## 📞 Support

For customization help or issues, refer to:
- Tailwind CSS docs: [tailwindcss.com/docs](https://tailwindcss.com/docs)
- Formspree docs: [help.formspree.io](https://help.formspree.io)