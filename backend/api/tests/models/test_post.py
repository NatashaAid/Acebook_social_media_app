import pytest
from api.models.post import Post 
from api.models.user import User


@pytest.mark.django_db
def test_post_model_str():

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
    # assert str(post) == 'Post 1 by John' # too specific so failing the test when number increases, changed to test the format instead
    assert str(post) == f'Post {post.id} by John'

@pytest.mark.django_db
def test_post_model_required_fields():
    with pytest.raises(Exception):
        user = User.objects.create(
        first_name="John",
        last_name="Doe",
        email="john@example.com",
        password="securepassword123"
    )

    # Create the post
        post = Post.objects.create(
        user=user,
        text=None,  # This should raise an exception
        image_url="http://example.com/image.jpg"
    )


@pytest.mark.django_db
def test_post_model():
    # Create a user to assign to the post
    user = User.objects.create(
        first_name="John",
        last_name="Doe",
        email="john@example.com",
        password="securepassword123"
    )

    # Create the post
    post = Post.objects.create(
        user=user,
        text="Test post content",
        image_url="http://example.com/image.jpg"
    )

    assert post.id is not None
    assert post.text == "Test post content"
    assert post.user == user
    assert post.image_url == "http://example.com/image.jpg"
    assert post.published_date is not None
    assert post.likes.count() == 0
