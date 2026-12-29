# Patient Management System

A web-based Patient Management System built using Python FastAPI, HTML, CSS, JavaScript, and JSON.

## Features

- View all patient records.
- Add new patients.
- Update existing patient details.
- Delete patient records.
- Calculate BMI automatically.
- REST API integration using FastAPI.

## Technologies Used

- Python
- FastAPI
- HTML5
- CSS3
- JavaScript
- JSON

## API Methods

| Method | Purpose |
|---|---|
| GET | Retrieve patient records |
| POST | Create a new patient |
| PUT | Update patient details |
| DELETE | Delete a patient |

## Project Structure

```text
Patient-Management-System/
│
├── trial.py
├── patients.json
├── index.html
├── script.js
└── style.css
```

## How to Run

1. Install Python.
2. Install FastAPI and Uvicorn:

```bash
pip install fastapi uvicorn
```

3. Start the backend:

```bash
uvicorn trial:app --reload
```

4. Open the frontend using your local web server.

## Author

Deepanshu Chauhan
