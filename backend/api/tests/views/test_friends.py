import pytest
from django.test import Client
from api.models.user import User
from api.lib.token import generate_token 


@pytest.mark.django_db
def test_get_user_friends_success():
    client = Client()
    user = User.objects.create(
        first_name='Alice',
        last_name='Smith',
        email='alice.smith@email.com',
        password='password123.'
    )
    friend = User.objects.create(
        first_name='Bob',
        last_name='Ross',
        email='bob@email.com',
        password='password123.'
    )
    user.friends.add(friend)
    token = generate_token(user.id)
    response = client.get(f'/api/users/{user.id}/friends', HTTP_AUTHORIZATION=f'Bearer {token}')
    assert response.status_code == 200
    friends = response.json()['friends']
    assert len(friends) == 1
    assert friends[0]['id'] == friend.id


@pytest.mark.django_db
def test_get_user_friends_unauthenticated():
    client = Client()
    user = User.objects.create(
        first_name='Alice',
        last_name='Smith',
        email='alice.smith@email.com',
        password='password123.'
    )
    friend = User.objects.create(
        first_name='John',
        last_name='Doe',
        email='john.doe@email.com',
        password='password123.'
    )
    user.friends.add(friend)
    response = client.get(f'/api/users/{user.id}/friends')
    assert response.status_code == 401
    assert response.json() == {'message': 'auth error'}


@pytest.mark.django_db
def test_empty_friends_list():
    client = Client()
    user = User.objects.create(
        first_name='Alice',
        last_name='Smith',
        email='alice.smith@email.com',
        password='password123.'
    )
    token = generate_token(user.id)
    response = client.get(f'/api/users/{user.id}/friends', HTTP_AUTHORIZATION=f'Bearer {token}')
    assert response.status_code == 200
    assert response.json() == {'friends': []}


@pytest.mark.django_db
def test_get_friends_invalid_user():
    client = Client()
    token = generate_token(404040)
    response = client.get('/api/users/404040/friends', HTTP_AUTHORIZATION=f'Bearer {token}')
    assert response.status_code == 404
    assert response.json() == {'error': 'User not found'}

# testing for DELETE Friend

@pytest.mark.django_db
def test_remove_friend_success():
    client= Client()
    user = User.objects.create(
        first_name='Alice',
        last_name='Smith',
        email='alice.smith@email.com',
        password='password123.'
    )
    friend = User.objects.create(
        first_name='Bob',
        last_name='Ross',
        email='bob@email.com',
        password='password123.'
    )
    user.friends.add(friend)
    token = generate_token(user.id)

    response = client.delete(
        f'/api/users/{user.id}/friends/{friend.id}', 
        HTTP_AUTHORIZATION=f'Bearer {token}')
    assert response.status_code == 200
    assert response.json()['message']== 'Friend removed successfully'
    assert response.json()['deleted_friend']== friend.id
    


