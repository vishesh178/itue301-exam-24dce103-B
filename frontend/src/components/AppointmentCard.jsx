const STATUS_COLOR_MAP = {
  booked: { bg: '#dbeafe', text: '#1d4ed8', border: '#93c5fd' },
  'checked-in': { bg: '#ccfbf1', text: '#0f766e', border: '#5eead4' },
  'in-consultation': { bg: '#ffedd5', text: '#c2410c', border: '#fdba74' },
  completed: { bg: '#dcfce7', text: '#15803d', border: '#86efac' },
  cancelled: { bg: '#f3f4f6', text: '#4b5563', border: '#d1d5db' },
};

function formatDateDDMMYYYY(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const yyyy = d.getUTCFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export default function AppointmentCard({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel,
}) {
  const colors = STATUS_COLOR_MAP[status] || STATUS_COLOR_MAP.cancelled;

  return (
    <article className="appointment-card">
      <div className="appointment-card-header">
        <div>
          <span className="appointment-no">{appointmentNo}</span>
          {visitType === 'video' && <span className="video-tag">VIDEO</span>}
        </div>
        <span
          className="status-pill"
          style={{
            backgroundColor: colors.bg,
            color: colors.text,
            borderColor: colors.border,
          }}
        >
          {status}
        </span>
      </div>

      <h3 className="appointment-doctor">{doctorName}</h3>

      <div className="appointment-meta">
        <span>Date: {formatDateDDMMYYYY(date)}</span>
        <span>Time: {timeSlot}</span>
        <span>Type: {visitType}</span>
        <span>Fee: ₹{fee}</span>
      </div>

      {status === 'booked' && (
        <div className="appointment-actions">
          <button
            type="button"
            className="btn-cancel"
            onClick={() => onCancel(appointmentNo)}
          >
            Cancel
          </button>
        </div>
      )}
    </article>
  );
}
