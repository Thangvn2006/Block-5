import { useState } from "react";
import { Alert, Col, Container, Form, Row } from "react-bootstrap";
import students from "../data/student";
import StudentCard from "../components/StudentCard";

function Students() {
  const [search, setSearch] = useState("");
  const [major, setMajor] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const filtered = students.filter((s) => s.name.toLowerCase().includes(search.toLowerCase())).filter((s) => major === "All" || s.major === major);
  let displayed = [...filtered];
  if (sortOrder === "asc") {
    displayed.sort((a, b) => a.gpa - b.gpa);
  } else if (sortOrder === "desc") {
    displayed.sort((a, b) => b.gpa - a.gpa);
  }

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Students</h2>
      </div>
      <Row className="g-3 mb-3">
        <Col md={6}>
          <Form.Control
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>
        <Col sm={6} md={3}>
          <Form.Select value={major} onChange={(e) => setMajor(e.target.value)}>
            <option value="All">All Majors</option>
            <option value="SE">SE</option>
            <option value="BA">BA</option>
            <option value="MC">MC</option>
          </Form.Select>
        </Col>
        <Col sm={6} md={3}>
          <Form.Select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="default">Default</option>
            <option value="asc">Low to High</option>
            <option value="desc">High to Low</option>
          </Form.Select>
        </Col>
      </Row>
      <p>
        <strong>Total: {displayed.length}</strong> students
      </p>

      {displayed.length === 0 ? (
        <Alert variant="info">No students found.</Alert>
      ) : (
        <Row xs={1} sm={2} lg={3} className="g-3">
          {displayed.map((student) => (
            <Col key={student.id}>
              <StudentCard student={student} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default Students;
