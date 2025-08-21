from api.views.users import *
from api.views.friend_request import friend_request
from api.models.friend_request import FriendRequest
from api.lib.token import generate_token
import pytest
from django.test import Client


def generate_token_test(user_id):
    return generate_token(user_id)


@pytest.mark.django_db
def test_create_friend_request():
    client=Client()

    user1 = User.objects.create(
    first_name="jane",
    last_name="doe",
    email="jane@example.com",
    password="testpassword"
    )

    user2 = User.objects.create(
    first_name="john",
    last_name="doe",
    email="john@example.com",
    password="testpassword"
    )

    token= generate_token_test(user1.id)
    response= client.post(f'/api/users/{user1.id}/friend-requests',{
        "receiver_id": user2.id
    },content_type='application/json'
    , HTTP_AUTHORIZATION = f'Bearer {token}')

    assert response.status_code==201
    assert response.json().get('message') == 'Friend request sent'

    created_friend_request= FriendRequest.objects.get(requestor= user1, receiver=user2)
    assert created_friend_request.status =='pending'

    
@pytest.mark.django_db
def test_duplicate_friend_request():
    client = Client()
    
    user1 = User.objects.create(
    first_name="jane",
    last_name="doe",
    email="jane@example.com",
    password="testpassword"
    )

    user2 = User.objects.create(
    first_name="john",
    last_name="doe",
    email="john@example.com",
    password="testpassword"
    )

    FriendRequest.objects.create(requestor=user1, receiver=user2)

    token = generate_token_test(user1.id)
    response= client.post(f'/api/users/{user1.id}/friend-requests',{
        "receiver_id": user2.id
    },content_type='application/json'
    , HTTP_AUTHORIZATION = f'Bearer {token}')


    assert response.status_code == 400
    assert response.json().get('error') == 'Friend request already exists'


@pytest.mark.django_db
def test_self_friend_request():
    client = Client()
    user1 = User.objects.create(
    first_name="jane",
    last_name="doe",
    email="jane@example.com",
    password="testpassword"
    )

    token = generate_token_test(user1.id)
    response= client.post(f'/api/users/{user1.id}/friend-requests',{
        "receiver_id": user1.id
    },content_type='application/json'
    , HTTP_AUTHORIZATION = f'Bearer {token}')


    assert response.status_code == 400
    assert response.json().get('error') == 'You cannot send a friend request to yourself'


@pytest.mark.django_db
def test_missing_receiver_id():
    client = Client()
    user1 = User.objects.create(
    first_name="jane",
    last_name="doe",
    email="jane@example.com",
    password="testpassword"
    )
    token = generate_token_test(user1.id)

    response = client.post(
        f'/api/users/{user1.id}/friend-requests',
        {},  # missing receiver_id
        HTTP_AUTHORIZATION=f'Bearer {token}'
    )
    response= client.post(f'/api/users/{user1.id}/friend-requests',content_type='application/json'
    , HTTP_AUTHORIZATION = f'Bearer {token}')


    assert response.status_code == 400
    assert response.json().get('error') == 'receiver_id is required'


@pytest.mark.django_db
def test_invalid_receiver_id():
    client = Client()
    user1 = User.objects.create(
    first_name="jane",
    last_name="doe",
    email="jane@example.com",
    password="testpassword"
    )

    token = generate_token_test(user1.id)
    response= client.post(f'/api/users/{user1.id}/friend-requests',{
        "receiver_id": 999
    },content_type='application/json'
    , HTTP_AUTHORIZATION = f'Bearer {token}')


    assert response.status_code == 404
    assert response.json().get('error') == 'User not found'

@pytest.mark.django_db
def test_get_all_fr_succesfully():
    client =Client()

    user1 = User.objects.create(
    first_name="jane",
    last_name="doe",
    email="jane@example.com",
    password="testpassword"
    )

    user2 = User.objects.create(
    first_name="john",
    last_name="doe",
    email="john@example.com",
    password="testpassword"
    )

    token=generate_token(user1.id)

    FriendRequest.objects.create(requestor= user2, receiver=user1)# user2 sends request to user1

    response = client.get(f'/api/users/{user1.id}/friend-requests',
    HTTP_AUTHORIZATION = f'Bearer {token}')


    assert response.status_code ==200
    assert len(response.json()["friend_requests"]) == 1
    assert response.json()["friend_requests"][0]["requestor"]["id"] == user2.id


@pytest.mark.django_db
def test_get_fr_no_friends():
    client= Client()

    user1 = User.objects.create(
    first_name="jane",
    last_name="doe",
    email="jane@example.com",
    password="testpassword"
    )

    token=generate_token(user1.id)
    response = client.get(f'/api/users/{user1.id}/friend-requests',
    HTTP_AUTHORIZATION = f'Bearer {token}')

    assert response.status_code ==200
    assert len(response.json()["friend_requests"]) == 0
    assert "friend_requests" in response.json()


@pytest.mark.django_db
def test_get_fr_no_requests():
    client= Client()

    user1 = User.objects.create(
    first_name="jane",
    last_name="doe",
    email="jane@example.com",
    password="testpassword"
    )

    token=generate_token(user1.id)
    response = client.get(f'/api/users/{user1.id}/friend-requests',
    HTTP_AUTHORIZATION = f'Bearer {token}')

    assert response.status_code ==200
    assert len(response.json()["friend_requests"]) == 0
    assert "friend_requests" in response.json()


@pytest.mark.django_db
def test_multiple_friend_requests_returned():
    client = Client()


    user1 = User.objects.create(
    first_name="jane",
    last_name="doe",
    email="jane@example.com",
    password="testpassword"
    )

    user2 = User.objects.create(
    first_name="john",
    last_name="doe",
    email="john@example.com",
    password="testpassword"
    )

    user3 = User.objects.create(
    first_name="joe",
    last_name="doe",
    email="joe@example.com",
    password="testpassword"
    )


    fr1 = FriendRequest.objects.create(requestor=user2, receiver=user1)
    fr2 = FriendRequest.objects.create(requestor=user3, receiver=user1)

    token = generate_token(user1.id)
    response = client.get(f'/api/users/{user1.id}/friend-requests', HTTP_AUTHORIZATION=f'Bearer {token}')

    assert response.status_code ==200
    assert len(response.json()["friend_requests"]) == 2
    assert "friend_requests" in response.json()
 

