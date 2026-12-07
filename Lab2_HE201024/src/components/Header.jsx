import { Container, Nav, Navbar } from "react-bootstrap";
import { FaFilm, FaTicketAlt } from "react-icons/fa";

function Header({ totalTickets, selectedFilter, onSelectFilter }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand href="#home" onClick={() => onSelectFilter("All")}>
          <FaFilm className="me-2 text-warning" />
          Ngo Bach Thang CINEMA
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="cinema-navbar" />
        <Navbar.Collapse id="cinema-navbar">
          <Nav className="me-auto">
            <Nav.Link
              href="#movies"
              active={selectedFilter === "All"}
              onClick={() => onSelectFilter("All")}
            >
              Home
            </Nav.Link>
            <Nav.Link href="#movies" onClick={() => onSelectFilter("All")}>
              Movies
            </Nav.Link>
            <Nav.Link
              href="#movies"
              active={selectedFilter === "Now Showing"}
              onClick={() => onSelectFilter("Now Showing")}
            >
              Now Showing
            </Nav.Link>
            <Nav.Link
              href="#movies"
              active={selectedFilter === "Coming Soon"}
              onClick={() => onSelectFilter("Coming Soon")}
            >
              Coming Soon
            </Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link href="#my-tickets" className="text-warning fw-semibold">
              <FaTicketAlt className="me-1" />
              My Tickets({totalTickets})
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
