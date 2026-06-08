import { useState } from "react";

export default function PrescriptionOCR() {
  const [file, setFile] = useState(null);
  const [extractedText, setExtractedText] = useState("");

  function handleFileChange(e) {
    setFile(e.target.files[0]);
    setExtractedText("");
  }

  function extractPrescription() {
    if (!file) {
      alert("Please upload a prescription image first.");
      return;
    }

    setExtractedText(
      "Prescription image uploaded successfully. OCR extraction will be added in the next phase."
    );
  }

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Prescription OCR</h2>

      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "650px" }}>
        <div className="mb-3">
          <label className="form-label">Upload Prescription Image</label>
          <input
            type="file"
            className="form-control"
            accept=".jpg,.jpeg,.png"
            onChange={handleFileChange}
          />
        </div>

        {file && (
          <div className="alert alert-info">
            <strong>Selected File:</strong> {file.name}
          </div>
        )}

        <button className="btn btn-primary w-100" onClick={extractPrescription}>
          Extract Prescription
        </button>

        {extractedText && (
          <div className="alert alert-success mt-4">
            {extractedText}
          </div>
        )}
      </div>
    </div>
  );
}