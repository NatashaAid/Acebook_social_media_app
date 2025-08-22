
import json

from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.forms.models import model_to_dict
from ..models.user import User
from ..lib.token import generate_token, token_required
from ..models.post import Post
from ..models.comment import Comment

@token_required
@csrf_exempt
def posts(request):
    """Handle both GET (get all posts) and POST (create post) requests"""
    
    if request.method == 'GET':

        user_id = request.GET.get("user_id")
        user = None

        if user_id == "me":
            try:
                user = User.objects.get(id=request.user_id)
                posts = Post.objects.filter(user_id=user.id).order_by("-published_date")
            except User.DoesNotExist:
                return JsonResponse({'error': 'User not found.'}, status=404)
        else:
            posts = Post.objects.all().order_by('-published_date')
        

 

        post_list = []
        for post in posts:

            post_dict = model_to_dict(post, exclude=["likes"])

            post_dict['user'] = {
            'id': post.user.id,
            'first_name': post.user.first_name,
            'last_name': post.user.last_name,
            'email': post.user.email,
            'profile_pic': post.user.profile_pic.url if post.user.profile_pic else None
            
        }
            post_dict['published_date'] = post.published_date
            post_dict['likes_count'] = post.likes.count()
            post_dict['image_url'] = post.image_url.url if post.image_url else None
            post_dict['liked_by_user_ids'] = list(post.likes.values_list('id', flat=True))
            post_list.append(post_dict)
        
  
     

        user_id = request.user_id  # Hardcoded fallback for now
        token = generate_token(user_id)


        return JsonResponse({'posts': post_list, 'token': token})
    
    elif request.method == 'POST':
        import cloudinary.uploader
        try:

            try:
                user = User.objects.get(id=request.user_id)
               
            
            except User.DoesNotExist:
                return JsonResponse({'error': 'User not found.'}, status=404)

            


            text = request.POST.get('text')
            image = request.FILES.get('image')

            image_url = None

            if image:
                try:
                    print("Uploading to Cloudinary...")
                    upload_result = cloudinary.uploader.upload(image)
                    image_url = upload_result['secure_url']
                    print(f"Uploaded! URL: {image_url}")
                except Exception as cloudinary_error:
                    print(f"Cloudinary upload failed: {cloudinary_error}")
                    return JsonResponse({'error': f'Image upload failed: {str(cloudinary_error)}'}, status=500)

                        


            try:
                print("Creating post in database...")
                post = Post.objects.create(
                    user=user,
                    text=text,
                    image_url=image_url if image_url else None,
                )
                print(f"Post created: {post.id}")
            except Exception as db_error:
                print(f"Database error: {db_error}")
                return JsonResponse({'error': f'Database error: {str(db_error)}'}, status=500)



            try:
                post_data = {
                    'id': post.id,
                    'user': {
                        'id': post.user.id,
                        'first_name': post.user.first_name,
                        'last_name': post.user.last_name,
                        'profile_pic': post.user.profile_pic.url if post.user.profile_pic else None
                    },
                    'text': post.text,
                    'image_url': post.image_url if post.image_url else None,
                    'published_date': post.published_date.isoformat(),
                    'likes_count': post.likes.count(),
                    'liked_by_user_ids': list(post.likes.values_list('id', flat=True)),
                }

           

                token = generate_token(user.id)
                return JsonResponse({'post': post_data, 'message': 'Post created', 'token': token}, status=201)

            except Exception as response_error:
                print(f"Response preparation error: {response_error}")
                return JsonResponse({'error': f'Response error: {str(response_error)}'}, status=500)
            

        except Exception as general_error:
            # Catch ANY other error that wasn't caught above
            print(f"=== UNHANDLED ERROR IN POST ===")
            print(f"Error type: {type(general_error).__name__}")
            print(f"Error message: {str(general_error)}")
            
            import traceback
            traceback.print_exc()
            
            return JsonResponse({'error': f'Server error: {str(general_error)}'}, status=500)
    
    else:
        return JsonResponse({'error': 'Method not allowed'}, status=405)




@token_required
@csrf_exempt
def single_post(request, post_id):
    """Handle both GET (get post by id ) and DELETE (delete post by id) requests"""
    if request.method =="GET":
        try:
            post = Post.objects.get(id=post_id)

            post_data = {
                'id': post.id,
                'user': {
                    'id': post.user.id,
                    'first_name': post.user.first_name,
                    'last_name': post.user.last_name,
                    'email': post.user.email,
                    'profile_pic': post.user.profile_pic.url if post.user.profile_pic else None
                },
                'text': post.text,
                'image_url': post.image_url.url if post.image_url else None,
                'published_date': post.published_date,
                'likes_count': post.likes.count(),
                'liked_by_user_ids': list(post.likes.values_list('id', flat=True))
            }
            print(post_data, "LINE")
            user_id = request.user_id
            token = generate_token(user_id)
            return JsonResponse({'post': post_data, 'token': token}, status=200)
    
        except Post.DoesNotExist:
            return JsonResponse({'error': 'Post not found'}, status =404)
    elif request.method =='DELETE':
        try:
            post= Post.objects.get(id=post_id)

            if post.user.id != request.user_id:
                return JsonResponse({'error': 'You can only delete your own posts'}, status=403)
            deleted_post_id =post.id
            
            post.delete()
            
            user_id = request.user_id
            token = generate_token(user_id)
            
            return JsonResponse({'message': 'Post deleted successfully','deleted_post_id': deleted_post_id,'token': token
            }, status=200)
        
        
        except Post.DoesNotExist:
            return JsonResponse({'error': 'Post not found'}, status=404)
        
    else:
        return JsonResponse({'error': 'Method not allowed'}, status=405)



@token_required
@csrf_exempt
def like_unlike_post(request, post_id):
    '''Handles POST (like post) and DELETE (unlike post) requests for liking/unliking a post'''

    if request.method == 'POST':
        try:
            post = Post.objects.get(id=post_id)
            user = User.objects.get(id=request.user_id)
            if post.likes.filter(id=user.id).exists():
                return JsonResponse({'error': 'User has already liked this post'}, status=400)
            post.likes.add(user)
            post.save()
            return JsonResponse({'like_count': post.likes.count()}, status=200)

        except Post.DoesNotExist:
            return JsonResponse({'error': 'Post not found'}, status=404)
        except User.DoesNotExist:
            return JsonResponse({'error': 'User not found'}, status=404)

    elif request.method == 'DELETE':
        try:
            post = Post.objects.get(id=post_id)  
            user = User.objects.get(id=request.user_id)  
            if not post.likes.filter(id=user.id).exists():  
                return JsonResponse({'error': 'Not liked yet'}, status=400)
            post.likes.remove(user)
            post.save()
            return JsonResponse({'like_count': post.likes.count()}, status=200) 
        except Post.DoesNotExist:
            return JsonResponse({'error': 'Post not found'}, status=404)
        except User.DoesNotExist:
            return JsonResponse({'error': 'User not found'}, status=404)

    else:
        return JsonResponse({'error': 'Method not allowed'}, status=405)
