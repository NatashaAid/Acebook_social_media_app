import pytest
from api.models.post import Post 
from api.models.user import User
from api.models.comment import Comment


@pytest.mark.django_db
def test_comment_model():

    user = User.objects.create(
        first_name="John",
        last_name="Doe",
        email="john@example.com",
        password="securepassword123"
    )
    post = Post.objects.create(
        user=user,
        text="Test post content",
        image_url="http://example.com/image.jpg"
    )

    comment = Comment.objects.create(post=post, user=user, text="Lovely post!")

    assert comment.user == user
    assert comment.post == post
    assert comment.text == "Lovely post!"


@pytest.mark.django_db
def test_comment_model_str():

    user = User.objects.create(
        first_name="John",
        last_name="Doe",
        email="john@example.com",
        password="securepassword123"
    )

        
    post = Post.objects.create(
        user=user,
        text="Test post content",
        image_url="http://example.com/image.jpg"
    )

    comment = Comment.objects.create(post=post, user=user, text="Lovely post!")

    assert str(comment) == f'Comment {comment.id} by John on Post {post.id}'



@pytest.mark.django_db
def test_missing_required_field():
    with pytest.raises(Exception):
        user = User.objects.create(
            first_name="John",
            last_name="Doe",
            email="john@example.com",
            password="securepassword123"
        )

            
        post = Post.objects.create(
            user=user,
            text="Test post content",
            img_url="http://example.com/image.jpg"
        )

        comment = Comment.objects.create(post=post, user=user, text=None) 








    

