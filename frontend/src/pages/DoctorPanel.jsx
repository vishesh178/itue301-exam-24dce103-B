export default function DoctorPanel() {
  return (
    <section className="card">
      <h1>Doctor Panel</h1>
      <p className="subtitle">
        Manage clinic consultations and update patient appointment statuses
        (booked → checked-in → in-consultation → completed).
      </p>
      <div className="placeholder-box">
        Status update queue &amp; doctor availability controls.
      </div>
    </section>
  );
}
