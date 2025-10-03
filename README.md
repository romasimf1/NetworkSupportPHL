# Network Support Philadelphia Website

A modern, responsive website for Network Support services in Philadelphia with bilingual support (English/Russian), online booking calendar, and admin panel.

## Features

- 🎨 Modern, responsive design
- 🌐 Bilingual support (English/Russian)
- 📅 Online booking calendar
- 📧 Contact forms with EmailJS integration
- 📊 Google Analytics integration
- 👨‍💼 Admin panel for content management
- 🔍 SEO optimized for local Philadelphia market
- 📱 Mobile-first design

## Services Included

- Router & Network Setup
- WiFi Installation
- Computer Repair
- Custom PC Building
- Website Development
- Domain & Hosting Setup
- Security Camera Installation
- IT Consulting

## 🚀 Live Demo

**View the live website:** [https://romasimf1.github.io/NetworkSupportPHL](https://romasimf1.github.io/NetworkSupportPHL)

*Hosted on GitHub Pages - Professional Network Support Philadelphia Website*

## Setup Instructions

### 1. Quick Deploy to GitHub Pages

1. **Create GitHub repository** named `NetworkSupportPHL`
2. **Clone this repository** or download files
3. **Update URLs** in the code (see step 5)
4. **Push to GitHub** and enable Pages
5. **Site goes live** automatically!

### 2. Local Development

```bash
# Clone repository
git clone https://github.com/romasimf1/NetworkSupportPHL.git
cd NetworkSupportPHL

# Start local server
python -m http.server 8000

# Open in browser
# http://localhost:8000
```

### 3. Project Structure

```
NetworkSupportPHL/
├── 📄 index.html          # Main website
├── 📄 admin.html          # Admin panel (password: admin123)
├── 📁 css/               # Stylesheets
├── 📁 js/modules/        # ES6 Modules architecture
│   ├── 🔧 main.js        # Entry point & initialization
│   ├── 🛠️ utils.js       # Utilities (notifications, debounce)
│   ├── 🌐 lang.js        # i18n (English/Russian)
│   ├── ✅ validation.js  # Form validation
│   ├── 🧭 navigation.js  # Mobile menu & scrolling
│   ├── 📝 forms.js       # Contact & booking forms
│   ├── 💬 chat.js        # Live chat & quiz system
│   ├── 📅 calendar.js    # Booking calendar widget
│   └── ✨ animations.js  # Scroll animations & effects
├── 📄 README.md          # This file
├── 📄 robots.txt         # SEO
├── 📄 sitemap.xml        # SEO
└── 📄 .gitignore         # Git ignore rules
```

### 4. Modular Architecture

The JavaScript code uses ES6 modules for better maintainability:

- **`main.js`** - Entry point and initialization coordinator
- **`utils.js`** - Utility functions (notifications, formatting, debounce)
- **`lang.js`** - Localization system (English/Russian translations)
- **`validation.js`** - Form validation logic with error handling
- **`navigation.js`** - Mobile menu and smooth scrolling
- **`forms.js`** - Contact forms and booking system
- **`chat.js`** - Interactive chat bot with quiz system
- **`calendar.js`** - Booking calendar widget
- **`animations.js`** - Scroll animations and visual effects

### 2. EmailJS Setup (for contact forms)

1. Go to [EmailJS](https://www.emailjs.com/) and create an account
2. Create a new email service (Gmail, Outlook, etc.)
3. Create email templates for contact forms and bookings
4. Get your Service ID, Template ID, and Public Key
5. Update the following in `js/script.js`:
   ```javascript
   emailjs.init('YOUR_PUBLIC_KEY');

   emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
   ```

### 3. Google Analytics Setup

1. Go to [Google Analytics](https://analytics.google.com/) and create an account
2. Create a new property for your website
3. Get your Measurement ID (format: G-XXXXXXXXXX or UA-XXXXXXXXX)
4. Replace `GA_MEASUREMENT_ID` in `index.html` with your actual ID

### 4. Admin Panel Access

- Default admin password: `admin123`
- Access admin panel at: `admin.html`
- Change the password in `admin.html` for security

### 5. Domain and Hosting

#### Option 1: GitHub Pages (Free)
1. Create a GitHub repository
2. Upload all files to the repository
3. Go to Settings > Pages
4. Select main branch as source
5. Your site will be available at: `https://yourusername.github.io/repository-name`

#### Option 2: Traditional Hosting
1. Purchase a domain from GoDaddy or similar
2. Choose a hosting provider (Hostinger, Bluehost, etc.)
3. Upload files via FTP
4. Point domain to hosting

### 6. Local Development

To test locally:
```bash
# Using Python (if available)
python -m http.server 8000

# Or using Node.js
npx http-server -p 8000

# Then open http://localhost:8000 in your browser
```

## Customization

### Colors and Branding

Edit `css/style.css` to change:
- Primary color: `--primary-color` or `.btn-primary` background
- Font: Update Google Fonts link in HTML
- Logo: Replace text logo with image

### Services and Pricing

Edit the services section in `index.html`:
- Update service descriptions
- Modify pricing
- Add or remove services

### Contact Information

Update in `index.html`:
- Phone number
- Email address
- Business hours
- Service area

## SEO Optimization

The site includes:
- Meta tags for title and description
- Structured data (JSON-LD) for local business
- Local Philadelphia keywords
- Mobile-friendly design
- Fast loading optimization

## Admin Panel Features

- Dashboard with statistics
- Content management (hero section, contact info)
- Portfolio image management
- Message inbox
- Google Analytics configuration
- Email settings

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## ⚠️ CRITICAL SECURITY NOTES

### BEFORE GOING LIVE - MUST COMPLETE:

1. **Change Admin Password** - Default: `admin123` → Update in `admin.html`
2. **Configure EmailJS** - Replace demo keys with real EmailJS credentials
3. **Setup Google Analytics** - Replace `GA_MEASUREMENT_ID` with real tracking ID
4. **Update Contact Info** - Replace placeholder phone/email in HTML
5. **Update Domain URLs** - Replace `your-domain.com` in sitemap.xml, robots.txt, schema markup
6. **Enable HTTPS** - Never run admin panel over HTTP
7. **Backup Strategy** - Implement regular backups of localStorage data

### Security Best Practices:
- Use HTTPS in production (required for security)
- Regularly update EmailJS and Google Analytics credentials
- Implement proper server-side authentication for admin panel
- Consider using environment variables for sensitive data
- Backup admin data regularly (localStorage is not persistent)
- Monitor for security vulnerabilities in dependencies

## Support

For technical support or customization requests:
- Check the admin panel for common settings
- Review browser console for JavaScript errors
- Ensure all API keys are correctly configured

## License

This project is created for Network Support Philadelphia business use.

---

**Note:** This is a static website. For advanced features like user accounts, payment processing, or database storage, consider upgrading to a CMS like WordPress or a framework like React with a backend.
