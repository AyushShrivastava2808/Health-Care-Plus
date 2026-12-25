import re

import pandas as pd


def normalize_key(value):
    return re.sub(r"[^a-z0-9]", "", str(value).strip().lower())


def format_disease_label(disease):
    overrides = {
        "diabetes": "Diabetes",
        "hypertension": "Hypertension",
        "peptic ulcer diseae": "Peptic ulcer disease",
        "varicoseveins": "Varicose veins",
    }
    clean = re.sub(r"\s+", " ", str(disease).strip())
    return overrides.get(normalize_key(clean), clean)


class DiseaseInfoService:
    def __init__(self, csv_path):
        disease_data = pd.read_csv(csv_path)
        self.information = {
            normalize_key(row["disease"]): {
                "display_name": format_disease_label(row["disease"]),
                "description": row["description"],
                "precautions": row["precautions"],
                "recommended_specialist": row["recommended_specialist"],
            }
            for _, row in disease_data.iterrows()
        }

    def get(self, disease):
        return self.information.get(normalize_key(disease), {})
