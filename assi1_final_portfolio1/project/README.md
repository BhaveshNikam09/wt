# Portfolio Project Documentation
# Django Portfolio Website

A professional portfolio website built with Django backend and Bootstrap frontend, featuring a beautiful video background and tabular layout.

## 🌟 Features

- **Video Background**: Muted, looping video background with semi-transparent overlay
- **Tabular Layout**: Clean, professional grid-based design
- **Django Admin Panel**: Edit all content from the admin dashboard
- **Responsive Design**: Mobile-friendly and ATS/HR optimized
- **Database-Driven**: All data stored in SQLite database
- **Bootstrap 5**: Modern, professional styling
- **Dynamic Content**: Portfolio updates automatically when database changes

## 📋 Sections

1. **Profile** - Name, title, summary, contact info, profile image
2. **Skills** - Organized by category (Languages, Web Dev, Database, etc.)
3. **Projects** - With descriptions, technologies, and links
4. **Experience** - Work history and positions
5. **Education** - Academic background
6. **Certifications** - Professional certifications
7. **Publications** - Research papers and publications
8. **Interests** - Personal interests

## 🚀 Setup Instructions

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)

### Installation

1. **Navigate to project directory**
   ```bash
   cd django_portfolio
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run migrations**
   ```bash
   python manage.py migrate
   ```

4. **Create superuser (admin account)**
   ```bash
   python manage.py createsuperuser
   ```
   Follow the prompts to create your admin username and password.

5. **Run the development server**
   ```bash
   python manage.py runserver
   ```

6. **Access the website**
   - Portfolio: http://127.0.0.1:8000/
   - Admin Panel: http://127.0.0.1:8000/admin

## 📁 Project Structure

```
django_portfolio/
├── portfolio_project/          # Main project settings
│   ├── settings.py            # Django settings
│   ├── urls.py                # Main URL configuration
│   ├── wsgi.py                # WSGI configuration
│   └── asgi.py                # ASGI configuration
├── portfolio/                  # Portfolio app
│   ├── models.py              # Database models
│   ├── views.py               # Views
│   ├── urls.py                # App URLs
│   ├── admin.py               # Admin configuration
│   ├── templates/             # HTML templates
│   │   └── portfolio/
│   │       ├── base.html      # Base template
│   │       └── home.html      # Homepage
│   └── static/                # Static files
│       └── portfolio/
│           ├── css/           # Stylesheets
│           ├── js/            # JavaScript
│           ├── images/        # Images
│           └── videos/        # Background video
├── media/                      # User uploads
├── manage.py                   # Django management script
└── requirements.txt            # Python dependencies
```

## 🎥 Adding Video Background

1. Get a background video (MP4 format recommended)
2. Place it in: `portfolio/static/portfolio/videos/`
3. Rename it to: `background.mp4`

**Video Recommendations:**
- Resolution: 1920x1080 or higher
- Duration: 10-30 seconds (will loop)
- File size: Under 10MB for better performance
- Content: Abstract patterns, coding themes, or professional backgrounds

**Free Video Sources:**
- Pexels Videos
- Pixabay
- Coverr
- Videvo

## 🎨 Customization

### Adding Your Data

1. **Go to Admin Panel**: http://127.0.0.1:8000/admin
2. **Login** with your superuser credentials
3. **Add/Edit Data** in each section:
   - Profile
   - Education
   - Experience
   - Skills
   - Projects
   - Certifications
   - Publications
   - Interests

### Color Scheme

Edit `portfolio/static/portfolio/css/style.css` to change colors:

```css
/* Primary colors in card headers */
.bg-primary { background-color: #your-color !important; }
```

## 📝 Usage

### Adding a New Project

1. Go to Admin Panel → Projects → Add Project
2. Fill in:
   - Title
   - Description
   - Technologies (comma-separated)
   - GitHub URL (optional)
   - Live URL (optional)
   - Order (for display sequence)
3. Save

### Adding Skills

1. Go to Admin Panel → Skills → Add Skill
2. Select Category
3. Enter Skill Name
4. Set Order
5. Save

### Uploading Profile Image

1. Go to Admin Panel → Profile
2. Click on your profile
3. Upload image in "Profile Image" field
4. Save

## 🔧 Tech Stack

- **Backend**: Django 4.2.7
- **Frontend**: HTML5, CSS3, Bootstrap 5
- **Database**: SQLite
- **Icons**: Bootstrap Icons
- **Image Processing**: Pillow

## 📱 Responsive Design

The portfolio is fully responsive and works on:
- Desktop (1920px and above)
- Laptop (1366px - 1920px)
- Tablet (768px - 1366px)
- Mobile (320px - 768px)

## 🎯 Features to Add (Optional)

- [ ] Dark mode toggle
- [ ] Contact form
- [ ] Blog section
- [ ] Testimonials
- [ ] Download Resume button
- [ ] Social media integration
- [ ] Analytics integration

## 🐛 Troubleshooting

### Video not playing?
- Ensure video is named `background.mp4`
- Check video format (MP4 works best)
- Clear browser cache

### Static files not loading?
```bash
python manage.py collectstatic
```

### Database errors?
```bash
python manage.py migrate --run-syncdb
```

## 📄 License

This project is open source and available for personal and commercial use.

## 👤 Author

**Tanvi Girase**
- Email: tanvigirase93@gmail.com
- LinkedIn: [Your LinkedIn]
- GitHub: [Your GitHub]

## 🙏 Acknowledgments

- Bootstrap for the UI framework
- Django for the amazing web framework
- Bootstrap Icons for the icon set

---

**Built with ❤️ using Django + Bootstrap**  