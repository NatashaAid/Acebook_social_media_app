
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
def comments(request, post_id):
    """Handles both GET( get all comments) and POST (create comment)"""
    if request.method =='GET':
        try:

            post = Post.objects.get(id=post_id)

            comments = Comment.objects.filter(post__id=post_id).order_by('-created_at')

            comments_list = []
            for comment in comments:
                comment_data = {
                    'id': comment.id,
                    'user': {
                        'id': comment.user.id,
                        'first_name': comment.user.first_name,
                        'last_name': comment.user.last_name,
                        'profile_pic': comment.user.profile_pic.url if comment.user.profile_pic else None
                    },
                    'text': comment.text,
                    'created_at': comment.created_at.isoformat(),
                    'likes_count': comment.likes.count(),
                    'liked_by_user_ids': list(comment.likes.values_list('id', flat=True)),
                }
                comments_list.append(comment_data)
            
            user_id = request.user_id
            token = generate_token(user_id)

            return JsonResponse({'comments': comments_list, 'token': token})
        

        except Post.DoesNotExist:
            return JsonResponse({'error': 'Post not found'}, status=404)

    elif request.method == 'POST':
        try:

            if request.content_type =='application/json':
                data = json.loads(request.body.decode('utf-8'))
            else:
                data =request.POST

            comment_text = data.get("text", "").strip()
            

            if not comment_text:
                return JsonResponse({'error': 'Comment cannot be empty'}, status=400)
            try:
                post = Post.objects.get(id=post_id)
                user = User.objects.get(id=request.user_id)

            except Post.DoesNotExist:
                    return JsonResponse({'error':'Post not found'}, status =404)
            except User.DoesNotExist:
                return JsonResponse({'error':'User not found'}, status =404)
                
            comment =Comment.objects.create(
                post= post,
                user=user,
                text=data['text'],
                    )
                
            comment_data ={
                    'id': comment.id,
                    'user':{
                        'id':comment.user.id,
                        'first_name': comment.user.first_name,
                        'last_name': comment.user.last_name
                    },
                    'text': comment.text,
                    'created_at': comment.created_at.isoformat(),
                    'likes_count': comment.likes.count(),
                    'liked_by_user_ids':list(comment.likes.values_list('id', flat=True)),
                    'profile_pic': comment.user.profile_pic.url if comment.user.profile_pic else None
                }

            token = generate_token(user.id)
            return JsonResponse({'comment':comment_data, 'message': 'Comment created', 'token': token}, status=201)
        except (KeyError, json.JSONDecodeError) as e:
                return JsonResponse({'error': f'Invalid input {e}'}, status =400)

@token_required
@csrf_exempt
def delete_comment_by_id(request, post_id, comment_id):
    """handles DELETE comment by id"""
    try:
        post= Post.objects.get(id=post_id)

        comment = Comment.objects.get(id=comment_id, post =post)

        if comment.user.id != request.user_id:
            return JsonResponse({'error':'You can only delete your own comment.'}, status =403)
        
        deleted_comment_id = comment.id
        comment.delete()

        
        user_id = request.user_id
        token = generate_token(user_id)
        
        return JsonResponse({'message': 'Comment deleted successfully','deleted_comment_id': deleted_comment_id,'post_id': post_id,'token': token}, status=200)
    
    except Post.DoesNotExist:
            return JsonResponse({'error': 'Post not found'}, status=404)
    except Comment.DoesNotExist:
            return JsonResponse({'error': 'Comment not found or does not belong to this post'}, status=404)