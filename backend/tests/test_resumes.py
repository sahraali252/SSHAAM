from unittest.mock import MagicMock

import pytest
from app.routers import resume_router


@pytest.fixture
def storage(monkeypatch):
    mock = MagicMock()
    bucket = mock.storage.from_.return_value
    bucket.create_signed_url.return_value = {
        "signedURL": "https://example.com/resume.pdf"
    }
    monkeypatch.setattr(resume_router, "supabase", mock)
    return bucket


def upload(client, user_id, headers, filename="resume.pdf"):
    return client.post(
        f"/resumes/{user_id}",
        headers=headers["seeker"],
        files={"file": (filename, b"%PDF-1.4 test", "application/pdf")}
    )


def test_upload_resume(client, users, storage, headers):
    user_id = users["seeker"].id
    response = upload(client, user_id, headers)

    assert response.status_code == 200
    assert response.json()["original_filename"] == "resume.pdf"
    storage.upload.assert_called_once()


def test_get_resume(client, users, storage, headers):
    user_id = users["seeker"].id
    assert upload(client, user_id, headers).status_code == 200

    response = client.get(f"/resumes/{user_id}", headers=headers["seeker"])

    assert response.status_code == 200
    assert response.json()["original_filename"] == "resume.pdf"


def test_replace_resume(client, users, storage, headers):
    user_id = users["seeker"].id
    assert upload(client, user_id, headers).status_code == 200

    response = upload(client, user_id, headers, "updated.pdf")

    assert response.status_code == 200
    assert response.json()["original_filename"] == "updated.pdf"
    assert storage.upload.call_count == 2
    storage.remove.assert_called_once()


def test_view_resume(client, users, storage, headers):
    user_id = users["seeker"].id
    assert upload(client, user_id, headers).status_code == 200

    response = client.get(f"/resumes/{user_id}/view", headers=headers["seeker"])

    assert response.status_code == 200
    assert response.json()["url"] == "https://example.com/resume.pdf"


def test_delete_resume(client, users, storage, headers):
    user_id = users["seeker"].id
    assert upload(client, user_id, headers).status_code == 200

    response = client.delete(f"/resumes/{user_id}", headers=headers["seeker"])

    assert response.status_code == 204
    assert client.get(f"/resumes/{user_id}", headers=headers["seeker"]).status_code == 404
    storage.remove.assert_called_once()


def test_reject_non_pdf(client, users, storage, headers):
    user_id = users["seeker"].id
    response = client.post(
        f"/resumes/{user_id}",
        headers=headers["seeker"],
        files={"file": ("resume.txt", b"text", "text/plain")}
    )

    assert response.status_code == 400
    storage.upload.assert_not_called()


def test_reject_oversized_pdf(client, users, storage, headers):
    user_id = users["seeker"].id
    content = b"x" * (5 * 1024 * 1024 + 1)

    response = client.post(
        f"/resumes/{user_id}",
        headers=headers["seeker"],
        files={"file": ("large.pdf", content, "application/pdf")}
    )

    assert response.status_code == 400
    storage.upload.assert_not_called()


def test_missing_resume(client, users, storage, headers):
    user_id = users["seeker"].id

    assert client.get(f"/resumes/{user_id}", headers=headers["seeker"]).status_code == 404
    assert client.get(f"/resumes/{user_id}/view", headers=headers["seeker"]).status_code == 404
    assert client.delete(f"/resumes/{user_id}", headers=headers["seeker"]).status_code == 404


def test_unknown_user(client, storage, headers):
    assert client.get("/resumes/999999", headers=headers["seeker"]).status_code == 403


def test_upload_failure(client, users, storage, headers):
    storage.upload.side_effect = RuntimeError("Storage unavailable")

    response = upload(client, users["seeker"].id, headers)

    assert response.status_code == 500


def test_signed_url_failure(client, users, storage, headers):
    user_id = users["seeker"].id
    assert upload(client, user_id, headers).status_code == 200

    storage.create_signed_url.return_value = {}

    response = client.get(f"/resumes/{user_id}/view", headers=headers["seeker"])

    assert response.status_code == 500


def test_delete_failure(client, users, storage, headers):
    user_id = users["seeker"].id
    assert upload(client, user_id, headers).status_code == 200

    storage.remove.side_effect = RuntimeError("Storage unavailable")

    response = client.delete(f"/resumes/{user_id}", headers=headers["seeker"])

    assert response.status_code == 500
    assert client.get(f"/resumes/{user_id}", headers=headers["seeker"]).status_code == 200


def test_replace_cleanup_failure(client, users, storage, headers):
    user_id = users["seeker"].id
    assert upload(client, user_id, headers).status_code == 200

    storage.remove.side_effect = RuntimeError("Cleanup failed")

    response = upload(client, user_id, headers, "updated.pdf")

    assert response.status_code == 200
    assert response.json()["original_filename"] == "updated.pdf"


def test_resume_upload_requires_authentication(client, users, storage):
    user_id = users["seeker"].id

    response = client.post(
        f"/resumes/{user_id}",
        files={"file": ("resume.pdf", b"%PDF-1.4", "application/pdf")}
    )

    assert response.status_code in (401, 403)
    storage.upload.assert_not_called()


def test_resume_upload_rejects_other_user(client, users, headers, storage):
    user_id = users["seeker"].id

    response = client.post(
        f"/resumes/{user_id}",
        headers=headers["other"],
        files={"file": ("resume.pdf", b"%PDF-1.4", "application/pdf")}
    )

    assert response.status_code == 403
    storage.upload.assert_not_called()


def test_resume_delete_requires_authentication(client, users, storage):
    user_id = users["seeker"].id

    response = client.delete(f"/resumes/{user_id}")

    assert response.status_code in (401, 403)
    storage.remove.assert_not_called()


def test_resume_delete_rejects_other_user(client, users, headers, storage):
    user_id = users["seeker"].id

    response = client.delete(
        f"/resumes/{user_id}",
        headers=headers["other"]
    )

    assert response.status_code == 403
    storage.remove.assert_not_called()


import pytest
from app.models import JobApplication


@pytest.mark.parametrize("suffix", ["", "/view"])
def test_resume_read_requires_auth(client, users, storage, headers, suffix):
    user_id = users["seeker"].id
    assert upload(client, user_id, headers).status_code == 200
    response = client.get(f"/resumes/{user_id}{suffix}")
    assert response.status_code == 401


@pytest.mark.parametrize("suffix", ["", "/view"])
def test_resume_read_denies_other_user(client, users, storage, headers, suffix):
    user_id = users["seeker"].id
    assert upload(client, user_id, headers).status_code == 200
    response = client.get(
        f"/resumes/{user_id}{suffix}",
        headers=headers["other"],
    )
    assert response.status_code == 403


@pytest.mark.parametrize("suffix", ["", "/view"])
def test_resume_read_allows_related_recruiter(
    client, users, storage, headers, database, posting, suffix
):
    user_id = users["seeker"].id
    assert upload(client, user_id, headers).status_code == 200

    database.add(JobApplication(user_id=user_id, job_id=posting.id))
    database.commit()

    response = client.get(
        f"/resumes/{user_id}{suffix}",
        headers=headers["recruiter"],
    )
    assert response.status_code == 200


@pytest.mark.parametrize("suffix", ["", "/view"])
def test_resume_read_denies_unrelated_recruiter(
    client, users, storage, headers, database, posting, suffix
):
    user_id = users["seeker"].id
    assert upload(client, user_id, headers).status_code == 200

    database.add(JobApplication(user_id=user_id, job_id=posting.id))
    database.commit()

    response = client.get(
        f"/resumes/{user_id}{suffix}",
        headers=headers["outsider"],
    )
    assert response.status_code == 403
