import { useEffect, useState } from "react";
import axios from "axios";
import {
  Alert,
  Button,
  Card,
  Col,
  Container,
  Row,
  Spinner,
  Table,
} from "react-bootstrap";
import { Link, useParams } from "react-router-dom";

const API_BASE_URL = "http://localhost:9999";

function EmployeeDetail() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [workons, setWorkons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployeeDetail = async () => {
      try {
        setLoading(true);
        const [empRes, depRes, proRes, workRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/employees/${id}`),
          axios.get(`${API_BASE_URL}/departments`),
          axios.get(`${API_BASE_URL}/projects`),
          axios.get(`${API_BASE_URL}/workons`),
        ]);
        setEmployee(empRes.data);
        setDepartments(depRes.data);
        setProjects(proRes.data);
        setWorkons(workRes.data);
        setError("");
      } catch (err) {
        setError(
          "Could not load employee details. Please check json-server (http://localhost:9999)."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmployeeDetail();
  }, [id]);

  const getDepartmentName = (depId) => {
    const dep = departments.find((d) => String(d.id) === String(depId));
    return dep ? dep.depName : "Unknown";
  };

  const getProjectName = (proId) => {
    const pro = projects.find((p) => String(p.id) === String(proId));
    return pro ? pro.proName : "Unknown";
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" role="status" />
        <p className="mt-2">Loading employee profile...</p>
      </Container>
    );
  }

  if (error || !employee) {
    return (
      <Container className="pb-5">
        <Alert variant="danger">{error || "Employee not found."}</Alert>
        <div className="text-end">
          <Button as={Link} to="/" variant="secondary">
            Quay lại danh sách
          </Button>
        </div>
      </Container>
    );
  }

  const fullName = `${employee.empName.firstName} ${employee.empName.lastName}`;
  const dependents = employee.dependents || [];
  const empWorkons = workons.filter(
    (w) => String(w.empId) === String(employee.id)
  );

  return (
    <Container className="pb-5">
      <Card className="shadow-sm">
        <Card.Body className="p-4">
          <h4 className="fw-bold mb-0">Employee Profile: {fullName}</h4>
          <hr />

          <Row className="gy-2 mb-4">
            <Col md={6}>
              <strong>Employee ID:</strong> {employee.id}
            </Col>
            <Col md={6}>
              <strong>Gender:</strong> {employee.empGender}
            </Col>
            <Col md={6}>
              <strong>Birthdate:</strong> {employee.empBirthdate}
            </Col>
            <Col md={6}>
              <strong>Salary:</strong>{" "}
              {Number(employee.empSalary).toLocaleString("vi-VN")} VND
            </Col>
            <Col md={6}>
              <strong>Department:</strong> {getDepartmentName(employee.depId)}
            </Col>
            <Col md={6}>
              <strong>Supervisor ID:</strong>{" "}
              {employee.supervisorId ? employee.supervisorId : "None"}
            </Col>
          </Row>

          <h5 className="fw-bold mb-3">Dependents ({dependents.length})</h5>
          {dependents.length === 0 ? (
            <p className="text-muted mb-4">No dependents.</p>
          ) : (
            <Table bordered hover responsive className="mb-4 bg-white">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Full Name</th>
                  <th>Birthdate</th>
                  <th>Relationship</th>
                </tr>
              </thead>
              <tbody>
                {dependents.map((dep, index) => (
                  <tr key={`${dep.fullName}-${index}`}>
                    <td>{index + 1}</td>
                    <td>{dep.fullName}</td>
                    <td>{dep.birthDate}</td>
                    <td>{dep.relationship}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}

          <h5 className="fw-bold mb-2">Participating Projects:</h5>
          {empWorkons.length === 0 ? (
            <p className="text-muted mb-4">
              Has not participated in any projects yet.
            </p>
          ) : (
            <div className="mb-4">
              {empWorkons.map((w) => (
                <div key={w.id} className="mb-1">
                  + {getProjectName(w.proId)} ({w.workHours}h)
                </div>
              ))}
            </div>
          )}

          <div className="text-end">
            <Button as={Link} to="/" variant="secondary">
              Quay lại danh sách
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default EmployeeDetail;
