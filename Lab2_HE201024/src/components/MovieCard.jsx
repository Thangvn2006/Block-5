import { Badge, Button, Card } from "react-bootstrap";

function MovieCard({ movie, onBuyTicket }) {
  const isOutOfStock = movie.availableTickets === 0;

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={movie.image}
        alt={movie.name}
        className="movie-card-img"
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{movie.name}</Card.Title>
        <Card.Text className="mb-1">
          <strong>Genre:</strong> {movie.genre}
        </Card.Text>
        <Card.Text className="mb-1">
          <strong>Price:</strong> {movie.price.toLocaleString("vi-VN")} VND
        </Card.Text>
        <Card.Text className="mb-1">
          <strong>Available Tickets:</strong> {movie.availableTickets}
        </Card.Text>
        <Card.Text className="mb-2">
          <strong>Sold Tickets:</strong> {movie.soldTickets}
        </Card.Text>
        <div className="mb-3">
          <strong>Status:</strong>{" "}
          <Badge bg={isOutOfStock ? "danger" : "success"}>
            {isOutOfStock ? "OUT OF STOCK" : "AVAILABLE"}
          </Badge>
        </div>
        <Button
          variant={isOutOfStock ? "secondary" : "primary"}
          className="w-100 mt-auto"
          disabled={isOutOfStock}
          onClick={() => onBuyTicket(movie.id)}
        >
          Buy Ticket
        </Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
