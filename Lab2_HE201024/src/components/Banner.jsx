import { Carousel } from "react-bootstrap";

function Banner({ banners }) {
  return (
    <div id="home">
      <Carousel controls={true} indicators={true} interval={3000}>
        {banners.map((banner) => (
          <Carousel.Item key={banner.id}>
            <img
              className="d-block w-100 banner-image"
              src={banner.image}
              alt={banner.title}
            />
            <Carousel.Caption className="banner-caption">
              <h3>{banner.title}</h3>
              <p>{banner.description}</p>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
}

export default Banner;
