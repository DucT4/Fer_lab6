import { Container, Row, Col, Card } from 'react-bootstrap';

function About() {
  return (
    <Container className="py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 mb-3">About Us</h1>
        <p className="lead text-muted">
          Your trusted source for exotic orchids since 2024
        </p>
      </div>

      <Row className="mb-5">
        <Col md={6} className="mb-4">
          <img
            src="https://images.unsplash.com/photo-1551893478-c5e4b4d0f8b2?w=800"
            alt="Orchid Farm"
            className="img-fluid rounded shadow"
          />
        </Col>
        <Col md={6}>
          <h2 className="mb-4">Our Story</h2>
          <p>
            Welcome to Orchids Management, your premier destination for rare and beautiful orchids 
            from around the world. With over 20 years of experience in orchid cultivation and care, 
            we pride ourselves on offering the finest selection of these extraordinary plants.
          </p>
          <p>
            Our passion for orchids began in a small greenhouse and has grown into a thriving 
            business dedicated to sharing the beauty and elegance of these remarkable flowers 
            with enthusiasts and collectors worldwide.
          </p>
          <p>
            We source our orchids from trusted growers across multiple continents, ensuring 
            that each plant meets our high standards for quality, health, and beauty.
          </p>
        </Col>
      </Row>

      <h2 className="text-center mb-4">Why Choose Us?</h2>
      <Row className="g-4">
        <Col md={4}>
          <Card className="h-100 text-center p-4 shadow-sm">
            <Card.Body>
              <div className="mb-3" style={{ fontSize: '3rem' }}>🌟</div>
              <Card.Title>Premium Quality</Card.Title>
              <Card.Text>
                We offer only the finest orchids, carefully selected and nurtured to perfection.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 text-center p-4 shadow-sm">
            <Card.Body>
              <div className="mb-3" style={{ fontSize: '3rem' }}>🚚</div>
              <Card.Title>Safe Delivery</Card.Title>
              <Card.Text>
                Your orchids are packaged with care and delivered safely to your doorstep.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 text-center p-4 shadow-sm">
            <Card.Body>
              <div className="mb-3" style={{ fontSize: '3rem' }}>💡</div>
              <Card.Title>Expert Support</Card.Title>
              <Card.Text>
                Our team of orchid experts is always ready to help with care advice and tips.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default About;
