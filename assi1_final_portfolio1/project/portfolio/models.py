# Database models
from django.db import models
from django.core.validators import URLValidator, RegexValidator

class Profile(models.Model):
    """Main profile information"""
    name = models.CharField(max_length=100, default="Tanvi Girase")
    title = models.CharField(max_length=200, default="Computer Engineering undergrad | MERN Stack")
    tagline = models.TextField(default="Passionate about building real-world solutions using modern web tech")
    summary = models.TextField()
    location = models.CharField(max_length=100, default="Pune")
    phone = models.CharField(max_length=20, default="+91-8799858735")
    email = models.EmailField(default="tanvigirase93@gmail.com")
    linkedin_url = models.URLField(blank=True)
    github_url = models.URLField(blank=True)
    profile_image = models.ImageField(upload_to='profile/', blank=True, null=True)
    
    class Meta:
        verbose_name = "Profile"
        verbose_name_plural = "Profile"
    
    def __str__(self):
        return self.name


class Education(models.Model):
    """Education history"""
    DEGREE_CHOICES = [
        ('BTECH', 'B.Tech'),
        ('DIPLOMA', 'Diploma'),
        ('SSC', 'Secondary School Certificate'),
        ('HSC', 'Higher Secondary Certificate'),
        ('OTHER', 'Other'),
    ]
    
    degree = models.CharField(max_length=200)
    degree_type = models.CharField(max_length=20, choices=DEGREE_CHOICES, default='BTECH')
    field_of_study = models.CharField(max_length=200)
    institution = models.CharField(max_length=300)
    start_date = models.CharField(max_length=50)
    end_date = models.CharField(max_length=50)
    grade = models.CharField(max_length=50, blank=True)
    order = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['order']
        verbose_name = "Education"
        verbose_name_plural = "Education"
    
    def __str__(self):
        return f"{self.degree} - {self.institution}"


class Experience(models.Model):
    """Work experience and positions"""
    role = models.CharField(max_length=200)
    organization = models.CharField(max_length=200)
    location = models.CharField(max_length=100, blank=True)
    start_date = models.CharField(max_length=50)
    end_date = models.CharField(max_length=50, blank=True, help_text="Leave blank if current")
    description = models.TextField(blank=True)
    order = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['order']
        verbose_name = "Experience"
        verbose_name_plural = "Experience"
    
    def __str__(self):
        return f"{self.role} at {self.organization}"


class Skill(models.Model):
    """Skills organized by category"""
    CATEGORY_CHOICES = [
        ('LANGUAGES', 'Programming Languages'),
        ('WEB', 'Web Development'),
        ('DATABASE', 'Database Technologies'),
        ('TOOLS', 'Tools & Platforms'),
        ('CORE', 'Core CS Concepts'),
        ('OTHER', 'Other'),
    ]
    
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    name = models.CharField(max_length=100)
    order = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['category', 'order']
        verbose_name = "Skill"
        verbose_name_plural = "Skills"
    
    def __str__(self):
        return f"{self.name} ({self.get_category_display()})"


class Project(models.Model):
    """Portfolio projects"""
    title = models.CharField(max_length=200)
    description = models.TextField()
    technologies = models.CharField(max_length=500, help_text="Comma-separated list")
    start_date = models.CharField(max_length=50, blank=True)
    end_date = models.CharField(max_length=50, blank=True)
    github_url = models.URLField(blank=True)
    live_url = models.URLField(blank=True)
    order = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['order']
        verbose_name = "Project"
        verbose_name_plural = "Projects"
    
    def __str__(self):
        return self.title
    
    def get_technologies_list(self):
        """Return technologies as a list"""
        return [tech.strip() for tech in self.technologies.split(',') if tech.strip()]


class Certification(models.Model):
    """Certifications and courses"""
    title = models.CharField(max_length=200)
    issuing_organization = models.CharField(max_length=200)
    date_obtained = models.CharField(max_length=50, blank=True)
    credential_url = models.URLField(blank=True)
    order = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['order']
        verbose_name = "Certification"
        verbose_name_plural = "Certifications"
    
    def __str__(self):
        return self.title


class Publication(models.Model):
    """Research publications and papers"""
    title = models.CharField(max_length=300)
    conference_or_journal = models.CharField(max_length=300)
    date_published = models.CharField(max_length=50)
    description = models.TextField(blank=True)
    url = models.URLField(blank=True)
    order = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['order']
        verbose_name = "Publication"
        verbose_name_plural = "Publications"
    
    def __str__(self):
        return self.title


class Interest(models.Model):
    """Personal interests"""
    title = models.CharField(max_length=200)
    order = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['order']
        verbose_name = "Interest"
        verbose_name_plural = "Interests"
    
    def __str__(self):
        return self.title
    # ==============================
# Site / Portfolio Configuration
# ==============================

class SiteSettings(models.Model):
    """
    Stores site-wide mutable settings
    (like background video, theme configs, etc.)
    """

    hero_background_video = models.FileField(
        upload_to='videos/',
        blank=True,
        null=True,
        help_text="Background video for hero section"
    )

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Site Settings"
        verbose_name_plural = "Site Settings"

    def __str__(self):
        return "Site Settings"
