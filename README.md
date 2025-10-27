# Architecture Portfolio Website

A modern, minimalistic portfolio website for architectural designer Amjad Sarkar.

## Features

### Design & Aesthetics
- **Modern & Minimalistic**: Clean, professional design with a focus on architectural elegance
- **Neutral Color Palette**: White, grey, and beige tones that convey creativity and precision
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Dark/Light Mode**: User-friendly theme toggle with preference persistence

### Pages & Sections

1. **Home** (`index.html`)
   - Hero section with background architectural photo
   - Smooth scroll animations
   - Featured projects grid
   - Quick stats section
   - Call-to-action section

2. **About Me** (`about.html`)
   - Personal photo and introduction
   - Design philosophy with 4 core principles
   - Education details
   - Skills with progress bars
   - Expertise areas

3. **Portfolio** (`portfolio.html`)
   - Filterable project grid (Residential, Commercial, Landscape)
   - Interactive project cards with hover effects
   - Project modal with detailed information
   - High-quality project images

4. **Services** (`services.html`)
   - 6 comprehensive service offerings
   - Detailed service descriptions
   - Design process timeline
   - Service feature lists

5. **Testimonials** (`testimonials.html`)
   - Client and peer reviews
   - Profile photos
   - Rating displays
   - Multiple testimonial cards

6. **Contact** (`contact.html`)
   - Contact form with validation
   - Contact information
   - Google Maps integration
   - Social media links

### Technical Features

- **Smooth Animations**: Fade-in, scroll-triggered animations
- **Interactive Elements**: Portfolio filtering, modal popups, hover effects
- **Form Handling**: Contact form with validation
- **Responsive Navigation**: Mobile-friendly hamburger menu
- **Theme Persistence**: Dark/light mode preference saved in browser
- **Fast Loading**: Optimized images and lightweight code

## File Structure

```
/
├── index.html           # Home page
├── about.html           # About page
├── portfolio.html       # Portfolio page
├── services.html        # Services page
├── testimonials.html    # Testimonials page
├── contact.html         # Contact page
├── styles.css           # Main stylesheet
├── script.js            # JavaScript functionality
└── README.md           # This file
```

## Getting Started

1. **Open the Website**
   - Simply open `index.html` in your web browser
   - No build process or dependencies required
   - Works offline

2. **Customize Content**
   - Edit HTML files to update text, images, and information
   - Modify `styles.css` for color scheme changes
   - Adjust animations and interactions in `script.js`

3. **Add Your Images**
   - Replace placeholder images with your actual project photos
   - Recommended image dimensions: 800x600px for optimal loading

4. **Update Contact Information**
   - Edit contact details in `contact.html`
   - Update social media links in the footer sections

## Customization Guide

### Changing Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --accent-color: #b89d83;  /* Change to your preferred color */
    --text-primary: #1a1a1a;  /* Main text color */
    --bg-primary: #ffffff;    /* Background color */
}
```

### Adding Projects

In `portfolio.html`, add new portfolio cards:

```html
<div class="portfolio-card" data-category="residential" data-aos="fade-up">
    <div class="portfolio-image">
        <img src="your-image.jpg" alt="Project Name">
        <div class="portfolio-overlay">
            <h3>Your Project Name</h3>
            <p>Project description</p>
            <button class="btn btn-view" onclick="openProjectModal('projectId')">View Details</button>
        </div>
    </div>
</div>
```

Then add the project data in `script.js`:

```javascript
const projectData = {
    projectId: {
        title: 'Your Project',
        category: 'Residential',
        description: 'Your description...',
        // ... etc
    }
};
```

### Modifying Fonts

The website uses Google Fonts (Inter and Playfair Display). To change fonts:

1. Update the Google Fonts link in each HTML file's `<head>` section
2. Modify font-family declarations in `styles.css`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Credits

- **Images**: Unsplash (used for demonstration purposes)
- **Fonts**: Google Fonts (Inter & Playfair Display)
- **Icons**: Emoji icons for visual elements

## License

This portfolio template is created for personal use. Feel free to modify and use for your own portfolio.

## Contact

**Amjad Sarkar**
Architecture Designer
Bihar, India

- Email: amjad.sarkar@email.com
- Phone: +91 98765 43210

---

*Designed and developed for showcasing architectural projects and design expertise.*

