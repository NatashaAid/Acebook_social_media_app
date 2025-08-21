from django.contrib import admin
from .models.comment import Comment
from .models.post import Post
from .models.user import User
from .models.friend_request import FriendRequest

# Register your models here.
admin.site.register(User)
admin.site.register(Post)
admin.site.register(Comment)
admin.site.register(FriendRequest)