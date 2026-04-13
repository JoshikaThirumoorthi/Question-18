import { useState } from 'react';
import './App.css';

function App() {
  const [eventData, setEventData] = useState({
    name: "Web Development Bootcamp",
    date: "2026-06-15",
    location: "Tech Hub, Silicon Valley",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=500&q=80"
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    location: "",
    image: ""
  });
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.date || !formData.location || !formData.image) {
      setError("All fields are required.");
      return;
    }
    
    const selectedDate = new Date(formData.date);
    if (isNaN(selectedDate.getTime())) {
      setError("Please enter a valid date.");
      return;
    }

    setEventData(formData);
    setIsModalOpen(false);
    setError("");
  };

  const openModal = () => {
    setFormData({
      name: "",
      date: "",
      location: "",
      image: ""
    });
    setError("");
    setIsModalOpen(true);
  };

  const formatDate = (dateString) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString(undefined, options);
  };

  return (
    <div className="app-container">
      <div className="card">
        <div className="card-header">
          <img src={eventData.image} alt="Event" className="event-image" />
        </div>
        <div className="card-body">
          <h2 className="event-name">{eventData.name}</h2>
          <div className="event-details">
            <p className="event-date">📅 {formatDate(eventData.date)}</p>
            <p className="event-location">📍 {eventData.location}</p>
          </div>
        </div>
      </div>
      
          <button className="btn-primary" onClick={openModal}>Create Invitation</button>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Add Event Details</h3>
            </div>
            <form onSubmit={handleFormSubmit}>
              {error && <div className="error-message">{error}</div>}
              
              <div className="form-group">
                <label>Event Name</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleInputChange} 
                  placeholder="Enter event name" 
                />
              </div>
              
              <div className="form-group">
                <label>Event Date</label>
                <input 
                  type="date" 
                  name="date" 
                  value={formData.date} 
                  onChange={handleInputChange} 
                />
              </div>
              
              <div className="form-group">
                <label>Event Location</label>
                <input 
                  type="text" 
                  name="location" 
                  value={formData.location} 
                  onChange={handleInputChange} 
                  placeholder="Enter location" 
                />
              </div>
              
              <div className="form-group">
                <label>Event Image URL</label>
                <input 
                  type="url" 
                  name="image" 
                  value={formData.image} 
                  onChange={handleInputChange} 
                  placeholder="https://example.com/image.jpg" 
                />
              </div>
              
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Save Event</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
