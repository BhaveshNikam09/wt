from django.contrib import admin
from .models import (
    Profile, Education, Experience, Skill, Project,
    Certification, Publication, Interest, SiteSettings
)

@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    pass

@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    pass

@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    pass

@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    pass

@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    pass

@admin.register(Certification)
class CertificationAdmin(admin.ModelAdmin):
    pass

@admin.register(Publication)
class PublicationAdmin(admin.ModelAdmin):
    pass

@admin.register(Interest)
class InterestAdmin(admin.ModelAdmin):
    pass

@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    pass
