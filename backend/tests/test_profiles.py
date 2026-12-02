from app.models import ProfessionalProfile


def test_create_profile(client, users, headers):
    user_id = users["seeker"].id

    data = {
        "headline": "Software Engineering Student",
        "location": "Montreal",
        "bio": "Looking for an internship",
        "skills": "Python, Java",
        "education": "Concordia University",
        "experience": "Software development"
    }

    response = client.put(f"/profiles/{user_id}", headers=headers["seeker"], json=data)

    assert response.status_code == 200
    assert response.json()["user_id"] == user_id

    for field, value in data.items():
        assert response.json()[field] == value


def test_get_profile(client, users, headers):
    user_id = users["seeker"].id

    client.put(
        f"/profiles/{user_id}",
        headers=headers["seeker"],
        json={"headline": "Developer"}
    )

    response = client.get(f"/profiles/{user_id}")

    assert response.status_code == 200
    assert response.json()["headline"] == "Developer"


def test_update_profile(client, users, database, headers):
    user_id = users["seeker"].id

    first = client.put(
        f"/profiles/{user_id}",
        headers=headers["seeker"],
        json={"headline": "Student"}
    )

    updated = client.put(
        f"/profiles/{user_id}",
        headers=headers["seeker"],
        json={"headline": "Developer", "skills": "Python"}
    )

    assert updated.status_code == 200
    assert updated.json()["headline"] == "Developer"
    assert updated.json()["skills"] == "Python"
    assert updated.json()["id"] == first.json()["id"]

    count = database.query(ProfessionalProfile).filter_by(
        user_id=user_id
    ).count()

    assert count == 1


def test_default_profile_fields(client, users, headers):
    user_id = users["seeker"].id

    response = client.put(f"/profiles/{user_id}", headers=headers["seeker"], json={})

    assert response.status_code == 200

    for field in ["headline", "location", "bio",
                  "skills", "education", "experience"]:
        assert response.json()[field] == ""


def test_missing_profile(client, users):
    user_id = users["seeker"].id

    response = client.get(f"/profiles/{user_id}")

    assert response.status_code == 404


def test_nonexistent_user(client, headers):
    response = client.put(
        "/profiles/999999",
        headers=headers["seeker"],
        json={"headline": "Developer"}
    )

    assert response.status_code == 403


def test_profiles_stored_separately(client, users, headers):
    first_id = users["seeker"].id
    second_id = users["other"].id

    client.put(
        f"/profiles/{first_id}",
        headers=headers["seeker"],
        json={"headline": "Developer"}
    )

    client.put(
        f"/profiles/{second_id}",
        headers=headers["other"],
        json={"headline": "Designer"}
    )

    first = client.get(f"/profiles/{first_id}")
    second = client.get(f"/profiles/{second_id}")

    assert first.json()["headline"] == "Developer"
    assert second.json()["headline"] == "Designer"


def test_profile_update_requires_authentication(client, users):
    user_id = users["seeker"].id

    response = client.put(
        f"/profiles/{user_id}",
        json={"headline": "Unauthorized update"}
    )

    assert response.status_code in (401, 403)


def test_profile_update_rejects_other_user(client, users, headers):
    user_id = users["seeker"].id

    response = client.put(
        f"/profiles/{user_id}",
        headers=headers["other"],
        json={"headline": "Unauthorized modification"}
    )

    assert response.status_code == 403
