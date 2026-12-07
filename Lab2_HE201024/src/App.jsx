import { useEffect, useState } from "react";
import "./App.css";
import moviesData from "./data/movies";
import bannersData from "./data/banners";
import Header from "./components/Header";
import BannerCarousel from "./components/Banner";
import MovieList from "./components/MovieList";
import MyTickets from "./components/MyTickets";
import Footer from "./components/Footer";

function App() {
  const [movieList, setMovieList] = useState(moviesData);
  const [purchasedTickets, setPurchasedTickets] = useState([]);
  const [totalTickets, setTotalTickets] = useState(0);
  const [selectedFilter, setSelectedFilter] = useState("All");

  useEffect(() => {
    document.title = `My Tickets(${totalTickets}) - Ngo Bach Thang CINEMA`;
  }, [totalTickets]);

  const handleBuyTicket = (movieId) => {
    const selectedMovie = movieList.find((movie) => movie.id === movieId);

    if (!selectedMovie || selectedMovie.availableTickets <= 0) {
      return;
    }

    setMovieList((prevMovies) =>
      prevMovies.map((movie) =>
        movie.id === movieId
          ? {
              ...movie,
              availableTickets: movie.availableTickets - 1,
              soldTickets: movie.soldTickets + 1,
            }
          : movie
      )
    );

    setTotalTickets((prevTotal) => prevTotal + 1);

    setPurchasedTickets((prevTickets) => {
      const existingTicket = prevTickets.find(
        (ticket) => ticket.id === movieId
      );

      if (existingTicket) {
        return prevTickets.map((ticket) =>
          ticket.id === movieId
            ? { ...ticket, quantity: ticket.quantity + 1 }
            : ticket
        );
      }

      return [
        ...prevTickets,
        {
          id: selectedMovie.id,
          name: selectedMovie.name,
          price: selectedMovie.price,
          quantity: 1,
        },
      ];
    });
  };

  const filteredMovies =
    selectedFilter === "All"
      ? movieList
      : movieList.filter((movie) => movie.status === selectedFilter);

  return (
    <div className="app-container">
      <Header
        totalTickets={totalTickets}
        selectedFilter={selectedFilter}
        onSelectFilter={setSelectedFilter}
      />
      <BannerCarousel banners={bannersData} />
      <MovieList
        movies={filteredMovies}
        selectedFilter={selectedFilter}
        onBuyTicket={handleBuyTicket}
      />
      <MyTickets
        purchasedTickets={purchasedTickets}
        totalTickets={totalTickets}
      />
      <Footer />
    </div>
  );
}

export default App;

/*
1. Lab Objectives
 Build a movies ticket booking website using React and React-Bootstrap.
 This project will be applied the following knowledge and skills: Bootstrap and React-Bootstrap, Components, Props, State(UseState), useEffect, Event Handling, Responsive Layout.
2. Library Instatllation
 In this React project directory, install the following libraries:
  npm instrall react-bootstrap bootstrap react-icons
 Inport Bootstrap Css in the application entry file (index.js or main.jsx)
3. Interface and Functional Requirements
 3.1 Header -Navigation Bar
  Design a navigation var containing:
   CINEMA TICKET: <FaFilm/> Ngo Bach Thang CINEMA
   Home: (List of movies) Movies Now Showing Comming Soon My Tickets: Purchansed tickets and total ticket quantity
  Requirements:
   Display the total number of tickets purchased by the customer. The initial value must be 0
   Automatically update the ticket quantity whenever the customer clicks the Buy Ticket button. Example: My Tickets(3).
 3.2 Promotional Banner - Carousel
  Use the React-Bootstrap Carousel component to create a movie promotional banner.
  Requirement:
   The banner must contain 3 slides/images related to movies and cinema.
   Each slide must include an image, a title, and a shote description.
   The carousel must automatically switch between slides.
   Enable Previous/Next navigation controls and indicators.
   The banner must be responsive across different screen sizes
 3.3 Movie List
  Display at least 6 movies.
  Each movie must include the following information: Movie image, Movie name, Movie genre, Ticket price, Available ticket quantity, Movie status, Action button (Buy Ticket).
 3.4 Ticket Booking Functionality
  When the user clicks the [Buy Ticket] button, tickets for the selected movie must be added to the customer's ticket list
  After a successful purchase, the system must:
   Increase the customers's total purchased ticket quantity.
   Decrease the available ticket quantity (availableTickets) of the selected movie
   Increase the sold ticket quantity (soldTickets) of the selected movie.
   Automatically update the movie information on the interface.
   Display the pruchased tickets in the My Tickets section.
 3.5 Ticket Stock Management:
  The website must manage the available ticket quantity separately for each movie.
  Requitements:
   1. Each movie must have its own ticket inventory.
   2. The availble ticket quantity must decrease after a successful purchase
   3. The sold ticket quantity must increase accordingly after a successful purchase.
   4. When the available ticket quantity reaches 0, the movie status must change to OUT OF STOCK.
  Movie Status:
   AVAILABLE: The movie still has tickets available.
   OUT OF STOCK: All tickets for the movie have been sold out.
  When a movie is OUT OF STOCK:
   Dispaly the OUT OF STOCK label.
   Use a red badge to indicate the movie status.
   Disable the Buy Ticket button.
   Prevent customers from purchasing additional tickets.
 3.6. My Tickets - Purchased Ticket List: <FaTicketAlt /> My Tickets
  Display the list of tickets purchased by the customer.
  Each tickt record must include: Movie name, Number of tickets purchased, Ticket price, Total price.
  Calculation Formula: Total Price = Ticket Quantity * Ticket Price
 3.7. Footer
  Display sutdent information and website information:
   Student Name: Ngo Bach Thang
   Student ID: HE201024
   Class Name: FER202_BLOCK5_M
   Email Address: ngothang.work@gmail.com
   CINEMA TICKET - Website name
   Contact Information: +84 971 254 653
   Copyright Information: This website for test only
*/