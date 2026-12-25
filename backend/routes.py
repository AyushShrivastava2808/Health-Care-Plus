import logging
import re

from flask import Blueprint, current_app, jsonify, request, send_from_directory

from backend.validation import ValidationError, validate_symptoms


api = Blueprint("api", __name__)


def get_model_service():
    return current_app.extensions["model_service"]


def get_disease_info_service():
    return current_app.extensions["disease_info_service"]


def format_symptom_label(symptom):
    label = re.sub(r"\s+", " ", str(symptom).replace("_", " ").strip())
    return label.replace(".1", "").title()


@api.get("/symptoms")
def get_symptoms():
    model_service = get_model_service()
    options = [
        {
            "id": symptom,
            "label": format_symptom_label(symptom),
        }
        for symptom in model_service.feature_names
        if symptom != "fluid_overload"
    ]
    return jsonify({"symptoms": options, "count": len(options)})


@api.post("/predict")
def predict():
    model_service = get_model_service()
    try:
        selected_symptoms = validate_symptoms(
            request.get_json(silent=True),
            set(model_service.feature_names),
        )
        result = model_service.predict(selected_symptoms)
        disease_information = get_disease_info_service().get(result["prediction"])
        return jsonify(
            {
                "status": "success",
                "predicted_disease": result["prediction"],
                "top_predictions": result["top_predictions"],
                "selected_symptoms": result["selected_symptoms"],
                "disease_information": disease_information,
                "disclaimer": "This tool is for educational and informational purposes only. It is not a substitute for professional medical diagnosis, treatment, or advice.",
            }
        )
    except ValidationError as error:
        return jsonify({"status": "error", "message": str(error)}), 400
    except Exception:
        logging.exception("Prediction failed")
        return (
            jsonify(
                {
                    "status": "error",
                    "message": "Unable to process the prediction.",
                }
            ),
            500,
        )


def register_routes(app):
    app.register_blueprint(api)

    @app.get("/")
    def index():
        return send_from_directory(app.config["FRONTEND_DIR"], "index.html")
