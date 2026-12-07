import { Col, Container, Row } from "react-bootstrap";

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <Container>
        <Row className="gy-3">
          <Col md={6}>
            <h5>CINEMA TICKET - Ngo Bach Thang CINEMA</h5>
            <p className="mb-1">Contact Information: +84 971 254 653</p>
            <p className="mb-0 text-secondary">
              Copyright: This website for test only
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <p className="mb-1">
              <strong>Student Name:</strong> Ngo Bach Thang
            </p>
            <p className="mb-1">
              <strong>Student ID:</strong> HE201024
            </p>
            <p className="mb-1">
              <strong>Class Name:</strong> FER202_BLOCK5_M
            </p>
            <p className="mb-0">
              <strong>Email Address:</strong> ngothang.work@gmail.com
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
