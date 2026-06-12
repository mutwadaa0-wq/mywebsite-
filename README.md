# Ahmed Elalmii - Fitness Coaching Website

Professional fitness coaching website for Ahmed Elalmii - IFBB Certified Personal Trainer and Sports Injury Specialist.

## Website Features

- **Responsive Design**: Mobile and desktop optimized
- **Typewriter Animation**: Animated hero headline
- **Service Selection**: Interactive goal selection with animations
- **Client Results Gallery**: Showcase client transformations
- **Comprehensive Registration Form**: Multi-section client intake form
- **Social Media Integration**: Instagram, Facebook, LinkedIn links
- **Professional Portfolio**: Certifications and expertise showcase
- **Email Contact**: Direct email contact system

## Project Structure

```
├── src/
│   ├── App.jsx           # Main React component
│   ├── main.jsx          # Entry point
│   └── index.css         # Tailwind CSS imports
├── images/               # Your professional photos
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── postcss.config.js    # PostCSS configuration
```

## Setup Instructions

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Navigate to the project folder:**
   ```bash
   cd c:\Users\CS\Desktop\HTML
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

   The website will open at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

This generates an optimized build in the `dist/` folder ready for deployment.

## Image Paths

Your photos are located in: `c:\Users\CS\Desktop\HTML\images\`

The website uses:
- `./images/ahmed%20w%20training.png` - About section photo
- `./images/ahmed%20nutrion.png` - Expertise section photo
- Client photos can be added to their dedicated sections

## Customization

### Social Media Links
Edit [src/App.jsx](src/App.jsx) - Contact section:
- Instagram: https://www.instagram.com/ahmed_elalmii?igsh=MWNyYzFjdHM5dnNyZw==
- Facebook: https://www.facebook.com/share/1CzXTryHbo/
- LinkedIn: https://www.linkedin.com/in/ahmed-elsayed-mahmoud-169492388

### Email Address
Contact form submits to: `mutwadaa0@gmail.com`

### Colors
Primary colors in Tailwind classes:
- Dark Green: `#1C2E1E`
- Light Green: `#4D6D47`
- Accent: `#EAECE9`

## Technologies Used

- **React 18**: UI library
- **Vite**: Fast build tool
- **Framer Motion**: Animation library
- **Tailwind CSS**: Utility-first CSS
- **Lucide React**: Icon library
- **PostCSS**: CSS processing

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect repository to Vercel
3. Auto-deploys on every push

### Netlify
1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`

### Traditional Hosting
1. Run `npm run build`
2. Upload `dist/` folder contents to server
3. Ensure server supports SPA (single-page application)

## Arabic Support

The website supports Arabic text. To add Arabic sections, use `lang="ar"` attribute and apply RTL styling as needed.

## Support & Contact

For website maintenance: mutwadaa0@gmail.com

---

**© 2024 Ahmed Elalmii. All rights reserved.**
