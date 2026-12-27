import StudentCard from "./StudentCard";

function StudentList({ students, onViewDetails }) {
  return (
    <div className="student-list">
      <h2>Student Records</h2>

      <div className="student-container">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </div>
  );
}

export default StudentList;
