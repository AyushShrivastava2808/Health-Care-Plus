# Health Care Plus

Health Care Plus is an educational symptom assessment built with Flask, scikit-learn, and vanilla HTML, CSS, and JavaScript. Flask serves the frontend and prediction API from one process.

This project is not a medical product and does not diagnose conditions.

## Key features

- Interactive SVG body map with selectable body regions
- Symptom categories and normalized search
- Multiple symptom selection with removable chips
- Clear-all and assessment actions
- Real Flask prediction API and disease information
- Model match report, weak-match guidance, and urgent-symptom notice
- Responsive desktop and mobile layouts

## Technology stack

- Backend: Flask, pandas, joblib, scikit-learn
- Frontend: HTML, CSS, JavaScript modules
- Model: Random Forest saved as `model/random_forest_model.pkl`
- Tests: pytest

## Architecture

The backend uses an app factory, route blueprint, validation module, model service, and disease-information service. The frontend is static and organized by responsibility:

- `frontend/js/` contains API, state, orchestration, shared DOM helpers, constants, and renderers
- `frontend/css/` contains the single stylesheet
- `frontend/data/` contains the symptom-to-body-area mapping

There is no database, authentication, frontend build step, or separate frontend server.

## Project structure

```text
Health-Care-Plus/
├── backend/
│   ├── __init__.py
│   ├── app.py
│   ├── app_factory.py
│   ├── config.py
│   ├── routes.py
│   ├── validation.py
│   ├── train_model.py
│   ├── requirements.txt
│   ├── requirements-dev.txt
│   └── services/
│       ├── __init__.py
│       ├── model_service.py
│       └── disease_info_service.py
├── data/
│   └── disease_info.csv
├── dataset/
│   ├── Training.csv
│   └── Testing.csv
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── data/
│   │   └── symptom_groups.json
│   └── js/
│       ├── api.js
│       ├── constants.js
│       ├── dom.js
│       ├── main.js
│       ├── state.js
│       └── renderers/
│           ├── body_map.js
│           ├── report.js
│           ├── status.js
│           └── symptom_picker.js
├── model/
│   └── random_forest_model.pkl
├── tests/
│   └── test_app.py
├── .gitignore
└── README.md
```

### Backend modules

- `app.py` starts the Flask application.
- `app_factory.py` creates and configures the application.
- `config.py` stores environment-based settings and project paths.
- `routes.py` defines the frontend and prediction endpoints.
- `validation.py` validates incoming symptom selections.
- `services/model_service.py` loads the model and generates predictions.
- `services/disease_info_service.py` retrieves condition information.
- `train_model.py` trains and evaluates the Random Forest model.

### Frontend modules

- `api.js` contains requests to the Flask endpoints and symptom data.
- `constants.js` defines category details, body-map shapes and emergency symptoms.
- `dom.js` centralizes DOM references and element helpers.
- `state.js` manages selected symptoms and assessment state.
- `main.js` coordinates application events and rendering.
- `renderers/` contains focused UI rendering modules.
- `data/symptom_groups.json` maps model symptoms to interface categories.

## Setup

Run these commands from the project directory.

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r backend/requirements.txt
python -m backend.app
```

Open `http://127.0.0.1:5000`. Flask serves both the frontend and API, so no separate frontend startup command is required.

The default host is `127.0.0.1`, port is `5000`, and debug mode is off. Override settings in the shell when needed:

```powershell
$env:FLASK_HOST="127.0.0.1"
$env:FLASK_PORT="5000"
$env:FLASK_DEBUG="1"
```

No `.env` file is required.

## Development scripts

Install development tools and tests:

```powershell
python -m pip install -r backend/requirements-dev.txt
```

Run tests:

```powershell
python -m pytest tests/test_app.py -q
```

Format Python:

```powershell
python -m black backend tests
```

Evaluate the model without saving:

```powershell
python -m backend.train_model
```

Save a newly trained model only when explicitly requested:

```powershell
python -m backend.train_model --save
```

## API reference

### `GET /`

Serves the frontend.

### `GET /symptoms`

Returns 131 symptom options. Each option contains `{ "id": "...", "label": "..." }`.

### `POST /predict`

Request:

```json
{"symptoms": ["high_fever"]}
```

The response contains `status`, `predicted_disease`, `top_predictions`, `selected_symptoms`, `disease_information`, and `disclaimer`. Invalid input returns HTTP 400 with a clear error.

## Honest model evaluation

The current model file is `model/random_forest_model.pkl`, saved with scikit-learn 1.7.2.

Training.csv contains 4920 rows but only 304 unique rows after exact duplicate removal. Testing.csv contains 42 rows, and 41 of those rows also appear in Training.csv.

The old test score is 97.62%, but it is not meaningful because the test rows overlap the training data. Stratified 5-fold cross-validation on the deduplicated training rows measured 100.00% mean accuracy with a 0.00% standard deviation. These results do not establish real-world accuracy.

## Limitations

- The model uses a limited educational dataset.
- The test split is heavily overlapping and cannot measure generalization.
- Model match scores are not probabilities of having a disease.
- The tool may miss symptoms or return weak or incorrect matches.

## Disclaimer

This tool is for education and information only. It is not a substitute for professional medical diagnosis, treatment, or advice. For urgent symptoms, seek emergency care now. In India, call 112.

## Author

Ayush Shrivastava

Developed at Krishna Path Incubation Society (TBI-KIET), AI Club, KIET.
