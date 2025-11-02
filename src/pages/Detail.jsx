import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Spinner, Alert, Badge } from 'react-bootstrap';
import { orchidsAPI } from '../services/api';

// Import toàn bộ ảnh từ assets
const images = import.meta.glob('../assets/*.jpg', { eager: true });

function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [orchid, setOrchid] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrchid();
  }, [id]);

  const fetchOrchid = async () => {
    try {
      setLoading(true);
      const data = await orchidsAPI.getById(id);
      setOrchid(data);
      setError(null);
    } catch (err) {
      setError('Failed to load orchid details.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Loading orchid details...</p>
      </Container>
    );
  }

  if (error || !orchid) {
    return (
      <Container className="py-5">
        <Alert variant="danger">{error || 'Orchid not found'}</Alert>
        <Button variant="primary" onClick={() => navigate('/')}>
          Back to Home
        </Button>
      </Container>
    );
  }

  // Lấy ảnh từ assets
  let imgSrc = '';
  const relPath = orchid.image ? '../' + orchid.image : '';
  if (relPath && images[relPath]) {
    imgSrc = images[relPath].default;
  }

  return (
    <Container className="py-4">
      <Button variant="outline-secondary" onClick={() => navigate('/')} className="mb-4">
        ← Back to Gallery
      </Button>

      <Row>
        <Col md={6} className="mb-4">
          <img
            src={imgSrc}
            alt={orchid.name}
            className="img-fluid rounded shadow"
            style={{ width: '100%', maxHeight: '500px', objectFit: 'cover' }}
          />
        </Col>
        <Col md={6}>
          <div className="mb-3">
            <h1 className="display-5 mb-3">
              {orchid.name}
              {orchid.isSpecial && (
                <Badge bg="danger" className="ms-3">Special</Badge>
              )}
            </h1>
            <h2 className="text-success mb-4">${orchid.price}</h2>
          </div>

          <div className="mb-4">
            <h5>Details</h5>
            <hr />
            <Row className="mb-2">
              <Col xs={4}><strong>Origin:</strong></Col>
              <Col xs={8}>{orchid.origin}</Col>
            </Row>
            <Row className="mb-2">
              <Col xs={4}><strong>Category:</strong></Col>
              <Col xs={8}>{orchid.category}</Col>
            </Row>
            <Row className="mb-2">
              <Col xs={4}><strong>Status:</strong></Col>
              <Col xs={8}>
                <Badge bg={orchid.isSpecial ? 'danger' : 'success'}>
                  {orchid.isSpecial ? 'Special Edition' : 'Available'}
                </Badge>
              </Col>
            </Row>
          </div>

          <div className="mb-4">
            <h5>Description</h5>
            <hr />
            <p className="text-muted">{orchid.description}</p>
          </div>

          <div className="d-flex gap-2">
            <Button variant="success" size="lg">
              🛒 Add to Cart
            </Button>
            <Button variant="outline-primary" size="lg">
              ❤️ Add to Wishlist
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default Detail;
