import pytest
from django.test import Client
from api.models.user import User
from api.models.comment import Comment

from api.lib.token import generate_token
from api.models.post import Post

def generate_token_test(user_id):
    return generate_token(user_id)

@pytest.mark.django_db
def test_get_all_comments():
    client = Client()

    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )

    token = generate_token_test(user.id)

    post = Post.objects.create(user=user, text="my first post")
    comment1 = Comment.objects.create(post=post, user=user, text="my first comment")
    comment2 = Comment.objects.create(post=post, user=user, text="my second comment")

    other_post = Post.objects.create(user=user, text="different post")
    comment3 = Comment.objects.create(post=other_post, user=user, text="comment on different post")

    response = client.get(f'/api/posts/{post.id}/comments', HTTP_AUTHORIZATION=f'Bearer {token}')

    print("Response:", response.json())


    assert response.status_code == 200
    # check the number of comments from specific post is correct
    assert len(response.json()['comments']) == 2


@pytest.mark.django_db
def test_get_comments_empty_post():
    client = Client()
    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )
    
    token = generate_token_test(user.id)
    
    empty_post = Post.objects.create(user=user, text="post with no comments")
    
    response = client.get(f'/api/posts/{empty_post.id}/comments', HTTP_AUTHORIZATION=f'Bearer {token}')
    
    assert response.status_code == 200
    assert len(response.json()['comments']) == 0

@pytest.mark.django_db
def test_get_comments_invalid_post_id():
    client = Client()
    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )
    
    token = generate_token_test(user.id)

    response = client.get(f'/api/posts/999/comments', HTTP_AUTHORIZATION=f'Bearer {token}')

    print("Response:", response.json())

    assert response.status_code == 404
    assert response.json().get('error') == 'Post not found'

@pytest.mark.django_db
def test_create_post_success():
        client=Client()

        user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )
        post = Post.objects.create(user=user, text="My first post")

        token = generate_token_test(user.id)
        response =client.post(f'/api/posts/{post.id}/comments', {
        'text':'Test Comment',
        }, HTTP_AUTHORIZATION =f'Bearer {token}')


        print("response json", response.json())
        assert response.status_code==201
        assert response.json()['message'] == 'Comment created'
        # assert response.json()['token'] is not None

        # Verify comment was actually created in the test database
        created_comment = Comment.objects.get(text='Test Comment')
        assert created_comment is not None
        assert created_comment.text == 'Test Comment'
        assert created_comment.user == user


@pytest.mark.django_db
def test_create_comment_empty_text():
    """Comment should fail if text is empty"""
    client = Client()
    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )
    post = Post.objects.create(user=user, text="My post")

    token = generate_token_test(user.id)
    response = client.post(
        f'/api/posts/{post.id}/comments',
        {'text': ''},  
        HTTP_AUTHORIZATION=f'Bearer {token}'
    )

    assert response.status_code == 400
    assert response.json().get('error') == 'Comment cannot be empty'

@pytest.mark.django_db
def test_create_comment_invalid_post():
    """Creating comment on a non-existent post should return 404"""
    client = Client()
    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )

    token = generate_token_test(user.id)
    response = client.post(
        '/api/posts/999/comments',
        {'text': 'Test Comment'},
        HTTP_AUTHORIZATION=f'Bearer {token}'
    )

    assert response.status_code == 404
    assert response.json().get('error') == 'Post not found'

@pytest.mark.django_db
def test_create_comment_invalid_post():
    """Creating comment on a non-existent post should return 404"""
    client = Client()
    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )

    token = generate_token_test(user.id)
    response = client.post(
        '/api/posts/999/comments',
        {'text': 'Test Comment'},
        HTTP_AUTHORIZATION=f'Bearer {token}'
    )

    assert response.status_code == 404
    assert response.json().get('error') == 'Post not found'


@pytest.mark.django_db
def test_delete_comment_succesfully():
    client =Client()
    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )
    post = Post.objects.create(user=user, text="My first post")
     
    comment = Comment.objects.create(user= user, post=post, text='test comment')
    
    token = generate_token_test(user.id)
    response =client.delete(f'/api/posts/{post.id}/comments/{comment.id}'
                            , HTTP_AUTHORIZATION =f'Bearer {token}')
    
    assert response.status_code ==200
    assert response.json()['message'] == 'Comment deleted successfully'
    assert response.json()['deleted_comment_id'] == comment.id
    assert response.json()['token'] is not None


@pytest.mark.django_db
def test_delete_nonexistent_comment():
    client = Client()
    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser2@example.com",
        password="testpassword"
    )
    post = Post.objects.create(user=user, text="my post")

    token = generate_token_test(user.id)
    response = client.delete(f'/api/posts/{post.id}/comments/999',
             HTTP_AUTHORIZATION=f'Bearer {token}')

    assert response.status_code == 404
    assert response.json()['error'] == 'Comment not found or does not belong to this post'

@pytest.mark.django_db
def test_delete_comment_invalid_post():
    client = Client()
    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser3@example.com",
        password="testpassword"
    )
    
    comment = Comment.objects.create(user=user, post=Post.objects.create(user=user, text="temp post"), text="Test comment")
    token = generate_token_test(user.id)

    response = client.delete(f'/api/posts/999/comments/{comment.id}',
                            HTTP_AUTHORIZATION=f'Bearer {token}')

    assert response.status_code == 404
    assert response.json()['error'] == 'Post not found'


@pytest.mark.django_db
def test_delete_comment_by_other_user():
    client = Client()
    owner = User.objects.create(
        first_name="Owner",
        last_name="User",
        email="owner@example.com",
        password="password"
    )
    other_user = User.objects.create(
        first_name="Hacker",
        last_name="User",
        email="hacker@example.com",
        password="password"
    )
    post = Post.objects.create(user=owner, text="Owner's post")
    comment = Comment.objects.create(user=owner, post=post, text="Owner's comment")

    token = generate_token_test(other_user.id)
    response = client.delete(f'/api/posts/{post.id}/comments/{comment.id}',
                    HTTP_AUTHORIZATION=f'Bearer {token}')

    assert response.status_code == 403
    assert response.json()['error'] == 'You can only delete your own comment.'