"""
This module contains the Post model for the database.
"""
from django.db import models

# class Post(models.Model):
#     """
#     This model represents a post in the database.
#     """
#     title = models.CharField(max_length=100, null=False, blank=False)
#     message = models.TextField()
#     published_date = models.DateTimeField(auto_now_add=True)

#     def __str__(self):
#         return self.title

from cloudinary.models import CloudinaryField




class Post(models.Model):
    user = models.ForeignKey('api.User', on_delete=models.CASCADE, related_name='posts')
    text = models.TextField() 
    image_url = CloudinaryField('image', blank=True, null=True)  # Changed from img_url
    published_date = models.DateTimeField(auto_now_add=True)
    likes = models.ManyToManyField('api.User', related_name='liked_posts', blank=True)

    def __str__(self):
        return f"Post {self.id} by {self.user.first_name}"