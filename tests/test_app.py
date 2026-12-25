import json
from pathlib import Path

import pytest

from backend.app_factory import create_app


@pytest.fixture()
def app():
    return create_app({"TESTING": True})


@pytest.fixture()
def client(app):
    return app.test_client()


def test_root_serves_frontend(client):
    response = client.get("/")
    assert response.status_code == 200
    assert b"Health Care Plus" in response.data


def test_frontend_assets_are_served(client):
    for path in (
        "/css/style.css",
        "/js/main.js",
        "/data/symptom_groups.json",
    ):
        response = client.get(path)
        assert response.status_code == 200


def test_symptoms_endpoint(client):
    response = client.get("/symptoms")
    assert response.status_code == 200
    payload = response.json
    assert payload["count"] == len(payload["symptoms"])
    assert payload["count"] == 131
    assert all(set(option) == {"id", "label"} for option in payload["symptoms"])
    assert "fluid_overload" not in {option["id"] for option in payload["symptoms"]}
    assert "fluid_overload.1" in {option["id"] for option in payload["symptoms"]}


def test_predict_endpoint(client):
    response = client.post("/predict", json={"symptoms": ["high_fever"]})
    assert response.status_code == 200
    payload = response.json
    assert payload["status"] == "success"
    assert payload["selected_symptoms"] == ["high_fever"]
    assert "model_accuracy" not in payload
    assert len(payload["top_predictions"]) == 3
    assert payload["disease_information"]["description"]


@pytest.mark.parametrize(
    ("payload", "message"),
    [
        (None, "Request body must be a JSON object."),
        ([], "Request body must be a JSON object."),
        ({}, '"symptoms" must be a list.'),
        ({"symptoms": []}, '"symptoms" must contain at least one symptom.'),
        (
            {"symptoms": ["high_fever", 42]},
            "Every symptom must be a string.",
        ),
        (
            {"symptoms": ["not_a_symptom"]},
            "Unknown symptom: not_a_symptom",
        ),
    ],
)
def test_invalid_prediction_requests(client, payload, message):
    response = client.post("/predict", json=payload)
    assert response.status_code == 400
    assert response.json["message"] == message


def test_duplicate_symptoms_are_removed(client):
    response = client.post(
        "/predict",
        json={"symptoms": ["high_fever", "high_fever"]},
    )
    assert response.status_code == 200
    assert response.json["selected_symptoms"] == ["high_fever"]


def test_all_model_classes_have_disease_information(app):
    model_service = app.extensions["model_service"]
    disease_info_service = app.extensions["disease_info_service"]
    assert len(model_service.class_names) == 41
    for disease in model_service.class_names:
        assert disease_info_service.get(disease)


def test_symptom_groups_cover_every_feature_exactly_once(app):
    model_service = app.extensions["model_service"]
    grouping_path = Path(app.config["FRONTEND_DIR"]) / "data" / "symptom_groups.json"
    grouping = json.loads(grouping_path.read_text(encoding="utf-8"))
    grouped_symptoms = [
        symptom for symptoms in grouping.values() for symptom in symptoms
    ]
    feature_names = [
        symptom
        for symptom in model_service.feature_names
        if symptom != "fluid_overload"
    ]

    assert len(grouped_symptoms) == len(set(grouped_symptoms))
    assert set(grouped_symptoms) == set(feature_names)
