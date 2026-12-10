import { Badge, Card } from "react-bootstrap";

function StudentCard({ student }) {
  const { id, name, major, gpa } = student;

  return (
    <Card className="h-100 shadow-sm">
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text className="mb-1">
          <strong>ID:</strong> {id}
        </Card.Text>
        <Card.Text className="mb-1">
          <strong>Major:</strong> <Badge bg="primary">{major}</Badge>
        </Card.Text>
        <Card.Text className="mb-0">
          <strong>GPA:</strong> {gpa.toFixed(2)}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default StudentCard;
