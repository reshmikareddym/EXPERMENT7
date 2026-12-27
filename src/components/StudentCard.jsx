function StudentCard({ student, onViewDetails }) {
  return (
    <div className="student-card">
      <h3>{student.name}</h3>

      <p>Register No: {student.registerNo}</p>
      <p>Department: {student.department}</p>
      <p>CGPA: {student.cgpa}</p>
      <p>Status: {student.status}</p>

      <button onClick={() => onViewDetails(student)}>
        View Details
      </button>
    </div>
  );
}

export default StudentCard;