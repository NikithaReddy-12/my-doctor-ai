import { useState } from "react";

export default function Doctors() {
  const doctors = [
    {
      name: "Dr. Anjali Rao",
      specialization: "General Physician",
      experience: "8 years",
      contact: "9876543210",
    },
    {
      name: "Dr. Kiran Mehta",
      specialization: "Cardiologist",
      experience: "12 years",
      contact: "9876543211",
    },
    {
      name: "Dr. Sneha Reddy",
      specialization: "Dermatologist",
      experience: "6 years",
      contact: "9876543212",
    },
    {
      name: "Dr. Arjun Kumar",
      specialization: "Ophthalmologist",
      experience: "10 years",
      contact: "9876543213",
    },
    {
      name: "Dr. Priya Sharma",
      specialization: "Gastroenterologist",
      experience: "9 years",
      contact: "9876543214",
    },
  ];

  const [search, setSearch] = useState("");

  const filteredDoctors = doctors.filter((doctor) =>
    doctor.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Doctor Directory</h2>

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search by specialization: cardiologist, dermatologist..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="row">
        {filteredDoctors.map((doctor, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card shadow h-100 p-3">
              <h5>{doctor.name}</h5>

              <p>
                <strong>Specialization:</strong> {doctor.specialization}
              </p>

              <p>
                <strong>Experience:</strong> {doctor.experience}
              </p>

              <p>
                <strong>Contact:</strong> {doctor.contact}
              </p>

              <button className="btn btn-primary">
                Book Appointment
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}