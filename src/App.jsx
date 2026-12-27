
import { useState } from "react";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import StudentDetails from "./components/StudentDetails";
import Modal from "./components/Modal";
import students from "./students";
import "./App.css";

function App() {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const averageCGPA =
    students.reduce((total, student) => total + student.cgpa, 0) /
    students.length;

  const excellentCount = students.filter(
    (student) => student.status === "Excellent"
  ).length;

  function handleViewDetails(student) {
    setSelectedStudent(student);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
    setSelectedStudent(null);
  }

  return (
    <div>
      <Header />

      <div className="summary">
        <div className="summary-card">
          <h3>Total Students</h3>
          <p>{students.length}</p>
        </div>

        <div className="summary-card">
          <h3>Average CGPA</h3>
          <p>{averageCGPA.toFixed(2)}</p>
        </div>

        <div className="summary-card">
          <h3>Excellent Students</h3>
          <p>{excellentCount}</p>
        </div>
      </div>

      <StudentList
        students={students}
        onViewDetails={handleViewDetails}
      />

      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        {selectedStudent && (
          <StudentDetails student={selectedStudent} />
        )}
      </Modal>
    </div>
  );
}

export default App;
