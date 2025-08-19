import pytest
from api.models.friend_request import FriendRequest
from api.models.user import User


@pytest.mark.django_db
def test_friends_request_model_str():

    user1 = User.objects.create(
        first_name="John",
        last_name="Doe",
        email="john@example.com",
        password="securepassword123"
    )

    user2 = User.objects.create(
        first_name="Jane",
        last_name="Doe",
        email="jane@example.com",
        password="securepassword123"
    )
    
    friend_request= FriendRequest.objects.create(
        requestor=user1,
        receiver= user2
    )
   
    assert str(friend_request) == f"Friend request from {user1} to {user2}"



@pytest.mark.django_db
def test_friend_request_model_required_field():
    
    user1 = User.objects.create(
        first_name="John",
        last_name="Doe",
        email="john@example.com",
        password="securepassword123"
    )


    with pytest.raises(Exception):
        FriendRequest.objects.create(
        requestor=user1,
        receiver= None
    )
        

@pytest.mark.django_db
def test_friend_request_creation():
    user1 = User.objects.create(
        first_name="John", 
        last_name="Doe", 
        email="john@example.com", 
        password="securepassword123")
    user2 = User.objects.create(
        first_name="Jane", 
        last_name="Doe", 
        email="jane@example.com", 
        password="securepassword123")

    friend_request = FriendRequest.objects.create(
        requestor=user1, 
        receiver=user2)

    assert FriendRequest.objects.count() == 1
    assert friend_request.status == "pending"


@pytest.mark.django_db
def test_unique_friend_request_creation():
    user1 = User.objects.create(
        first_name="John", 
        last_name="Doe", 
        email="john@example.com", 
        password="securepassword123")
    user2 = User.objects.create(
        first_name="Jane", 
        last_name="Doe", 
        email="jane@example.com", 
        password="securepassword123")

    friend_request = FriendRequest.objects.create(
        requestor=user1, 
        receiver=user2)
    
    with pytest.raises(Exception):
        FriendRequest.objects.create(
        requestor=user1, 
        receiver=user2)


@pytest.mark.django_db
def test_friend_request_reverse_relationships():
    user1 = User.objects.create(
        first_name="John", 
        last_name="Doe", 
        email="john@example.com", 
        password="password123")
    user2 = User.objects.create(
        first_name="Jane", 
        last_name="Doe", 
        email="jane@example.com", 
        password="password123")

    friend_request = FriendRequest.objects.create(requestor=user1, receiver=user2)

    assert friend_request in user1.sent_friend_requests.all()
    assert friend_request in user2.received_friend_requests.all()