import { useState } from "react";

export default function Reports() {
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState("");

  function handleFileChange(e) {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setSummary("");
  }

  function summarizeReport() {
    if (!file) {
      alert("Please upload a report first.");
      return;
    }

    setSummary(
      "Report uploaded successfully. AI report summarization will be added in the next phase."
    );
  }

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Medical Report Summarizer</h2>

      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "650px" }}>
        <div className="mb-3">
          <label className="form-label">Upload Report</label>
          <input
            type="file"
            className="form-control"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileChange}
          />
        </div>

        {file && (
          <div className="alert alert-info">
            <strong>Selected File:</strong> {file.name}
          </div>
        )}

        <button className="btn btn-primary w-100" onClick={summarizeReport}>
          Summarize Report
        </button>

        {summary && (
          <div className="alert alert-success mt-4">
            {summary}
          </div>
        )}
      </div>
    </div>
  );
}