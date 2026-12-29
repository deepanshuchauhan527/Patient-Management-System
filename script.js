async function loadPatients() {
const patientList = document.getElementById("patient-list");

try {
    const response = await fetch("http://127.0.0.1:8000/view");

    if (!response.ok) {
        throw new Error("Could not load patients");
    }

    const data = await response.json();
    const patients = data;

    document.getElementById("total-patients").textContent =
        Object.keys(patients).length;

    patientList.innerHTML = "";

    for (const [id, patient] of Object.entries(patients)) {
        const card = document.createElement("div");
        card.className = "card";

        const name = document.createElement("h3");
        name.textContent = patient.name ?? "N/A";
        card.appendChild(name);

        const details = [
            ["Patient ID", id],
            ["City", patient.city],
            ["Age", patient.age],
            ["Gender", patient.gender],
            ["Height", patient.height],
            ["Weight", patient.weight],
            ["Disease", patient.disease]
        ];

        for (const [label, value] of details) {
            const p = document.createElement("p");
            p.textContent = `${label}: ${value ?? "N/A"}`;
            card.appendChild(p);
        }

        patientList.appendChild(card);
    }
} catch (error) {
    console.error(error);
    patientList.textContent =
        "Patients load nahi hue. FastAPI server check karo.";
}

}

function showPatientForm() {
document.getElementById("patient-form").style.display = "block";
}

document.getElementById("add-patient-form").addEventListener("submit", async function (event) {
event.preventDefault();

const message = document.getElementById("form-message");
message.textContent = "Saving patient...";

const patientId = document.getElementById("patient-id").value.trim();
const name = document.getElementById("patient-name").value.trim();
const city = document.getElementById("patient-dist").value.trim();
const height = Number(document.getElementById("patient-height").value);
const weight = Number(document.getElementById("patient-weight").value);
const disease = document.getElementById("patient-disease").value.trim();

if (!patientId || !name || !city || height <= 0 || weight <= 0) {
    message.textContent = "Please enter valid patient details.";
    return;
}

const patientData = {
    id: patientId,
    name: name,
    city: city,
    age: Number(document.getElementById("patient-age").value),
    gender: document.getElementById("patient-gender").value,
    height: height,
    weight: weight,
    disease: disease
};

try {
    const response = await fetch("http://127.0.0.1:8000/creat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(patientData)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(JSON.stringify(result));
    }

    message.textContent = "Patient saved successfully!";
    document.getElementById("add-patient-form").reset();

    await loadPatients();
} catch (error) {
    console.error("Save error:", error);
    message.textContent = "Error: " + error.message;
}

});

loadPatients();
