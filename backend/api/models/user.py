"""
This module contains the User model for the database.
"""

# from django.db import models

# class User(models.Model):
#     """
#     This model represents a user in the database.
#     """
#     email = models.EmailField(max_length=50, unique=True, null=False, blank=False)
#     password = models.CharField(max_length=50, null=False, blank=False)

#     def __str__(self):
#         return self.email



from django.db import models
from cloudinary.models import CloudinaryField


class User(models.Model):
    first_name = models.CharField(max_length=50) 
    last_name = models.CharField(max_length=50)    
    email = models.EmailField(max_length=50, unique=True)
    password = models.CharField(max_length=100) 
    profile_pic = CloudinaryField('image', blank=True, null=True) 
    bio = models.TextField(blank=True, null=True)

    friends = models.ManyToManyField('self', symmetrical=True, blank=True)

    def __str__(self):
        return f"Name: {self.first_name} {self.last_name}, Email: {self.email}"


