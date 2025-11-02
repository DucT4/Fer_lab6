import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// Import toàn bộ ảnh từ assets
const images = import.meta.glob('../assets/*.jpg', { eager: true });

function OrchidCard({ orchid }) {
  // Lấy đường dẫn ảnh từ trường image (ví dụ: assets/download (1).jpg)
  let imgSrc = '';
  
  // Chuyển đổi đường dẫn từ "assets/download (1).jpg" thành "../assets/download (1).jpg"
  const relPath = orchid.image ? '../' + orchid.image : '';
  
  if (relPath && images[relPath]) {
    imgSrc = images[relPath].default;
  }
 
  return (
    <Card className="h-100 shadow-sm hover-shadow">
      <Card.Img 
        variant="top" 
        src={imgSrc}
        alt={orchid.name}
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="d-flex justify-content-between align-items-start">
          {orchid.name}
          {orchid.isSpecial && (
            <Badge bg="danger" className="ms-2">Special</Badge>
          )}
        </Card.Title>
        <Card.Text className="text-muted small">
          <strong>Origin:</strong> {orchid.origin}<br />
          <strong>Category:</strong> {orchid.category}
        </Card.Text>
        <Card.Text className="text-truncate" style={{ maxHeight: '48px' }}>
          {orchid.description}
        </Card.Text>
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="text-success mb-0">${orchid.price}</h5>
            <Button 
              as={Link} 
              to={`/orichid/${orchid.id}`} 
              variant="primary" 
              size="sm"
            >
              View Details
            </Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

export default OrchidCard;
