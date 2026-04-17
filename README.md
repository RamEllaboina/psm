# Bright Future School Website

A fully responsive, modern, and professional school website built with HTML, CSS, and JavaScript.

## Features

### Design
- Clean, modern UI with professional school theme
- Soft color palette (blue, white, light gray)
- Smooth animations and transitions
- Fully responsive (mobile, tablet, desktop)
- Sticky navigation bar
- Google Fonts (Poppins)
- Hover effects, shadows, and smooth scrolling

### Sections
1. **Home**
   - Hero section with school name, tagline, and background image
   - Call-to-action buttons (Apply Now, Contact Us)
   - Highlights section with animated counters (students, teachers, results)
   - Latest announcements slider

2. **About**
   - School history
   - Vision & mission
   - Principal message with image

3. **Academics**
   - Classes offered (Pre-Primary to Senior Secondary)
   - Curriculum details (CBSE/State Board)
   - Subjects grid layout
   - Teaching methodology cards

4. **Admissions**
   - Step-by-step admission process
   - Eligibility criteria
   - Fee structure table
   - Admission form with JavaScript validation

5. **Faculty**
   - Teacher cards with photo, name, subject, experience
   - Hover animation effects

6. **Student Life**
   - Events, sports, clubs
   - Card-based layout with icons

7. **Gallery**
   - Image gallery with grid layout
   - Lightbox preview on click

8. **Facilities**
   - Cards for labs, library, transport, playground
   - Icons and short descriptions

9. **Notices**
   - Scrollable notice board
   - Highlighted important updates

10. **Contact**
    - Contact form with validation
    - Google Maps embed
    - Address, phone, email

### Advanced Features
- Smooth scrolling navigation
- Animated counters (students, teachers, results)
- Image slider / carousel for announcements
- Lightbox gallery
- Form validation using JavaScript
- Back-to-top button
- Loading animation (preloader)
- Active navigation link on scroll
- Scroll animations for cards

### Technical Details
- **CSS**: Flexbox and Grid for layout
- **Gradients**: Modern gradient backgrounds
- **Shadows**: Professional shadow effects
- **Transitions**: Smooth hover animations
- **Responsive**: Mobile-first approach
- **SEO**: Semantic HTML tags, meta descriptions
- **Accessibility**: Proper heading hierarchy, alt tags

## File Structure

```
psm/
├── index.html          # Main HTML file with all sections
├── styles.css          # Complete styling with responsive design
├── script.js           # JavaScript for interactivity
├── favicon.svg         # Favicon icon
└── README.md          # Project documentation
```

## How to Use

1. **Open the website**
   - Simply open `index.html` in any modern web browser
   - No server or build process required

2. **Customization**
   - Edit `index.html` to change content
   - Edit `styles.css` to modify colors, fonts, and layout
   - Edit `script.js` to adjust JavaScript functionality

3. **Images**
   - Currently using Unsplash placeholder images
   - Replace with your own school images by updating the `src` attributes

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Breakpoints

- Desktop: 1024px and above
- Tablet: 768px - 1023px
- Mobile: 767px and below

## Form Validation

Both the Admission Form and Contact Form include:
- Required field validation
- Email format validation
- Phone number validation (10 digits)
- Minimum length validation
- Real-time error messages
- Success message on submission

## External Dependencies

- **Google Fonts**: Poppins font family
- **Font Awesome**: Icon library (CDN)
- **Unsplash**: Placeholder images (CDN)

## Admin Dashboard

The website includes a built-in admin dashboard for managing content dynamically.

### Login Credentials
- **Username**: admin
- **Password**: admin123

### Admin Features
1. **Fee Structure Management**
   - Edit existing fee rows
   - Add new fee rows
   - Delete fee rows
   - Changes reflect immediately on the website

2. **Announcements Management**
   - Edit announcement text
   - Add new announcements
   - Delete announcements
   - Auto-slider updates automatically

3. **Hero Section Management**
   - Edit hero title
   - Edit hero subtitle
   - Edit hero description
   - Change background image via URL
   - **Upload image from device** (converts to base64, max 5MB)
   - Preview uploaded images before saving
   - Remove uploaded images

4. **Gallery Management**
   - Upload images from device (converts to base64, max 5MB per image)
   - View all gallery images in grid layout
   - Delete images from gallery
   - Changes reflect immediately on website
   - Lightbox functionality preserved

5. **Notices Management**
   - Edit notice details (day, month, title, description)
   - Mark notices as important
   - Add new notices
   - Delete notices

### How to Access Admin
1. Click the "Admin" button in the navigation bar
2. Enter credentials (admin / admin123)
3. Access the dashboard with tabs for each section
4. Make changes and click "Save Changes"
5. Changes are saved to localStorage and persist across browser sessions

### Responsive Design
- Admin dashboard is fully responsive (mobile, tablet, desktop)
- Tab buttons adapt to screen size
- Form fields stack vertically on mobile
- Image previews scale appropriately
- Touch-friendly buttons on mobile devices

### Data Persistence
- All admin changes are saved to browser localStorage
- Uploaded images are converted to base64 and stored in localStorage (max 5MB per image)
- Data persists even after closing the browser
- To reset data, clear localStorage in browser dev tools

## Deployment

### Vercel Deployment

This project is configured for easy deployment on Vercel:

1. **Push to GitHub** - Push your code to a GitHub repository
2. **Connect to Vercel** - Go to [vercel.com](https://vercel.com) and import your repository
3. **Configure Settings**:
   - **Build Command**: `npm run build` (or leave empty for static site)
   - **Output Directory**: `.` (root directory)
   - **Install Command**: `npm install` (optional for static sites)

4. **Deploy** - Click "Deploy" and Vercel will build and deploy your site

### Environment Variables (Optional)

If you need to add environment variables:
- Go to your project settings in Vercel
- Add variables under "Environment Variables"
- Example: `API_KEY`, `DATABASE_URL`, etc.

### Manual Deployment

For manual deployment:
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

## License

This project is free to use for educational purposes.

## Credits

- Designed and developed as a demonstration of modern web development practices
- Images courtesy of Unsplash
- Icons from Font Awesome
