import joblib
import pandas as pd


class ModelService:
    def __init__(self, model_path):
        self.model = joblib.load(model_path)
        self.feature_names = self.model.feature_names_in_.tolist()
        self.class_names = self.model.classes_.tolist()

    def predict(self, selected_symptoms):
        input_data = pd.DataFrame(0, index=[0], columns=self.feature_names)
        for symptom in selected_symptoms:
            input_data.loc[0, symptom] = 1

        prediction = str(self.model.predict(input_data)[0])
        probabilities = self.model.predict_proba(input_data)[0]
        predictions = sorted(
            zip(self.class_names, probabilities),
            key=lambda item: item[1],
            reverse=True,
        )
        top_predictions = [
            {"disease": disease, "score": round(float(score) * 100, 2)}
            for disease, score in predictions[:3]
        ]
        return {
            "prediction": prediction,
            "top_predictions": top_predictions,
            "selected_symptoms": selected_symptoms,
        }
