from unittest.mock import AsyncMock, MagicMock

import pytest
from app.routers import jobs_router


@pytest.fixture
def mock_jobs(monkeypatch):
    jobs = [
        {
            "title": "Software Developer",
            "locationRestrictions": ["Canada"],
            "categories": ["Software Engineering"]
        },
        {
            "title": "Designer",
            "locationRestrictions": ["France"],
            "categories": ["Design"]
        },
        {
            "title": "Backend Developer",
            "locationRestrictions": ["Canada"],
            "categories": ["Backend Engineering"]
        },
        {
            "title": "Remote Intern",
            "locationRestrictions": None,
            "categories": None
        }
    ]

    response = MagicMock()
    response.json.return_value = {"jobs": jobs}

    api = AsyncMock()
    api.get.return_value = response

    context = MagicMock()
    context.__aenter__ = AsyncMock(return_value=api)
    context.__aexit__ = AsyncMock(return_value=False)

    monkeypatch.setattr(
        jobs_router.httpx,
        "AsyncClient",
        lambda *args, **kwargs: context
    )

    return api


def test_get_all_jobs(client, mock_jobs):
    response = client.get("/jobs/")

    assert response.status_code == 200
    assert response.json()["totalCount"] == 4


def test_keyword_search(client, mock_jobs):
    response = client.get("/jobs/", params={"keyword": "Developer"})

    assert response.status_code == 200
    params = mock_jobs.get.call_args.kwargs["params"]
    assert params["q"] == "Developer"


def test_location_filter(client, mock_jobs):
    response = client.get("/jobs/", params={"location": "Canada"})

    assert response.status_code == 200
    assert response.json()["totalCount"] == 2


def test_location_case_insensitive(client, mock_jobs):
    response = client.get("/jobs/", params={"location": "canada"})

    assert response.status_code == 200
    assert response.json()["totalCount"] == 2


def test_category_filter(client, mock_jobs):
    response = client.get(
        "/jobs/", params={"category": "Engineering"}
    )

    assert response.status_code == 200
    assert response.json()["totalCount"] == 2


def test_keyword_and_category(client, mock_jobs):
    response = client.get(
        "/jobs/",
        params={"keyword": "Developer", "category": "Backend"}
    )

    assert response.status_code == 200
    assert response.json()["totalCount"] == 1

    params = mock_jobs.get.call_args.kwargs["params"]
    assert params["q"] == "Developer Backend"


def test_combined_filters(client, mock_jobs):
    response = client.get(
        "/jobs/",
        params={"location": "Canada", "category": "Backend"}
    )

    assert response.status_code == 200
    assert response.json()["totalCount"] == 1
    assert response.json()["jobs"][0]["title"] == "Backend Developer"


def test_no_matching_jobs(client, mock_jobs):
    response = client.get(
        "/jobs/", params={"location": "Japan"}
    )

    assert response.status_code == 200
    assert response.json()["jobs"] == []
    assert response.json()["totalCount"] == 0


def test_external_api_failure(client, mock_jobs):
    mock_jobs.get.side_effect = RuntimeError("API unavailable")

    response = client.get("/jobs/")

    assert response.status_code == 500
    assert "Unable to retrieve jobs" in response.json()["detail"]
