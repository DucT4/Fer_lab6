import { useState, useEffect } from 'react';
import { Container, Row, Col, Spinner, Alert } from 'react-bootstrap';
import OrchidCard from '../components/OrchidCard';
import { orchidsAPI } from '../services/api';

function Home() {
  const [orchids, setOrchids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrchids();
  }, []);

  const fetchOrchids = async () => {
    try {
      setLoading(true);
      const data = await orchidsAPI.getAll();
      setOrchids(data);
      setError(null);
    } catch (err) {
      setError('Failed to load orchids. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Loading orchids...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <div className="text-center mb-5">
        <h1 className="display-4 mb-3">🌸 Welcome to Orchids Gallery</h1>
        <p className="lead text-muted">
          Discover our beautiful collection of exotic orchids from around the world
        </p>
      </div>

      {orchids.length === 0 ? (
        <Alert variant="info" className="text-center">
          No orchids available at the moment. Please check back later!
        </Alert>
      ) : (
        <Row xs={1} md={2} lg={3} xl={4} className="g-4">
          {orchids.map((orchid) => (
            <Col key={orchid.id}>
              <OrchidCard orchid={orchid} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default Home;
