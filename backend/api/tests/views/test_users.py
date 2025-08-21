from api.views.users import create_user, signup_user
import pytest
from django.test import Client
from api.models.user import User
from api.lib.token import generate_token
from django.core.files.uploadedfile import SimpleUploadedFile
from unittest.mock import patch



def generate_token_test(user_id):
    return generate_token(user_id)

# @pytest.mark.django_db
# def test_create_user():
#     client = Client()
#     response = client.post('/api/users', {
#         'email': 'test@test.com',
#         'password': 'test'
#     }, content_type='application/json')
#     assert response.status_code == 200

#     # Jsonify the response and verify the user data
#     json_response = response.json()
#     assert json_response['user']['email'] == 'test@test.com'
#     assert json_response['user']['password'] == 'test'
#     assert json_response['user']['id'] is not None

#     # Verify user was actually created in the test database
#     created_user = User.objects.get(email='test@test.com')
#     assert created_user is not None
#     assert created_user.email == 'test@test.com'
#     assert created_user.password == 'test'

# @pytest.mark.django_db
# def test_create_user_missing_fields():
#     client = Client()
#     response = client.post('/api/users', {
#         'email': 'test@test.com'
#     }, content_type='application/json')
#     assert response.status_code == 400
#     assert response.json()['error'] == 'Email and password are required'

#     # Verify user was not created in the test database
#     with pytest.raises(User.DoesNotExist):
#         User.objects.get(email='test@test.com')

@pytest.mark.django_db
def test_signup_success():
    client = Client()
    response = client.post('/api/signup', {
        'first_name': 'Jane',
        'last_name': 'Doe',
        'email': 'janedoe@email.com',
        'password': 'password1234'
    }, content_type='application/json')

    assert response.status_code == 201

    body = response.json()
    assert 'user' in body
    assert body['user']['first_name'] == 'Jane'
    assert body['user']['last_name'] == 'Doe'
    assert body['user']['email'] == 'janedoe@email.com'

    assert User.objects.count() == 1
    u = User.objects.first()
    assert u.first_name == 'Jane'
    assert u.last_name == 'Doe'
    assert u.email == 'janedoe@email.com'
    assert u.password == 'password1234'


@pytest.mark.django_db
def test_signup_duplicate_email():
    # Pre-create a user with the same email
    User.objects.create(
        first_name='Existing',
        last_name='User',
        email='duplicate@email.com',
        password='1234password'
    )

    client = Client()
    response = client.post('/api/signup', {
        'first_name': 'John',
        'last_name': 'Doe',
        'email': 'duplicate@email.com',
        'password': 'pass1234word'
    }, content_type='application/json')

    assert response.status_code == 400
    body = response.json()
    assert body['error'] == 'An user with this email already exists. Please try logging in'
    assert 'already exists' in body['error']

    assert User.objects.count() == 1


@pytest.mark.django_db
def test_signup_missing_fields():
    client = Client()
    # Missing password
    response = client.post('/api/signup', {
        'first_name': 'A',
        'last_name': 'B',
        'email': 'nopassword@email.com'
    }, content_type='application/json')

    assert response.status_code == 400
    body = response.json()
    assert body['error'] == 'All fields are required'
   
    assert User.objects.filter(email='nopassword@email.com').count() == 0


@pytest.mark.django_db
def test_get_all_users_unauthenticated():
    client = Client()

    response = client.get('/api/users')

    assert response.status_code == 401


@pytest.mark.django_db
def test_get_all_users_multiple():
    client = Client()
    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )
    user_2 = User.objects.create(
        first_name="Test",
        last_name="User 2",
        email="testuser2@example.com",
        password="testpassword"
    )
  
    token = generate_token_test(user.id)
    response = client.get('/api/users', HTTP_AUTHORIZATION=f'Bearer {token}')
    assert response.status_code == 200
    # check the list of users is 2
    assert len(response.json()['users']) == 2


@pytest.mark.django_db
def test_get_all_users_empty_database_only_authenticated_user():
    client = Client()
    user = User.objects.create(
        first_name="Only",
        last_name="User",
        email="onlyuser@example.com",
        password="testpassword"
    )


    token = generate_token_test(user.id)

    response = client.get('/api/users', HTTP_AUTHORIZATION=f'Bearer {token}')
    assert response.status_code == 200
    assert len(response.json()['users']) == 1


@pytest.mark.django_db
def test_upload_user_profile_pic():
    client = Client()

    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword"
    )

    test_image = SimpleUploadedFile(
        "test_profile.jpg",
        b"fake image content", # Fake binary content
        content_type="image/jpeg"
    )


    token = generate_token_test(user.id)

    # response = client.patch(
    #     f'/api/users/{user.id}/profile-pic',
    #     {'profile_pic': test_image},
    #     HTTP_AUTHORIZATION=f'Bearer {token}'
    # )    
    
    # assert response.status_code == 200

    
    # Mock Cloudinary upload to avoid external API calls
    with patch('cloudinary.uploader.upload') as mock_upload:
        mock_upload.return_value = {
            'secure_url': 'https://res.cloudinary.com/test/image/upload/test',
            'public_id': 'test',
            'resource_type': 'image'   
        }
        
        response = client.post(
            f'/api/users/{user.id}/profile-pic', 
            {'profile_pic': test_image,}, 
            HTTP_AUTHORIZATION=f'Bearer {token}',
        )
    
    assert response.status_code == 200
    response_data = response.json()
    assert response_data['user']['profile_pic'] == 'https://res.cloudinary.com/test/image/upload/test'
    # updated_user = User.objects.get(id=user.id)
    # assert response_data['user']['profile_pic'] == 'https://res.cloudinary.com/test/image/upload/test'
    updated_user = User.objects.get(id=user.id)
    assert updated_user.profile_pic is not None 
    assert 'cloudinary' in str(updated_user.profile_pic)