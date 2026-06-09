# Premium macOS-Themed Portfolio Website

A modern, premium portfolio website inspired by Apple's macOS design philosophy, showcasing the journey of an aspiring cloud engineer.

## 👤 Portfolio Owner

**BADRI SHANMUKHA SRINIVAS SAI**  
Aspiring Cloud Engineer | Final Year CSE Student  
Mohan Babu University

## ✨ Features

- **macOS Lock Screen**: Authentic lock screen with real-time clock and date
- **Interactive Desktop**: Folder icons that open as macOS Finder-style windows
- **Draggable Windows**: Fully functional window management system
- **macOS Dock**: Quick access dock with hover animations
- **Glassmorphism UI**: Premium glass-effect design throughout
- **Dark Mode**: Beautiful gradient backgrounds inspired by macOS
- **Mobile Responsive**: Fully optimized for all device sizes
- **Fast Loading**: Pure HTML, CSS, and Vanilla JavaScript - no frameworks
- **Static Website**: Ready for deployment on AWS S3 or any static hosting

## 🚀 Technologies Used

- HTML5
- CSS3 (Glassmorphism, Animations, Grid, Flexbox)
- Vanilla JavaScript (ES6+)
- No frameworks or dependencies

## 📂 Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # All JavaScript functionality
├── assets/
│   └── profile.jpg     # Profile image (replace with your photo)
└── README.md          # Documentation
```

## 🎨 Sections

1. **About** - Introduction and passion areas
2. **Projects** - Featured projects with live demos and GitHub links
3. **Experience** - Professional experience and leadership roles
4. **Certifications** - Completed and in-progress certifications
5. **Awards** - Recognition and achievements
6. **Skills** - Technical skills organized by category
7. **Contact** - Social media and contact information

## 🖼️ Setup Instructions

1. **Clone or download** this repository
2. **Replace profile image**: 
   - Add your photo to `assets/profile.jpg` (recommended: 500x500px)
   - Or the placeholder emoji will be used automatically
3. **Customize content**: 
   - All content is in `script.js` in the `folderContent` object
   - Update project links, experience, certifications, etc.
4. **Test locally**: 
   - Simply open `index.html` in a web browser
   - No build process or server required!

## 🌐 Deployment

### AWS S3 Static Website Hosting

1. Create an S3 bucket
2. Enable static website hosting
3. Upload all files (index.html, styles.css, script.js, assets/)
4. Set bucket policy for public read access
5. Access via S3 website endpoint

### Other Hosting Options

- **Netlify**: Drag and drop the folder
- **Vercel**: Connect GitHub repo or drag and drop
- **GitHub Pages**: Push to repo and enable Pages
- **Any static host**: Upload files via FTP/SFTP

## 📱 Mobile Responsive

The website is fully responsive and optimized for:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎯 Performance

- **Zero dependencies**: No React, no Node.js, no frameworks
- **Minimal file size**: < 100KB total (excluding images)
- **Fast load time**: < 1 second on average connections
- **Pure static**: No server-side processing required

## 🔧 Customization Guide

### Update Personal Information

Edit `script.js` and modify the `folderContent` object:

```javascript
const folderContent = {
    about: { /* Your about content */ },
    projects: { /* Your projects */ },
    // ... etc
};
```

### Change Colors

Edit `styles.css` and update the gradient colors:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Add New Sections

1. Add a new folder icon in `index.html`
2. Add corresponding dock item
3. Add content in `script.js` `folderContent` object

## 📧 Contact

- **Email**: badrishanmukha4@gmail.com
- **LinkedIn**: [linkedin.com/in/badri-shanmukha](https://www.linkedin.com/in/badri-shanmukha/)
- **GitHub**: [github.com/Shanmukha36](https://github.com/Shanmukha36)
- **Instagram**: [@shanmukha_msdian_73](https://www.instagram.com/shanmukha_msdian_73/)

## 📄 License

This project is open source and available for personal and commercial use.

## 🙏 Credits

Design inspired by Apple's macOS Big Sur and later versions.

---

**Built with ❤️ by BADRI SHANMUKHA SRINIVAS SAI**
