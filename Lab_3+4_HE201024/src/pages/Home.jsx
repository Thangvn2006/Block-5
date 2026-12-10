import { Card, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import students from "../data/student";

function Home() {
  const majors = ["Total student", "SE", "BA", "MC"];
  return (
    <Container className="py-5 text-center">
      <h1 className="mb-4">Student Management System</h1>
      <Row className="justify-content-center g-3 mb-4">
        {majors.map((major) => {
          const count = major === "Total student" ? students.length : students.filter((s) => s.major === major).length;
          return (
            <Col key={major} xs={12} sm={4} md={3}>
              <Card className="shadow-sm">
                <Card.Body>
                  <Card.Title>{major}</Card.Title>
                  <Card.Text className="fs-3 mb-0">{count}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
      <Link to="/students" className="btn btn-primary">
        View Student List
      </Link>
    </Container>
  );
}

export default Home;
