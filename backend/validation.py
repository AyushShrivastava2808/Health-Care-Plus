class ValidationError(Exception):
    pass


def validate_symptoms(payload, known_symptoms):
    if not isinstance(payload, dict):
        raise ValidationError("Request body must be a JSON object.")

    symptoms = payload.get("symptoms")
    if not isinstance(symptoms, list):
        raise ValidationError('"symptoms" must be a list.')
    if not symptoms:
        raise ValidationError('"symptoms" must contain at least one symptom.')
    if any(not isinstance(symptom, str) for symptom in symptoms):
        raise ValidationError("Every symptom must be a string.")

    unique_symptoms = list(dict.fromkeys(symptoms))
    unknown = [symptom for symptom in unique_symptoms if symptom not in known_symptoms]
    if unknown:
        raise ValidationError(f"Unknown symptom: {unknown[0]}")
    return unique_symptoms
