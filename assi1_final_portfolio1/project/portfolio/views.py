from django.shortcuts import render
from .models import (
    Profile, Education, Experience, Skill, 
    Project, Certification, Publication, Interest
)


def home(request):
    """
    Render the portfolio homepage with all data from database
    """
    # Get profile data (should only be one record)
    profile = Profile.objects.first()
    
    # Get all other data ordered by their order field
    education = Education.objects.all()
    experience = Experience.objects.all()
    projects = Project.objects.all()
    certifications = Certification.objects.all()
    publications = Publication.objects.all()
    interests = Interest.objects.all()
    
    # Get skills grouped by category
    skills_by_category = {}
    for skill in Skill.objects.all():
        category = skill.get_category_display()
        if category not in skills_by_category:
            skills_by_category[category] = []
        skills_by_category[category].append(skill.name)
    
    context = {
        'profile': profile,
        'education': education,
        'experience': experience,
        'projects': projects,
        'skills_by_category': skills_by_category,
        'certifications': certifications,
        'publications': publications,
        'interests': interests,
    }
    
    return render(request, 'portfolio/home.html', context)