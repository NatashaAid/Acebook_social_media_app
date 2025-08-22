from api.views.users import create_user, signup_user
import pytest
from django.test import Client
from api.models.user import User
from api.lib.token import generate_token
import json
# from django.core.files.uploadedfile import SimpleUploadedFile

def generate_token_test(user_id):
    return generate_token(user_id)

@pytest.mark.django_db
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
def test_update_user_bio_success():
    user = User.objects.create(
        first_name="Bob",
        last_name="Duncan",
        email="Bob@email.com",
        password="password123."
    )
    token = generate_token(user.id)
    client = Client()
    response = client.patch(
        f"/api/users/{user.id}/edit-profile",
        {"bio": "welcome to my page"}, content_type="application/json",
        HTTP_AUTHORIZATION=f"Bearer {token}"
    )
    assert response.status_code == 200
    assert response.json()['user']['bio'] == "welcome to my page"


# @pytest.mark.django_db
# def test_update_user_profile_picture():
#     user = User.objects.create(
#         first_name="Bob",
#         last_name="Duncan",
#         email="Bob@email.com",
#         password="password123."
#     )
#     token = generate_token(user.id)
#     client = Client()
#     img = SimpleUploadedFile('image.jpg', b'file_content', content_type='image/jpg')

#     response = client.patch(
#         f"/api/users/{user.id}/edit-profile",
#         {"profile_pic": img}, content_type="multipart/form-data",
#         HTTP_AUTHORIZATION=f"Bearer {token}"
#     )
#     assert response.status_code == 200
#     assert response.json()['user']['profile_pic'] is not None

# This test is skipped because Django test doesnt support testing PATCH requests with multipart/form-data (image upload for profile pictures) 

@pytest.mark.django_db
def test_update_profile_unauthenticated():
    '''test for unauthenticated user profile update'''
    client = Client()
    response = client.patch("/api/users/1/edit-profile", 
    ({"bio": "welcome to my page"}), content_type="application/json")
    assert response.status_code == 401



@pytest.mark.django_db
def test_update_profile_invalid_user():
    '''test for invalid user updating profile'''
    client = Client()
    user = User.objects.create(
        first_name="Test",
        last_name="User",
        email="testuser@example.com",
        password="testpassword")
    token = generate_token(40404) # token generated for non-existent user id
    response = client.patch("/api/users/40404/edit-profile",
    ({"bio": "welcome to my page"}), content_type="application/json",
    HTTP_AUTHORIZATION=f"Bearer {token}")
    assert response.status_code == 404
    assert response.json()['error'] == 'User not found'


@pytest.mark.django_db
def test_update_profile_unauthorized_user():
    '''test for user trying to edit another user's profile'''
    client = Client()
    user1 = User.objects.create(
        first_name="jane",
        last_name="doe",
        email="jane@example.com",
        password="Password123."
    )
    user2 = User.objects.create(
        first_name="bob",
        last_name="smith",
        email="bob@example.com",
        password="Password123."
    )
    token = generate_token(user2.id) # Token for user2
    response = client.patch(
        f"/api/users/{user1.id}/edit-profile", #user1 trying to update user2's profile
        {"bio": "unauthorized update"}, content_type="application/json",
        HTTP_AUTHORIZATION=f"Bearer {token}"
    )
    assert response.status_code == 403
    assert response.json()['error'] == 'Unauthorized user'


@pytest.mark.django_db
def test_update_user_bio_empty_or_too_long():
    user = User.objects.create(
        first_name="Bob",
        last_name="Duncan",
        email="Bob@email.com",
        password="password123."
    )
    token = generate_token(user.id)
    client = Client()

    # Tests empty bio
    response = client.patch(f"/api/users/{user.id}/edit-profile", {"bio": ""}, content_type="application/json", HTTP_AUTHORIZATION=f"Bearer {token}")
    assert response.status_code == 400
    assert response.json()['error'] == 'Bio must be between 1 and 200 characters'

