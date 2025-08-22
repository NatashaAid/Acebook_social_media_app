import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.forms.models import model_to_dict
from ..lib.token import token_required, generate_token
from ..models import User


@csrf_exempt
@token_required
def get_user_friends(request, user_id):
    '''GET request to retrieve the friends of a user'''
    if request.method != 'GET':
        return JsonResponse({'error': 'Method not allowed'}, status=405)

    try:
        user = User.objects.get(id=user_id)
        friends = user.friends.all()
        friends_list = [model_to_dict(friend, fields=['id', 'first_name', 'last_name', 'email']) for friend in friends]
        user_id = request.user_id  # Hardcoded fallback for now
        token = generate_token(user_id)
        print(friends_list,"friends_list LINE 22")
        return JsonResponse({'friends': friends_list, 'token': token}, status=200)
    except User.DoesNotExist:
        return JsonResponse({'error': 'User not found'}, status=404)
    
@csrf_exempt
@token_required
def remove_friend(request, user_id, friend_id):
    """remove friend by id"""
    if request.method != 'DELETE':
        return JsonResponse({'error': 'Method not allowed'}, status=405)

    if request.user_id!= user_id:
        return JsonResponse({'error': 'You are unauthorised to remove this friend'}, status=403)
    try:
        user= User.objects.get(id=user_id)

    except User.DoesNotExist:
        return JsonResponse({'error':'User not found'}, status =404)
    try:
        friend= User.objects.get(id=friend_id)
    except User.DoesNotExist:
        return JsonResponse({'error':'Friend not found'}, status =404)

    if not user.friends.filter(id=friend_id).exists():
            return JsonResponse({'error':'Friendship not found'}, status= 404)

    user.friends.remove(friend)

    return JsonResponse({'message': 'Friend removed successfully','deleted_friend':friend_id}, status= 200)