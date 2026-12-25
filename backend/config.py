import os
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parent.parent


class Config:
    DEBUG = os.getenv("FLASK_DEBUG", "0").lower() in {"1", "true", "yes"}
    HOST = os.getenv("FLASK_HOST", "127.0.0.1")
    PORT = int(os.getenv("FLASK_PORT", "5000"))
    MODEL_PATH = PROJECT_ROOT / "model" / "random_forest_model.pkl"
    DISEASE_INFO_PATH = PROJECT_ROOT / "data" / "disease_info.csv"
    FRONTEND_DIR = PROJECT_ROOT / "frontend"
