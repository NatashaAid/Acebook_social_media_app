"""
This module contains the views for the users.
"""

import json

from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.forms.models import model_to_dict
from ..lib.token import generate_token, token_required


from ..models.user import User

@csrf_exempt
def create_user(request):
    """
    This view creates a new user in the database.
    """
    if request.method != 'POST':
        return JsonResponse({'error': 'Method not allowed'}, status=405)
    
    data = json.loads(request.body)
    try:
        user = User.objects.create(
            email=data['email'],
            password=data['password']
        )
        return JsonResponse({'user': model_to_dict(user)}, status=200)
    except KeyError as e:
        return JsonResponse({'error': "Email and password are required"}, status=400)
    

@csrf_exempt
def signup_user(request):
    """
    Signup endpoint
    """
    if request.method != 'POST':
        return JsonResponse({'error': 'Method not allowed'}, status=405)
    
    data = json.loads(request.body)
    try:
        if not data.get('first_name') or not data.get('last_name') or not data.get('email') or not data.get('password'):
            return JsonResponse({'error': 'All fields are required'}, status=400)

        if User.objects.filter(email=data['email']).exists():
            return JsonResponse({'error': 'An user with this email already exists. Please try logging in'}, status=400)
    
        user = User.objects.create(
            first_name=data['first_name'],
            last_name=data['last_name'],
            email=data['email'],
            password=data['password']
        )
        return JsonResponse({'user': model_to_dict(user, fields=['first_name', 'last_name', 'email'])}, status=201)
    except KeyError:
        return JsonResponse({'error': "All fields are required"}, status=400)

@token_required
@csrf_exempt
def get_users(request):
    """
    Gets all users
    """

    if request.method == 'GET':
        try:

            
            users = User.objects.all()

            user_list = []
            for user in users:

                user_dict = {
                    'id': user.id,
                    'first_name': user.first_name,
                    'last_name': user.last_name,
                    'profile_pic': user.profile_pic.url if user.profile_pic else None,
                }
                
                user_list.append(user_dict)

            user_id = request.user_id
            token = generate_token(user_id)
            print("hello 87", user_list)
            return JsonResponse({'users': user_list, 'token': token})

        except Exception as e:
            return JsonResponse({'error': 'Failed to retrieve users'}, status=500)
    
    else:
        return JsonResponse({'error': 'Method not allowed'}, status=405)
        