import argparse
from pathlib import Path

import joblib
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from sklearn.model_selection import StratifiedKFold, cross_val_score


PROJECT_ROOT = Path(__file__).resolve().parent.parent
TRAIN_PATH = PROJECT_ROOT / "dataset" / "Training.csv"
TEST_PATH = PROJECT_ROOT / "dataset" / "Testing.csv"
MODEL_PATH = PROJECT_ROOT / "model" / "random_forest_model.pkl"


def load_data() -> tuple[pd.DataFrame, pd.DataFrame]:
    training_data = pd.read_csv(TRAIN_PATH)
    testing_data = pd.read_csv(TEST_PATH)

    training_data = training_data.loc[
        :, ~training_data.columns.str.contains("^Unnamed")
    ]
    testing_data = testing_data.loc[
        :, ~testing_data.columns.str.contains("^Unnamed")
    ]

    return training_data.drop_duplicates(), testing_data


def build_model() -> RandomForestClassifier:
    return RandomForestClassifier(
        n_estimators=200,
        random_state=42,
        max_depth=None,
        n_jobs=-1,
    )


def evaluate_model(
    model: RandomForestClassifier,
    training_data: pd.DataFrame,
    testing_data: pd.DataFrame,
) -> None:
    features = training_data.drop(columns="prognosis")
    labels = training_data["prognosis"]
    test_features = testing_data.drop(columns="prognosis")
    test_labels = testing_data["prognosis"]

    cross_validation = StratifiedKFold(
        n_splits=5,
        shuffle=True,
        random_state=42,
    )
    scores = cross_val_score(
        model,
        features,
        labels,
        cv=cross_validation,
        scoring="accuracy",
        n_jobs=-1,
    )

    model.fit(features, labels)
    predictions = model.predict(test_features)
    test_accuracy = accuracy_score(test_labels, predictions)

    print(f"Deduplicated training rows: {len(training_data)}")
    print(f"Original test split accuracy: {test_accuracy * 100:.2f}%")
    print(
        "Stratified 5-fold cross-validation: "
        f"{scores.mean() * 100:.2f}% "
        f"(std {scores.std() * 100:.2f}%)"
    )
    print(
        "Cross-validation folds:",
        ", ".join(f"{score * 100:.2f}" for score in scores),
    )
    print("\\nClassification report:")
    print(classification_report(test_labels, predictions))
    print("\\nConfusion matrix:")
    print(confusion_matrix(test_labels, predictions))


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Train and evaluate the symptom classification model."
    )
    parser.add_argument(
        "--save",
        action="store_true",
        help="Save the trained model to the configured model path.",
    )
    args = parser.parse_args()

    training_data, testing_data = load_data()
    model = build_model()
    evaluate_model(model, training_data, testing_data)

    if args.save:
        MODEL_PATH.parent.mkdir(parents=True, exist_ok=True)
        joblib.dump(model, MODEL_PATH)
        print(f"Model saved to {MODEL_PATH}")
    else:
        print("Model not saved. Re-run with --save to save it.")


if __name__ == "__main__":
    main()
