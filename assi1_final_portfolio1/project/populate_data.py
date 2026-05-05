#!/usr/bin/env python
"""
Script to populate the database with Tanvi Girase's portfolio data
Run this after creating migrations and migrating the database
Usage: python populate_data.py
"""

import os
import django

# Setup Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'portfolio_project.settings')
django.setup()

from portfolio.models import (
    Profile, Education, Experience, Skill, 
    Project, Certification, Publication, Interest
)

def clear_data():
    """Clear existing data"""
    print("🗑️  Clearing existing data...")
    Profile.objects.all().delete()
    Education.objects.all().delete()
    Experience.objects.all().delete()
    Skill.objects.all().delete()
    Project.objects.all().delete()
    Certification.objects.all().delete()
    Publication.objects.all().delete()
    Interest.objects.all().delete()
    print("✅ Data cleared!")

def populate_profile():
    """Create profile"""
    print("\n👤 Creating Profile...")
    Profile.objects.create(
        name="Tanvi Girase",
        title="Computer Engineering undergrad | MERN Stack",
        tagline="Passionate about building real-world solutions using modern web tech",
        summary="Computer Engineering student at VIT Pune with strong skills in Java, MERN stack, and database systems. Experienced in building full-stack web applications and solving DSA problems using clean coding practices. Passionate about contributing to real-world software projects and growing in a collaborative, fast-paced environment.",
        location="Pune",
        phone="+91-8799858735",
        email="tanvigirase93@gmail.com",
        linkedin_url="https://linkedin.com/in/tanvi-girase",
        github_url="https://github.com/tanvigirase",
    )
    print("✅ Profile created!")

def populate_education():
    """Create education records"""
    print("\n🎓 Creating Education records...")
    
    education_data = [
        {
            "degree": "B.Tech",
            "degree_type": "BTECH",
            "field_of_study": "Computer Engineering",
            "institution": "B.R.A.C.T. Vishwakarma Institute of Technology, Pune",
            "start_date": "Aug 2024",
            "end_date": "Expected 2027",
            "grade": "8.81 CGPA",
            "order": 1,
        },
        {
            "degree": "Diploma",
            "degree_type": "DIPLOMA",
            "field_of_study": "Computer Technology",
            "institution": "Government Polytechnic, Nashik",
            "start_date": "Jul 2021",
            "end_date": "Jul 2024",
            "grade": "91.76%",
            "order": 2,
        },
        {
            "degree": "10th",
            "degree_type": "SSC",
            "field_of_study": "Secondary School Certificate",
            "institution": "Eklavya Vidyalaya Nandurbar",
            "start_date": "Jul 2020",
            "end_date": "Mar 2021",
            "grade": "99.20%",
            "order": 3,
        },
    ]
    
    for edu in education_data:
        Education.objects.create(**edu)
    
    print(f"✅ Created {len(education_data)} education records!")

def populate_experience():
    """Create experience records"""
    print("\n💼 Creating Experience records...")
    
    Experience.objects.create(
        role="Game Development Coordinator",
        organization="SIG Reality Spectra Club",
        location="VIT Pune",
        start_date="April 2024",
        end_date="",
        description="Leading game development initiatives and coordinating team projects for the Reality Spectra Club at VIT Pune.",
        order=1,
    )
    
    print("✅ Experience created!")

def populate_skills():
    """Create skill records"""
    print("\n🛠️  Creating Skills...")
    
    skills_data = [
        # Languages
        ("LANGUAGES", "Java", 1),
        ("LANGUAGES", "JavaScript", 2),
        ("LANGUAGES", "C", 3),
        ("LANGUAGES", "C++", 4),
        
        # Web Development
        ("WEB", "React.js", 1),
        ("WEB", "Node.js", 2),
        ("WEB", "Express.js", 3),
        ("WEB", "REST APIs", 4),
        ("WEB", "Bootstrap", 5),
        ("WEB", "Tailwind CSS", 6),
        
        # Database
        ("DATABASE", "MongoDB", 1),
        ("DATABASE", "MySQL", 2),
        ("DATABASE", "Mongoose", 3),
        ("DATABASE", "SQL", 4),
        
        # Tools
        ("TOOLS", "Git", 1),
        ("TOOLS", "GitHub", 2),
        ("TOOLS", "Postman", 3),
        ("TOOLS", "Netlify", 4),
        ("TOOLS", "Render", 5),
        ("TOOLS", "Railway", 6),
        
        # Core CS
        ("CORE", "Data Structures & Algorithms (DSA)", 1),
        ("CORE", "Object-Oriented Programming (OOP)", 2),
        ("CORE", "Operating Systems", 3),
        ("CORE", "Computer Networks", 4),
        ("CORE", "Database Management Systems (DBMS)", 5),
    ]
    
    for category, name, order in skills_data:
        Skill.objects.create(category=category, name=name, order=order)
    
    print(f"✅ Created {len(skills_data)} skills!")

def populate_projects():
    """Create project records"""
    print("\n📂 Creating Projects...")
    
    projects_data = [
        {
            "title": "Full-Stack E-Commerce Web App – QuickShop",
            "description": "Built a fully functional eCommerce web application using the MERN stack, supporting product browsing, user authentication, and cart checkout. Designed and implemented RESTful APIs with Express.js and MongoDB. Integrated JWT-based authentication and role-based access control. Developed a responsive React frontend using Tailwind CSS and Redux Toolkit. Enhanced with wishlist, product search, and UI improvements.",
            "technologies": "React.js, Node.js, MongoDB, JWT, Tailwind CSS, Postman",
            "start_date": "Feb 2025",
            "end_date": "Feb 2025",
            "github_url": "",
            "live_url": "",
            "order": 1,
        },
        {
            "title": "Underwater Garbage Detection using Deep Learning",
            "description": "Developed an end-to-end object detection system to identify and classify underwater garbage using the YOLOv8 algorithm. Applied image preprocessing techniques with OpenCV to improve visibility in underwater environments. Trained YOLOv8 on a custom-labeled dataset to detect plastics, metals, and debris with high accuracy. Built a complete data pipeline for annotation, training, inference, and real-time video feed detection. Published and presented at ICACTT 2024.",
            "technologies": "Python, OpenCV, Deep Learning, Image Processing, YOLOv8",
            "start_date": "Nov 2024",
            "end_date": "Nov 2024",
            "github_url": "",
            "live_url": "",
            "order": 2,
        },
        {
            "title": "Resume & Template Builder Web App",
            "description": "Developed a responsive web application that allows users to create resumes, CVs, and business cards with custom layouts and templates. Implemented dynamic template rendering using React state and reusable components. Integrated local storage to save user data and support offline resume building. Designed a mobile-friendly, user-focused UI with real-time editing features.",
            "technologies": "React.js, JavaScript, HTML, CSS, LocalStorage",
            "start_date": "Dec 2023",
            "end_date": "Dec 2023",
            "github_url": "",
            "live_url": "",
            "order": 3,
        },
    ]
    
    for project in projects_data:
        Project.objects.create(**project)
    
    print(f"✅ Created {len(projects_data)} projects!")

def populate_certifications():
    """Create certification records"""
    print("\n🏆 Creating Certifications...")
    
    Certification.objects.create(
        title="Delta Web Development",
        issuing_organization="Apna College",
        date_obtained="2024",
        credential_url="",
        order=1,
    )
    
    print("✅ Certifications created!")

def populate_publications():
    """Create publication records"""
    print("\n📄 Creating Publications...")
    
    Publication.objects.create(
        title="Underwater Garbage Detection using Deep Learning",
        conference_or_journal="International Conference on Advances in Computing, Control & Telecommunication Technologies (ICACTT 2024)",
        date_published="Nov 2024",
        description="Published research on developing an object detection system for identifying underwater garbage using YOLOv8 algorithm.",
        url="",
        order=1,
    )
    
    print("✅ Publications created!")

def populate_interests():
    """Create interest records"""
    print("\n❤️  Creating Interests...")
    
    interests_data = [
        ("Building real-world web applications", 1),
        ("Solving DSA problems", 2),
        ("Travelling", 3),
    ]
    
    for title, order in interests_data:
        Interest.objects.create(title=title, order=order)
    
    print(f"✅ Created {len(interests_data)} interests!")

def main():
    """Main function to populate all data"""
    print("=" * 60)
    print("🚀 POPULATING PORTFOLIO DATABASE")
    print("=" * 60)
    
    # Clear existing data
    clear_data()
    
    # Populate all sections
    populate_profile()
    populate_education()
    populate_experience()
    populate_skills()
    populate_projects()
    populate_certifications()
    populate_publications()
    populate_interests()
    
    print("\n" + "=" * 60)
    print("✨ DATABASE POPULATED SUCCESSFULLY!")
    print("=" * 60)
    print("\n📌 Next steps:")
    print("1. Run: python manage.py runserver")
    print("2. Visit: http://127.0.0.1:8000/")
    print("3. Admin: http://127.0.0.1:8000/admin")
    print("\n")

if __name__ == "__main__":
    main()