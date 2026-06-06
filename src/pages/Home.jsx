export default function Home() {
  return (
    <div>

      {/* Hero Section */}
      <div className="container py-5">

        <div className="row align-items-center">

          <div className="col-md-6">
            <h1 className="display-4 fw-bold">
              My Doctor AI
            </h1>

            <p className="lead">
              AI-powered medical assistant for symptom
              analysis, report summarization,
              prescription OCR and health guidance.
            </p>

            <button className="btn btn-primary me-3">
              Check Symptoms
            </button>

            <button className="btn btn-outline-primary">
              Upload Report
            </button>
          </div>

          <div className="col-md-6">
            <img
              src="https://images.pexels.com/photos/8460372/pexels-photo-8460372.jpeg"
              alt="Doctor"
              className="img-fluid rounded shadow"
            />
          </div>

        </div>

      </div>

      {/* Features Section */}
      <div className="container py-5">

        <h2 className="text-center mb-4">
          Features
        </h2>

        <div className="row">

          <div className="col-md-3">
            <div className="card shadow p-3">
              <h5>Symptom Analysis</h5>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow p-3">
              <h5>Medical Reports</h5>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow p-3">
              <h5>Prescription OCR</h5>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow p-3">
              <h5>Health Chatbot</h5>
            </div>
          </div>

        </div>

      </div>

      {/* Emergency Banner */}
      <div className="container mb-5">

        <div className="alert alert-danger">

          <h4>
            ⚠ Emergency Warning
          </h4>

          <p>
            Chest pain, breathing difficulty,
            unconsciousness or severe bleeding
            require immediate medical attention.
          </p>

        </div>

      </div>

    </div>
  );
}