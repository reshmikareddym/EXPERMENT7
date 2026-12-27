function StudentDetails({ student }) {
  return (
    <div>
      <h2 id="student-details-title">{student.name}</h2>
      <p>Register Number: {student.registerNo}</p>
      <p>Department: {student.department}</p>
      <p>CGPA: {student.cgpa}</p>
      <p>Academic Status: {student.status}</p>
    </div>
  );
}

export default StudentDetails;