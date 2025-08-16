from django.contrib import admin
from .models.comment import Comment
from .models.post import Post
from .models.user import User

# Register your models here.
admin.site.register(User)
admin.site.register(Post)
admin.site.register(Comment)