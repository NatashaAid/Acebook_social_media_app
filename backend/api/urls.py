from django.urls import path
from .views.posts import posts, single_post, get_all_comments
from .views.users import create_user, signup_user
from .views.posts import posts, like_unlike_post
from .views.users import create_user
from .views.authentication import create_token, protected_endpoint


urlpatterns = [
    path('posts', posts),
    path('users', create_user),
    path('signup', signup_user),
    path('login', create_token),
    path('protected', protected_endpoint),
    path('posts/<int:post_id>', single_post),
    path('posts/<int:post_id>/comments', get_all_comments),
    path('posts/<int:post_id>/comments', get_all_comments),
    path('posts/<int:post_id>/like', like_unlike_post)
    ]
 