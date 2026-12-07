import { useEffect, useState } from "react";
import "./App.css";
import moviesData from "./data/movies";
import Header from "./components/Header";
import Banner from "./components/Banner";
import MovieList from "./components/MovieList";
import MyTickets from "./components/MyTickets";
import Footer from "./components/Footer";

function App() {
  const [movieList, setMovieList] = useState(() => {
    const savedMovies = localStorage.getItem("movieList");
    return savedMovies ? JSON.parse(savedMovies) : moviesData;
  });
  const [purchasedTickets, setPurchasedTickets] = useState(() => {
    const savedTickets = localStorage.getItem("purchasedTickets");
    return savedTickets ? JSON.parse(savedTickets) : [];
  });
  const [totalTickets, setTotalTickets] = useState(() => {
    const savedTotal = localStorage.getItem("totalTickets");
    return savedTotal ? JSON.parse(savedTotal) : 0;
  });
  const [selectedFilter, setSelectedFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("movieList", JSON.stringify(movieList));
    localStorage.setItem("purchasedTickets", JSON.stringify(purchasedTickets));
    localStorage.setItem("totalTickets", JSON.stringify(totalTickets));
    document.title = `My Tickets(${totalTickets}) - Ngo Bach Thang CINEMA`;
  }, [movieList, purchasedTickets, totalTickets]);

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
      <Banner />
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
