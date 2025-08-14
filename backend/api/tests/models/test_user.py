import pytest
from api.models.user import User

@pytest.mark.django_db
def test_user_model():
    user = User.objects.create(first_name="Jane", last_name="Doe", email='test@test.com', password='test')
    assert user.first_name == "Jane"
    assert user.last_name == "Doe"
    assert user.email == 'test@test.com'
    assert user.password == 'test'
    assert user.id is not None


@pytest.mark.django_db
def test_user_model_str():
    user = User.objects.create(first_name="Jane", last_name="Doe", email='test@test.com', password='test')
    assert str(user) == 'Name: Jane Doe, Email: test@test.com'

@pytest.mark.django_db
def test_user_model_email_uniqueness():
    User.objects.create(first_name="Jane", last_name="Doe", email='test@test.com', password='test')
    with pytest.raises(Exception):
        User.objects.create(first_name="Jane", last_name="Doe", email='test@test.com', password='test')

@pytest.mark.django_db
def test_user_model_requires_email():
    """Test that required fields are enforced"""
    
    # Test creating user without email (should fail)
    with pytest.raises(Exception):
        User.objects.create(first_name="Jane", last_name="Doe", email=None, password='test')
    

@pytest.mark.django_db
def test_user_model_requires_password():
    # Test creating user without password (should fail)
    with pytest.raises(Exception):
        User.objects.create(first_name="Jane", last_name="Doe", email='test@test.com', password=None)
    