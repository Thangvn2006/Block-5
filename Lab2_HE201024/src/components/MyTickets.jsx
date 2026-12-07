import { Alert, Container, Table } from "react-bootstrap";
import { FaTicketAlt } from "react-icons/fa";

function MyTickets({ purchasedTickets, totalTickets }) {
  const grandTotal = purchasedTickets.reduce(
    (sum, ticket) => sum + ticket.quantity * ticket.price,
    0
  );

  return (
    <Container id="my-tickets" className="my-5">
      <h3>
        <FaTicketAlt className="me-2 text-primary" />
        My Tickets
      </h3>

      {purchasedTickets.length === 0 ? (
        <Alert variant="secondary" className="mt-3">
          You have not purchased any tickets yet.
        </Alert>
      ) : (
        <Table striped bordered hover responsive className="mt-3 bg-white">
          <thead>
            <tr>
              <th>#</th>
              <th>Movie Name</th>
              <th>Number of Tickets Purchased</th>
              <th>Ticket Price</th>
              <th>Total Price</th>
            </tr>
          </thead>
          <tbody>
            {purchasedTickets.map((ticket, index) => {
              const totalPrice = ticket.quantity * ticket.price;
              return (
                <tr key={ticket.id}>
                  <td>{index + 1}</td>
                  <td>{ticket.name}</td>
                  <td>{ticket.quantity}</td>
                  <td>{ticket.price.toLocaleString("vi-VN")} VND</td>
                  <td>{totalPrice.toLocaleString("vi-VN")} VND</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="fw-bold">
              <td colSpan={2}>Total</td>
              <td>Total Tickets: {totalTickets}</td>
              <td>-</td>
              <td>{grandTotal.toLocaleString("vi-VN")} VND</td>
            </tr>
          </tfoot>
        </Table>
      )}
    </Container>
  );
}

export default MyTickets;
