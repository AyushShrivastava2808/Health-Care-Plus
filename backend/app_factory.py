from flask import Flask

from backend.config import Config
from backend.routes import register_routes
from backend.services.disease_info_service import DiseaseInfoService
from backend.services.model_service import ModelService


def create_app(test_config=None):
    app = Flask(
        __name__,
        static_folder=str(Config.FRONTEND_DIR),
        static_url_path="",
    )
    app.config.from_object(Config)
    if test_config:
        app.config.update(test_config)

    app.extensions["model_service"] = ModelService(app.config["MODEL_PATH"])
    app.extensions["disease_info_service"] = DiseaseInfoService(
        app.config["DISEASE_INFO_PATH"]
    )
    register_routes(app)
    return app
