# Next.js Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. This project showcases professional web development skills, projects, and contact information.

## 🚀 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive Layout**: Fully responsive across all device sizes
- **Page-based Routing**: Multiple pages using Next.js file-based routing
- **Server-side Rendering**: Optimized performance with SSR
- **Image Optimization**: Next.js Image component for optimized loading
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first CSS framework for styling
- **SEO Optimized**: Meta tags and structured data for search engines
- **Contact Form**: Interactive contact form with validation
- **Dark Mode Ready**: Prepared for dark mode implementation

## 📁 Project Structure

```
NextJSPortfolio/
├── app/
│   ├── about/
│   │   └── page.tsx          # About page
│   ├── contact/
│   │   └── page.tsx          # Contact page
│   ├── projects/
│   │   └── page.tsx          # Projects page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/
│   ├── About.tsx             # About section component
│   ├── Contact.tsx           # Contact form component
│   ├── Footer.tsx            # Footer component
│   ├── Hero.tsx              # Hero section component
│   ├── Navbar.tsx            # Navigation component
│   ├── Projects.tsx          # Projects showcase component
│   └── Skills.tsx            # Skills section component
├── public/                   # Static assets
├── next.config.js           # Next.js configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## 🛠️ Technologies Used

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Heroicons (SVG)
- **Images**: Next.js Image component
- **Deployment**: Vercel (recommended)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd NextJSPortfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📱 Pages Overview

### Home Page (`/`)
- Hero section with introduction
- About section with personal information
- Skills showcase
- Featured projects
- Contact information

### About Page (`/about`)
- Detailed personal information
- Education and experience
- Skills with proficiency levels
- Professional achievements

### Projects Page (`/projects`)
- Featured projects showcase
- Project details and technologies
- Live demo and GitHub links
- Project categories and filtering

### Contact Page (`/contact`)
- Contact form with validation
- Contact information
- Social media links
- Location and availability

## 🎨 Customization

### Personal Information
Update the following files with your information:
- `components/Hero.tsx` - Name, title, and description
- `components/About.tsx` - Personal story and stats
- `components/Contact.tsx` - Contact details
- `app/layout.tsx` - SEO meta tags

### Projects
Add your projects in `components/Projects.tsx`:
```typescript
const projects = [
  {
    id: 1,
    title: 'Your Project Title',
    description: 'Project description...',
    image: 'project-image-url',
    technologies: ['React', 'Next.js', 'TypeScript'],
    liveUrl: 'https://your-project.com',
    githubUrl: 'https://github.com/yourusername/project',
    featured: true
  }
]
```

### Skills
Update skills in `components/Skills.tsx`:
```typescript
const skillCategories = [
  {
    title: 'Frontend Development',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Next.js', level: 90 }
    ]
  }
]
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
- **Netlify**: Use `npm run build` and deploy the `out` folder
- **AWS**: Use AWS Amplify or S3 + CloudFront
- **DigitalOcean**: Use App Platform

## 📈 Performance Features

- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic code splitting
- **Lazy Loading**: Images and components
- **SEO**: Meta tags and structured data
- **PWA Ready**: Service worker ready

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Support

If you have any questions or need help, feel free to reach out:
- Email: john@example.com
- GitHub: [@johndoe](https://github.com/johndoe)
- LinkedIn: [John Doe](https://linkedin.com/in/johndoe)

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
