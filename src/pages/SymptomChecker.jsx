import { useState } from "react";

export default function SymptomChecker() {
  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    symptoms: "",
    duration: "",
    severity: "",
    conditions: "",
  });

  const [result, setResult] = useState(null);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function analyzeSymptoms(e) {
    e.preventDefault();

    const symptoms = formData.symptoms.toLowerCase();

    let urgency = "Low";
    let doctor = "General Physician";
    let advice = "Take rest, drink fluids, and monitor your symptoms.";

    if (
      symptoms.includes("chest pain") ||
      symptoms.includes("breathing") ||
      symptoms.includes("unconscious") ||
      symptoms.includes("severe bleeding")
    ) {
      urgency = "Emergency";
      doctor = "Emergency Doctor / Cardiologist";
      advice = "Seek immediate medical attention. Do not delay.";
    } else if (
      symptoms.includes("fever") ||
      symptoms.includes("cough") ||
      symptoms.includes("cold")
    ) {
      urgency = "Medium";
      doctor = "General Physician";
      advice = "Drink fluids, rest well, and consult a doctor if fever continues.";
    } else if (
      symptoms.includes("skin") ||
      symptoms.includes("rash") ||
      symptoms.includes("itching")
    ) {
      urgency = "Low";
      doctor = "Dermatologist";
      advice = "Avoid scratching and consult a skin specialist if it spreads.";
    } else if (
      symptoms.includes("eye") ||
      symptoms.includes("vision")
    ) {
      urgency = "Medium";
      doctor = "Ophthalmologist";
      advice = "Avoid rubbing your eyes and consult an eye specialist.";
    } else if (
      symptoms.includes("stomach") ||
      symptoms.includes("vomiting") ||
      symptoms.includes("diarrhea")
    ) {
      urgency = "Medium";
      doctor = "Gastroenterologist";
      advice = "Drink water, avoid spicy food, and consult a doctor if severe.";
    }

    setResult({
      urgency,
      doctor,
      advice,
    });
  }

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">AI Symptom Checker</h2>

      <div className="row">
        <div className="col-md-7">
          <div className="card shadow p-4">
            <form onSubmit={analyzeSymptoms}>
              <div className="mb-3">
                <label className="form-label">Age</label>
                <input
                  type="number"
                  name="age"
                  className="form-control"
                  value={formData.age}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Gender</label>
                <select
                  name="gender"
                  className="form-control"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Symptoms</label>
                <textarea
                  name="symptoms"
                  className="form-control"
                  rows="4"
                  placeholder="Example: fever, headache, cough"
                  value={formData.symptoms}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="mb-3">
                <label className="form-label">Duration</label>
                <input
                  type="text"
                  name="duration"
                  className="form-control"
                  placeholder="Example: 2 days"
                  value={formData.duration}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Severity</label>
                <select
                  name="severity"
                  className="form-control"
                  value={formData.severity}
                  onChange={handleChange}
                >
                  <option value="">Select Severity</option>
                  <option value="mild">Mild</option>
                  <option value="moderate">Moderate</option>
                  <option value="severe">Severe</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Existing Conditions</label>
                <input
                  type="text"
                  name="conditions"
                  className="form-control"
                  placeholder="Example: diabetes, asthma"
                  value={formData.conditions}
                  onChange={handleChange}
                />
              </div>

              <button className="btn btn-primary w-100">
                Analyze Symptoms
              </button>
            </form>
          </div>
        </div>

        <div className="col-md-5">
          {result && (
            <div className="card shadow p-4">
              <h4>Analysis Result</h4>

              <p>
                <strong>Urgency Level:</strong> {result.urgency}
              </p>

              <p>
                <strong>Recommended Doctor:</strong> {result.doctor}
              </p>

              <p>
                <strong>Advice:</strong> {result.advice}
              </p>

              <div className="alert alert-warning">
                This is not a medical diagnosis. Please consult a qualified doctor.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}