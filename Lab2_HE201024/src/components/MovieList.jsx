import { Alert, Col, Container, Row } from "react-bootstrap";
import MovieCard from "./MovieCard";

function MovieList({ movies, selectedFilter, onBuyTicket }) {
  return (
    <Container id="movies" className="my-4">
      <h3 className="mb-3">
        Movie List
        {selectedFilter !== "All" && (
          <span className="text-muted fs-5 ms-2">({selectedFilter})</span>
        )}
      </h3>

      {movies.length === 0 ? (
        <Alert variant="info">No movies found in this category.</Alert>
      ) : (
        <Row xs={1} sm={2} lg={2} className="g-4">
          {movies.map((movie) => (
            <Col key={movie.id}>
              <MovieCard movie={movie} onBuyTicket={onBuyTicket} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default MovieList;
