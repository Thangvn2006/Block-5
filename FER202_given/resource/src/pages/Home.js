import { useEffect, useState } from "react";
import axios from "axios";
import {
  Alert,
  Badge,
  Button,
  Col,
  Container,
  Form,
  Row,
  Spinner,
  Table,
} from "react-bootstrap";
import { Link } from "react-router-dom";

const API_BASE_URL = "http://localhost:9999";

function Home() {
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);
  const [workons, setWorkons] = useState([]);
  const [selectedDeps, setSelectedDeps] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [depRes, empRes, proRes, workRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/departments`),
          axios.get(`${API_BASE_URL}/employees`),
          axios.get(`${API_BASE_URL}/projects`),
          axios.get(`${API_BASE_URL}/workons`),
        ]);
        setDepartments(depRes.data);
        setEmployees(empRes.data);
        setProjects(proRes.data);
        setWorkons(workRes.data);
        setError("");
      } catch (err) {
        setError(
          "Could not load data from json-server (http://localhost:9999). Please make sure json-server is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getDepartmentName = (depId) => {
    const dep = departments.find((d) => String(d.id) === String(depId));
    return dep ? dep.depName : "Unknown";
  };

  const getProjectName = (proId) => {
    const pro = projects.find((p) => String(p.id) === String(proId));
    return pro ? pro.proName : "Unknown";
  };

  const handleDepartmentChange = (depId) => {
    const id = String(depId);
    setSelectedDeps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDelete = async (empId, fullName) => {
    if (!window.confirm(`Are you sure you want to delete ${fullName}?`)) {
      return;
    }

    try {
      await axios.delete(`${API_BASE_URL}/employees/${empId}`);
      setEmployees((prev) =>
        prev.filter((emp) => String(emp.id) !== String(empId))
      );
      setWorkons((prev) =>
        prev.filter((w) => String(w.empId) !== String(empId))
      );
    } catch (err) {
      setError("Failed to delete employee. Please check json-server.");
    }
  };

  const filteredEmployees = employees
    .filter(
      (emp) =>
        selectedDeps.length === 0 || selectedDeps.includes(String(emp.depId))
    )
    .filter((emp) => {
      const fullName =
        `${emp.empName.firstName} ${emp.empName.lastName}`.toLowerCase();
      return fullName.includes(searchText.trim().toLowerCase());
    })
    .sort((a, b) => Number(b.empSalary) - Number(a.empSalary));

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" role="status" />
        <p className="mt-2">Loading data...</p>
      </Container>
    );
  }

  return (
    <Container className="pb-5">
      {error && (
        <Alert variant="danger">
          <div className="fw-semibold">{error}</div>
          <small>
            Run command in <code>resource</code> folder:{" "}
            <code>npx json-server --watch database.json --port 9999</code>
          </small>
        </Alert>
      )}

      <Row className="g-4">
        <Col md={3}>
          <h5 className="fw-bold mb-3 bg-dark text-white p-2">
            Department Filter
          </h5>
          {departments.map((dep) => {
            const isChecked = selectedDeps.includes(String(dep.id));

            return (
              <div key={dep.id} className="mb-2">
                <Form.Check
                  type="checkbox"
                  id={`dep-${dep.id}`}
                  label={dep.depName}
                  checked={isChecked}
                  onChange={() => handleDepartmentChange(dep.id)}
                />
              </div>
            );
          })}
        </Col>

        <Col md={9}>
          <h4 className="mb-3"><strong>Employee Directory</strong></h4>

          <Form.Control
            type="text"
            placeholder="Search employee by name (e.g. 'An', 'Tran')..."
            className="mb-3"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />

          {filteredEmployees.length === 0 ? (
            <Alert variant="info" className="mb-0">
              No employees found.
            </Alert>
          ) : (
            <Table bordered hover responsive className="mb-0 align-middle bg-white">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Full Name</th>
                  <th>Salary</th>
                  <th>Department</th>
                  <th className="text-center">Dependents</th>
                  <th>Participating Projects (Total Hours)</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map((emp) => {
                  const fullName = `${emp.empName.firstName} ${emp.empName.lastName}`;
                  const empWorkons = workons.filter(
                    (w) => String(w.empId) === String(emp.id)
                  );

                  return (
                    <tr key={emp.id}>
                      <td>{emp.id}</td>
                      <td>{fullName}</td>
                      <td>
                        {Number(emp.empSalary).toLocaleString("vi-VN")} VND
                      </td>
                      <td>{getDepartmentName(emp.depId)}</td>
                      <td className="text-center">
                        <Badge bg="secondary">
                          {emp.dependents ? emp.dependents.length : 0}
                        </Badge>
                      </td>
                      <td>
                        {empWorkons.length === 0 ? (
                          <span className="text-muted">Has not participated</span>
                        ) : (
                          <div>
                            {empWorkons.map((w) => (
                              <div key={w.id}>
                                {getProjectName(w.proId)} ({w.workHours} hours)
                              </div>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="text-center">
                        <div className="d-flex justify-content-center gap-1">
                          <Button
                            as={Link}
                            to={`/employee/detail/${emp.id}`}
                            variant="info"
                            size="sm"
                          >
                            Detail
                          </Button>
                          <Button
                            as={Link}
                            to={`/employee/edit/${emp.id}`}
                            variant="warning"
                            size="sm"
                          >
                            Edit
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleDelete(emp.id, fullName)}
                          >
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default Home;
