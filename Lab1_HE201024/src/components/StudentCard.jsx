function StudentCard({ student, isOnline, onToggleStatus }) {
  const { avatar, fullName, studentId, className, subject, hobbies } = student;

  return (
    <div className="student-info">
      <div className="student-header">
        <div className="avatar-wrapper">
          <img src={avatar} alt={fullName} className="avatar" />
          <span
            className={`badge ${isOnline ? "bg-success" : "bg-danger"} avatar-status`}
          >
            {isOnline ? "Online" : "Offline"}
          </span>
        </div>

        <div className="student-header-info">
          <h2>{fullName}</h2>
          <p>Student Profile Card</p>
          <p>
            <strong>Student ID:</strong> {studentId}
          </p>
        </div>
      </div>

      <p>
        <strong>Infomation</strong>
      </p>
      <p className="muted-text">
        Ngo Bach Thang - class BL5_FER202 subject FER202
      </p>
      <p>
        <strong>Class:</strong> {className}
      </p>
      <p>
        <strong>Subject:</strong> {subject}
      </p>

      <h3>Hobbies</h3>
      <ul className="hobby-list">
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>

      <p>
        <strong>Curent Student Status:</strong>
      </p>
      <p className="status-line">
        <strong>{isOnline ? "Online" : "Offline"}</strong>{" "}
        <span className="muted-text">
          -{" "}
          {isOnline
            ? "Student is available now"
            : "Student is not available now"}
        </span>
      </p>
      <button type="button" onClick={onToggleStatus}>
        {isOnline ? "Switch to Offline" : "Switch to Online"}
      </button>
    </div>
  );
}

export default StudentCard;
