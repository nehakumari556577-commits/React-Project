
import ServiceFeatures from "../components/ServiceFeatures";
import FlowerCard from "../components/FlowerCard";
import NewArrival from "../components/NewArrival";


import { Container, Row, Col, Button, Carousel } from "react-bootstrap";
import "./Home.css";

function Home({ activeIndex, setActiveIndex }) {
  return (
    <>

      <Carousel
        indicators={false}
        interval={null}
        activeIndex={activeIndex}
        onSelect={setActiveIndex}
      >
        {/* Slide 1 */}
        <Carousel.Item>
          <Container fluid className="home-container py-5">
            <Container>
              <Row className="align-items-center">
                <Col md={6} className="py-4">
                  <h4 className="display-6 fw-bold">Fresh Flower</h4>
                  <p className="text-secondary">
                    Natural & Beautiful Flower Here
                  </p>
                  <hr className="border-danger border-2 opacity-100" />
                  <p className="text-dark fs-5 mt-3">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. sed
                    do eiiusomed tempor incidiant ut labare.
                  </p>
                  <Button
                    variant="danger"
                    className="rounded-pill px-4 py-3 mt-3"
                  >
                    SHOP NOW
                  </Button>
                </Col>

                <Col md={6} className="text-center">
                  <img
                    src="src/assets/pexels-valya.jpg"
                    alt="Beautiful Flowers"
                    className="img-fluid"
                    style={{ maxHeight: "450px", objectFit: "contain" }}
                  />
                </Col>
              </Row>
            </Container>
          </Container>
        </Carousel.Item>

        {/* Slide 2 */}
        <Carousel.Item>
          <Container fluid className="home-container py-5">
            <Container>
              <Row className="align-items-center">
                <Col md={6} className="py-4">
                  <h4 className="display-6 fw-bold">Beautiful Flowers</h4>
                  <p className="text-secondary">Make Your Day Special</p>
                  <hr className="border-danger border-2 opacity-100" />
                  <p className="text-dark fs-5 mt-3">
                    Beautiful flowers for your loved ones.
                  </p>
                  <Button
                    variant="danger"
                    className="rounded-pill px-4 py-3 mt-3"
                  >
                    SHOP NOW
                  </Button>
                </Col>

                <Col md={6} className="text-center">
                  <img
                    src="src/assets/flower10.jpg"
                    alt="Pink Flowers"
                    className="img-fluid"
                    style={{ maxHeight: "450px", objectFit: "contain" }}
                  />
                </Col>
              </Row>
            </Container>
          </Container>
        </Carousel.Item>

        {/* Slide 3 */}
        <Carousel.Item>
          <Container fluid className="home-container py-5">
            <Container>
              <Row className="align-items-center">
                <Col md={6} className="py-4">
                  <h4 className="display-6 fw-bold">Fresh Rose Bouquet</h4>
                  <p className="text-secondary">Flowers For Every Occasion</p>
                  <hr className="border-danger border-2 opacity-100" />
                  <p className="text-dark fs-5 mt-3">
                    Share happiness with beautiful flower bouquets.
                  </p>
                  <Button
                    variant="danger"
                    className="rounded-pill px-4 py-3 mt-3"
                  >
                    SHOP NOW
                  </Button>
                </Col>

                <Col md={6} className="text-center">
                  <img
                    src="src/assets/istockphoto.jpg"
                    alt="Red Roses"
                    className="img-fluid"
                    style={{ maxHeight: "450px", objectFit: "contain" }}
                  />
                </Col>
              </Row>
            </Container>
          </Container>
        </Carousel.Item>
        {/* Slide 4 */}
        <Carousel.Item>
          <Container fluid className="home-container py-5">
            <Container>
              <Row className="align-items-center">
                <Col md={6} className="py-4">
                  <h4 className="display-6 fw-bold">Beautiful Rose</h4>

                  <p className="text-secondary">Fresh Flowers For You</p>

                  <hr className="border-danger border-2 opacity-100" />

                  <p className="text-dark fs-5 mt-3">
                    Make every moment special with beautiful flowers.
                  </p>

                  <Button
                    variant="danger"
                    className="rounded-pill px-4 py-3 mt-3"
                  >
                    SHOP NOW
                  </Button>
                </Col>

                <Col md={6} className="text-center">
                  <img
                    src="src/assets/garden_flower.jpg"
                    alt="lorem_flower.jpg"
                    className="img-fluid"
                    style={{ maxHeight: "450px", objectFit: "contain" }}
                  />

                </Col>
              </Row>
            </Container>
          </Container>
        </Carousel.Item>
      </Carousel>

      <ServiceFeatures />
      <FlowerCard />
      <NewArrival />

    </>
  );
}

export default Home;
