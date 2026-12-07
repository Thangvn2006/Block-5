import { Carousel } from "react-bootstrap";
import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.jpg";
import banner3 from "../assets/banner3.jpg";

function Banner() {
  const slides = [
    {
      id: 1,
      image: banner1,
      title: "DISCOVER YOUR MOVIE",
      description:
        "Enjoy the latest movies and exciting cinema experiences",
    },
    {
      id: 2,
      image: banner2,
      title: "SPECIAL MOVIE TICKET",
      description:
        "Get special offers when booking your favorite movie tickets",
    },
    {
      id: 3,
      image: banner3,
      title: "BOOK YOUR TICKETS NOW",
      description:
        "Choose your favorite movie and book your tickets today.",
    },
  ];

  return (
    <div id="home">
      <Carousel controls={true} indicators={true} interval={3000}>
        {slides.map((slide) => (
          <Carousel.Item key={slide.id}>
            <img
              className="d-block w-100 banner-image"
              src={slide.image}
              alt={slide.title}
            />
            <Carousel.Caption className="banner-caption">
              <h3>{slide.title}</h3>
              <p>{slide.description}</p>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
}

export default Banner;
