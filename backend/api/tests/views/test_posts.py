import pytest
from django.test import Client
from api.views.posts import posts, like_unlike_post
from api.models.user import User
from api.lib.token import generate_token
from api.models.post import Post
from django.core.files.uploadedfile import SimpleUploadedFile
from unittest.mock import patch


def generate_token_test(user_id):
    return generate_token(user_id)

@pytest.mark.django_db
def test_get_all_posts():
    client = Client()
    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
    )
  
    token = generate_token_test(user.id)
    response = client.get('/api/posts', HTTP_AUTHORIZATION=f'Bearer {token}')
    assert response.status_code == 200
    # check the list of posts is empty
    assert len(response.json()['posts']) == 0


@pytest.mark.django_db
def test_get_all_logged_in_user_posts():
    client = Client()
    user_one = User.objects.create(
        first_name="Jane",
        last_name="Doe",
        email="Jane@example.com",
        password="testpassword"
    )
    user_two = User.objects.create(
        first_name="John",
        last_name="Smith",
        email="John@example.com",
        password="testpassword"
    )
  
    token_one = generate_token_test(user_one.id)
    token_two = generate_token_test(user_two.id)

    post_one = Post.objects.create(text="Hello this is post one!", user=user_one)
    post_two = Post.objects.create(text="Hello this is post two!", user=user_two)

    response = client.get('/api/posts?user_id=me', HTTP_AUTHORIZATION=f'Bearer {token_two}')

    assert response.status_code == 200
    # check the list of posts is empty
    assert len(response.json()['posts']) == 1

    post = response.json()['posts'][0]

    assert post.get("text") == "Hello this is post two!"




    


@pytest.mark.django_db
def test_create_post():
    client = Client()

    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )
    token = generate_token_test(user.id)
    response = client.post('/api/posts', {
        'text': 'Test Post',
      

    },  HTTP_AUTHORIZATION=f'Bearer {token}')
    assert response.status_code == 201
    print(f"Response line 29: {response.json()}")
    assert response.json()['message'] == 'Post created'
    assert response.json()['token'] is not None

    # Verify post was actually created in the test database
    created_post = Post.objects.get(text='Test Post')
    assert created_post is not None
    assert created_post.text == 'Test Post'
    assert created_post.user == user


@pytest.mark.django_db
def test_create_post_with_image():
    client = Client()

    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )
    token = generate_token_test(user.id)
     # Create a simple test image
    test_image = SimpleUploadedFile(
        "test.png",
        b"fake image content",
        content_type="image/png"
    )
    
    # Mock Cloudinary upload to avoid external API calls
    with patch('cloudinary.uploader.upload') as mock_upload:
        mock_upload.return_value = {
            'secure_url': 'https://res.cloudinary.com/test/image/upload/test.jpg'
        }
        
        response = client.post('/api/posts', {
            'text': 'Test Post with Image',
            'image': test_image
        }, HTTP_AUTHORIZATION=f'Bearer {token}')
    
    assert response.status_code == 201
    response_data = response.json()
    assert response_data['post']['image_url'] == 'https://res.cloudinary.com/test/image/upload/test.jpg'
    


@pytest.mark.django_db
def test_create_post_no_token():
    """Test creating post without authentication token"""
    client = Client()
    
    response = client.post('/api/posts', {
        'text': 'Test Post',
    })
    
    assert response.status_code == 401



@pytest.mark.django_db
def test_get_single_post():
    client = Client()

    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )

    token = generate_token_test(user.id)

    post = Post.objects.create(user=user, text="my first post")

    response = client.get(f'/api/posts/{post.id}', HTTP_AUTHORIZATION=f'Bearer {token}')
    assert response.status_code == 200
    # check the list length is 1
    post_data = response.json().get('post')
    assert post_data is not None
    assert post_data.get('text') == "my first post"



@pytest.mark.django_db
def test_post_not_found():
    client = Client()

    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )


    token = generate_token_test(user.id)

    response = client.get('/api/posts/1', HTTP_AUTHORIZATION=f'Bearer {token}')
    assert response.status_code == 404
    assert response.json().get('error') == 'Post not found'



@pytest.mark.django_db
def test_like_post_success():
    client = Client()

    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )
    post = Post.objects.create(
        text="Great post",
        user=user
    )
    token = generate_token_test(user.id)
    response = client.post(f'/api/posts/{post.id}/like', HTTP_AUTHORIZATION=f'Bearer {token}')
    assert response.status_code == 200 # Checks if the response status is successful
    assert response.json().get('like_count') == 1  # Checks if the like count is updated correctly by 1
    post.refresh_from_db()
    assert post.likes.filter(id=user.id).exists() # Checks user is in the post's likes


@pytest.mark.django_db
def test_like_post_already_liked():
    client = Client()

    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )
    post = Post.objects.create(
        text="Nice post",
        user=user
    )
    post.likes.add(user)  
    token = generate_token_test(user.id)
    response = client.post(f'/api/posts/{post.id}/like', HTTP_AUTHORIZATION=f'Bearer {token}')
    assert response.status_code == 400
    assert response.json()['error'] == 'User has already liked this post'


@pytest.mark.django_db
def test_unlike_post_success():
    client = Client()
    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )
    post = Post.objects.create(
        text="Great post",
        user=user
    )
    post.likes.add(user)  
    token = generate_token_test(user.id)
    response = client.delete(f'/api/posts/{post.id}/like', HTTP_AUTHORIZATION=f'Bearer {token}')
    assert response.status_code == 200
    assert response.json()['like_count'] == 0  # Checks if the like count is updated correctly after unliking
    post.refresh_from_db()
    assert not post.likes.filter(id=user.id).exists()  # User should no longer be in post's likes



@pytest.mark.django_db
def test_like_post_post_not_found():
    client = Client()
    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )
    token = generate_token_test(user.id)
    response = client.post('/api/posts/123/like', HTTP_AUTHORIZATION=f'Bearer {token}')
    assert response.status_code == 404 # Checks if the post not found error is returned
    assert response.json()['error'] == 'Post not found' 


@pytest.mark.django_db
def test_like_post_requesting_user_not_found():
    client = Client()
    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    ) 
    post = Post.objects.create(
        text="Great post",
        user=user
    )

    token = generate_token_test(40404) # token generated for non-existent user id
    response = client.post(f'/api/posts/{post.id}/like', HTTP_AUTHORIZATION=f'Bearer {token}')
    assert response.status_code == 404
    assert response.json()['error'] == 'User not found'


#testing for DELETE post
@pytest.mark.django_db
def test_delete_post_success():
    """Test successfully deleting a post by id by creator of post"""
    client = Client()
    
    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )
    
    post = Post.objects.create(
        text="Post to be deleted",
        user=user
    )
    
    token = generate_token_test(user.id)
    response = client.delete(f'/api/posts/{post.id}', HTTP_AUTHORIZATION=f'Bearer {token}')
    
    assert response.status_code == 200
    assert response.json()['message'] == 'Post deleted successfully'
    assert response.json()['deleted_post_id'] == post.id
    assert response.json()['token'] is not None
    
    
    assert not Post.objects.filter(id=post.id).exists()

@pytest.mark.django_db
def test_delete_post_not_owner():
    """Test trying to delete a post that doesn't belong to the user"""
    client = Client()
    
    # Create two users
    owner = User.objects.create(
        first_name="Owner",
        last_name="User",
        email="owner@example.com",
        password="testpassword"
    )
    
    second_user = User.objects.create(
        first_name="Second",
        last_name="User",
        email="second@example.com",
        password="testpassword"
    )
    

    post = Post.objects.create(
        text="Owner's post",
        user=owner
    )
    
    # second user tries to delete it
    token = generate_token_test(second_user.id)
    response = client.delete(f'/api/posts/{post.id}', HTTP_AUTHORIZATION=f'Bearer {token}')
    
    assert response.status_code == 403
    assert response.json()['error'] == 'You can only delete your own posts'
    
    
    assert Post.objects.filter(id=post.id).exists()

@pytest.mark.django_db
def test_delete_post_not_found():
    """Test trying to delete a non-existent post"""
    client = Client()
    
    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )
    
    token = generate_token_test(user.id)
    response = client.delete('/api/posts/99999', HTTP_AUTHORIZATION=f'Bearer {token}')
    
    assert response.status_code == 404
    assert response.json()['error'] == 'Post not found'
