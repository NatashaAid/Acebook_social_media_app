"""
This module contains the views for the users.
"""

import json

from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.forms.models import model_to_dict
from ..lib.token import generate_token, token_required
import cloudinary.uploader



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



@token_required
@csrf_exempt
def update_user_profile(request, user_id):
    if request.method != 'PATCH':
        return JsonResponse({'error': 'Method not allowed'}, status=405)
    if request.user_id != user_id:
        return JsonResponse({'error': 'Unauthorized user'}, status=403)
    try: 
        user = User.objects.get(id=user_id)
        bio = None
        profile_pic = request.FILES.get('profile_pic', None) # Handles profile picture update through multipart form data
        print("I AM SO TIRED")
        # Handles bio update (from JSON or multipart form)
        if request.body:
            try:
                data = json.loads(request.body)
                bio = data.get('bio')
            except Exception:
                bio = request.POST.get('bio')

        if bio is not None:
            if len(bio) == 0 or len(bio) > 200:
                return JsonResponse({'error': 'Bio must be between 1 and 200 characters'}, status=400)
            user.bio = bio

        # Handle profile picture upload via CloudinaryField
        if profile_pic is not None:
            if not profile_pic.name.endswith(('.png', '.jpg', '.jpeg')):
                return JsonResponse({'error': 'Profile picture must be a PNG, JPG, or JPEG file'}, status=400)
            user.profile_pic = profile_pic  # CloudinaryField handles image upload

        user.save()
        user_dict = model_to_dict(user, exclude=["friends"])
        user_dict["profile_pic"] = user.profile_pic.url if user.profile_pic else None 
        return JsonResponse({'user': user_dict}, status=200)
    except User.DoesNotExist:
        return JsonResponse({'error': 'User not found'}, status=404)
    except Exception as e:
        return JsonResponse({'error': 'Failed to update user'}, status=500)


@token_required
@csrf_exempt
def update_user_profile_pic(request, user_id):
    """
    This updates the user's profile pic in the database.
    """

    if request.method in ['PATCH', 'POST']:

        # data = json.loads(request.body)
        try:
            if request.user_id != int(user_id):
                return JsonResponse({'error': 'You can only update your own profile'}, status=403)
            
            user = User.objects.get(id=request.user_id)

            if 'profile_pic' not in request.FILES:
                return JsonResponse({'error': 'No image file provided'}, status=400)
            
            profile_pic_file = request.FILES['profile_pic']

            upload_result = cloudinary.uploader.upload(profile_pic_file)
            image_url = upload_result['secure_url']

            user.profile_pic = image_url
            user.save()

            # print("FILES:", request.FILES)
            # print("POST:", request.POST)

            user_data = model_to_dict(user, exclude=["friends"])
            user_data['profile_pic'] = user.profile_pic
            return JsonResponse({'user': user_data}, status=200)


                
        except User.DoesNotExist:
            return JsonResponse({'error': 'User not found.'}, status=404)
    else:
        return JsonResponse({'error': 'Method not allowed'}, status=405)    

