# Confidex - Static HTML Website

This directory contains static HTML files converted from the React application, providing a fully functional website without requiring JavaScript compilation or a build process.

## 🚀 What's Included

### Complete HTML Pages
- **`index.html`** - Main homepage with hero section, articles, products, and newsletter
- **`shop.html`** - Product catalog with filtering and search functionality
- **`cart.html`** - Shopping cart with item management and checkout
- **`education.html`** - Educational resources and articles
- **`404.html`** - Custom 404 error page
- **`template.html`** - Base template for creating additional pages

### Features
- ✅ Responsive design with mobile-first approach
- ✅ Tailwind CSS for styling (loaded via CDN)
- ✅ Interactive elements with vanilla JavaScript
- ✅ Consistent navigation and footer across all pages
- ✅ Product filtering and search functionality
- ✅ Shopping cart with quantity management
- ✅ Newsletter subscription forms
- ✅ Mobile-friendly navigation menu

## 🛠️ How to Use

### 1. Quick Start
Simply open any HTML file in a web browser. No server setup required!

```bash
# Open the main page
open index.html

# Or navigate to specific pages
open shop.html
open cart.html
open education.html
```

### 2. Local Development Server (Optional)
For better development experience, you can use a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

### 3. Customizing Pages
Use the `template.html` file as a base for creating new pages:

1. Copy `template.html` to a new file (e.g., `news.html`)
2. Replace `PAGE_TITLE` with your page title
3. Replace `PAGE_HEADING` with your main heading
4. Replace `PAGE_DESCRIPTION` with your page description
5. Customize the content section as needed

## 📁 File Structure

```
alpha-vitality-hub/
├── index.html              # Main homepage
├── shop.html               # Product catalog
├── cart.html               # Shopping cart
├── education.html          # Educational resources
├── 404.html               # Error page
├── template.html           # Base template
├── README-HTML.md          # This file
└── public/                 # Assets directory
    ├── placeholder.svg     # Placeholder images
    └── lovable-uploads/    # Hero image
```

## 🎨 Design System

### Colors
- **Navy**: Primary brand color (`hsl(210 82% 25%)`)
- **Gold**: Accent color (`hsl(45 85% 58%)`)
- **Graphite**: Secondary color (`hsl(210 15% 25%)`)

### Typography
- Clean, modern fonts with excellent readability
- Consistent heading hierarchy
- Proper contrast ratios for accessibility

### Components
- Responsive navigation with mobile menu
- Card-based layouts for content
- Consistent button styles and hover effects
- Form elements with proper focus states

## 🔧 Customization

### Adding New Pages
1. Use `template.html` as a starting point
2. Update the navigation links in the header
3. Customize the content section
4. Ensure all internal links are correct

### Styling Changes
- Modify the CSS variables in the `<style>` section
- Update Tailwind classes for layout changes
- Add custom CSS for specific components

### JavaScript Functionality
- All interactive features use vanilla JavaScript
- Functions are clearly named and documented
- Easy to extend with additional functionality

## 📱 Responsive Design

The website is fully responsive and works on:
- Desktop computers (1200px+)
- Tablets (768px - 1199px)
- Mobile phones (320px - 767px)

Key responsive features:
- Mobile-first navigation menu
- Flexible grid layouts
- Responsive typography
- Touch-friendly buttons and forms

## 🌐 Browser Compatibility

Tested and compatible with:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Notes

### Assets
- Images use placeholder SVGs for demonstration
- Hero image references the existing `lovable-uploads` directory
- All icons are inline SVGs for consistency

### Performance
- Tailwind CSS loaded via CDN for simplicity
- Minimal JavaScript for essential functionality
- Optimized for fast loading and smooth interactions

### SEO
- Proper HTML5 semantic structure
- Meta tags and descriptions
- Accessible navigation and content

## 🚀 Deployment

These HTML files can be deployed to any static hosting service:

- **Netlify** - Drag and drop deployment
- **Vercel** - Git-based deployment
- **GitHub Pages** - Free hosting for repositories
- **AWS S3** - Scalable static hosting
- **Traditional web servers** - Apache, Nginx, etc.

## 🤝 Contributing

To add new features or pages:
1. Use the existing design patterns
2. Maintain consistency with the current styling
3. Test on multiple devices and browsers
4. Update this README with any new information

## 📞 Support

For questions or issues:
1. Check the existing code for examples
2. Review the template file for structure
3. Ensure all links and navigation are correct
4. Test functionality across different devices

---

**Confidex** - Empowering men to take control of their health and vitality through science-backed solutions.
