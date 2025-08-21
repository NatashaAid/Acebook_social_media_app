import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.forms.models import model_to_dict
from ..lib.token import token_required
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
        return JsonResponse({'friends': friends_list}, status=200)
    except User.DoesNotExist:
        return JsonResponse({'error': 'User not found'}, status=404)