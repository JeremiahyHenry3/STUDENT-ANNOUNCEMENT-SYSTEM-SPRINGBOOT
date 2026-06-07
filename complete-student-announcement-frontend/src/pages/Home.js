import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { announcementAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import AnnouncementCard from '../components/AnnouncementCard';

const Home = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [announcements, setAnnouncements] = useState([]);
  const [filteredAnnouncements, setFilteredAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchAnnouncements();
    }
  }, [user]);

  useEffect(() => {
    filterAnnouncements();
  }, [searchTerm, selectedCategory, announcements]);

  const fetchAnnouncements = async () => {
    try {
      const response = await announcementAPI.getAll();
      setAnnouncements(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching announcements:', error);
      setLoading(false);
    }
  };

  const filterAnnouncements = () => {
    let filtered = [...announcements];

    if (searchTerm) {
      filtered = filtered.filter(announcement =>
        announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        announcement.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'ALL') {
      filtered = filtered.filter(announcement => 
        announcement.category === selectedCategory
      );
    }

    setFilteredAnnouncements(filtered);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const categories = ['ALL', 'ACADEMIC', 'EVENT', 'GENERAL', 'URGENT'];

  if (authLoading || loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header fade-in">
        <h1 className="dashboard-title">Announcements</h1>
        <p className="dashboard-subtitle">
          Stay updated with the latest news and events
        </p>
      </div>

      <div className="dashboard-actions fade-in stagger-1">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search announcements..."
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
      </div>

      <div className="filter-buttons fade-in stagger-2">
        {categories.map(category => (
          <button
            key={category}
            className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="announcements-grid" style={{ marginTop: '2rem' }}>
        {filteredAnnouncements.length > 0 ? (
          filteredAnnouncements.map((announcement, index) => (
            <div key={announcement.id} className={`fade-in stagger-${Math.min(index + 1, 4)}`}>
              <AnnouncementCard announcement={announcement} />
            </div>
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <h3>No announcements found</h3>
            <p>
              {searchTerm || selectedCategory !== 'ALL'
                ? 'Try adjusting your search or filters'
                : 'Check back later for new announcements'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
