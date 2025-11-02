import { useState, useEffect } from 'react';
import { Container, Button, Table, Modal, Spinner, Alert, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { orchidsAPI, authAPI } from '../services/api';
import OrchidForm from '../components/OrchidForm';

function Dashboard() {
  const [orchids, setOrchids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingOrchid, setEditingOrchid] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication
    if (!authAPI.isAuthenticated()) {
      navigate('/login');
      return;
    }
    fetchOrchids();
  }, [navigate]);

  const fetchOrchids = async () => {
    try {
      setLoading(true);
      const data = await orchidsAPI.getAll();
      setOrchids(data);
      setError(null);
    } catch (err) {
      setError('Failed to load orchids.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingOrchid(null);
    setShowModal(true);
  };

  const handleEdit = (orchid) => {
    setEditingOrchid(orchid);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this orchid?')) {
      try {
        await orchidsAPI.delete(id);
        fetchOrchids();
      } catch (err) {
        alert('Failed to delete orchid.');
      }
    }
  };

  const handleSubmit = async (orchidData) => {
    try {
      if (editingOrchid) {
        await orchidsAPI.update(editingOrchid.id, orchidData);
      } else {
        await orchidsAPI.create(orchidData);
      }
      setShowModal(false);
      fetchOrchids();
    } catch (err) {
      alert('Failed to save orchid.');
    }
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Loading dashboard...</p>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>🌸 Orchids Dashboard</h1>
        <Button variant="success" onClick={handleCreate}>
          + Add New Orchid
        </Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <div className="bg-white rounded shadow-sm p-3">
        <Table responsive hover>
          <thead className="table-light">
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Origin</th>
              <th>Category</th>
              <th>Price</th>
              <th>Special</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orchids.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-4">
                  No orchids found. Create your first one!
                </td>
              </tr>
            ) : (
              orchids.map((orchid) => (
                <tr key={orchid.id}>
                  <td>
                    <img
                      src={orchid.image}
                      alt={orchid.name}
                      style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }}
                    />
                  </td>
                  <td className="align-middle">{orchid.name}</td>
                  <td className="align-middle">{orchid.origin}</td>
                  <td className="align-middle">{orchid.category}</td>
                  <td className="align-middle">${orchid.price}</td>
                  <td className="align-middle">
                    {orchid.isSpecial ? (
                      <Badge bg="danger">Yes</Badge>
                    ) : (
                      <Badge bg="secondary">No</Badge>
                    )}
                  </td>
                  <td className="align-middle">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      className="me-2"
                      onClick={() => handleEdit(orchid)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleDelete(orchid.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingOrchid ? 'Edit Orchid' : 'Create New Orchid'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <OrchidForm
            orchid={editingOrchid}
            onSubmit={handleSubmit}
            onCancel={() => setShowModal(false)}
          />
        </Modal.Body>
      </Modal>
    </Container>
  );
}

export default Dashboard;
