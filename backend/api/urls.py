from django.urls import path
from .views.posts import posts, single_post

from .views.users import create_user, signup_user, get_users, update_user_profile
from .views.posts import posts, like_unlike_post
from .views.posts import posts, single_post, like_unlike_post
from .views.users import create_user, signup_user, get_users

from .views.users import signup_user, get_users, update_user_profile_pic
from .views.posts import posts, like_unlike_post


from .views.authentication import create_token, protected_endpoint
from .views.comments import comments, delete_comment_by_id
from .views.friend_request import friend_request, update_friend_request , get_sent_friend_requests
from .views.friends import get_user_friends, remove_friend




urlpatterns = [
    path('posts', posts),
    path('users', get_users),
    path('signup', signup_user),
    path('login', create_token),
    path('protected', protected_endpoint),
    path('posts/<int:post_id>', single_post),
    path('posts/<int:post_id>/comments', comments),
    path('posts/<int:post_id>/comments/<int:comment_id>', delete_comment_by_id),
    path('posts/<int:post_id>/like', like_unlike_post),
    path('users/<int:user_id>/friend-requests', friend_request),
    path('users/<int:user_id>/friend-requests/<int:request_id>', update_friend_request),
    path('users/<int:user_id>/friends', get_user_friends),
    path('users/<int:user_id>/sent-friend-requests', get_sent_friend_requests),
    path('users/<int:user_id>/edit-profile', update_user_profile),


    path('users/<int:user_id>/profile-pic', update_user_profile_pic),


    path('users/<int:user_id>/friends/<int:friend_id>', remove_friend),

    
    ]
