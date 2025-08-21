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


@pytest.mark.django_db
def test_update_profile_unauthenticated():
    client = Client()
    response = client.patch(
        "/api/users/1/edit-profile", 
        {"bio": "welcome to my page"}, 
        content_type="application/json"
    )
    assert response.status_code == 401


@pytest.mark.django_db
def test_update_profile_invalid_user():
    client = Client()
    token = generate_token(40404)  # Non-existent user
    response = client.patch(
        "/api/users/40404/edit-profile",
        {"bio": "welcome to my page"},
        content_type="application/json",
        HTTP_AUTHORIZATION=f"Bearer {token}"
    )
    assert response.status_code == 404
    assert response.json()['error'] == 'User not found'


@pytest.mark.django_db
def test_update_profile_unauthorized_user():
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
    token = generate_token(user2.id)
    response = client.patch(
        f"/api/users/{user1.id}/edit-profile",
        {"bio": "unauthorized update"},
        content_type="application/json",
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

    # Empty bio
    response = client.patch(
        f"/api/users/{user.id}/edit-profile",
        {"bio": ""},
        content_type="application/json",
        HTTP_AUTHORIZATION=f"Bearer {token}"
    )
    assert response.status_code == 400
    assert response.json()['error'] == 'Bio must be between 1 and 200 characters'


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
        b"fake image content",
        content_type="image/jpeg"
    )

    token = generate_token_test(user.id)

    with patch('cloudinary.uploader.upload') as mock_upload:
        mock_upload.return_value = {
            'secure_url': 'https://res.cloudinary.com/test/image/upload/test',
            'public_id': 'test',
            'resource_type': 'image'
        }

        response = client.post(
            f'/api/users/{user.id}/profile-pic',
            {'profile_pic': test_image},
            HTTP_AUTHORIZATION=f'Bearer {token}',
        )

    assert response.status_code == 200
    response_data = response.json()
    assert response_data['user']['profile_pic'] == 'https://res.cloudinary.com/test/image/upload/test'
    updated_user = User.objects.get(id=user.id)
    assert updated_user.profile_pic is not None
    assert 'cloudinary' in str(updated_user.profile_pic)
