export default function Home() {
  return (
    <div className="container mt-5">

      <div className="row align-items-center">

        <div className="col-md-6">
          <h1 className="display-4 fw-bold">
            My Doctor AI
          </h1>

          <p className="lead">
            AI-powered medical assistant for symptom analysis,
            report summarization, prescription OCR, and health guidance.
          </p>

          <button className="btn btn-primary me-2">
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
            className="img-fluid rounded"
          />
        </div>

      </div>

    </div>
  );
}