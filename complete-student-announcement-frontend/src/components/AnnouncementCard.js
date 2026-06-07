import React from 'react';

const AnnouncementCard = ({ announcement, onEdit, onDelete, showActions = false }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPriorityBadge = (priority) => {
    const classes = {
      'HIGH': 'badge-priority-high',
      'MEDIUM': 'badge-priority-medium',
      'LOW': 'badge-priority-low'
    };
    return classes[priority] || 'badge-priority-low';
  };

  return (
    <div className="card announcement-card fade-in">
      <div className="announcement-header">
        <div>
          <h3 className="announcement-title">{announcement.title}</h3>
          <div className="announcement-meta">
            <span className="badge badge-category">{announcement.category}</span>
            <span className={`badge ${getPriorityBadge(announcement.priority)}`}>
              {announcement.priority}
            </span>
            <span className="announcement-date">
              📅 {formatDate(announcement.createdAt)}
            </span>
          </div>
        </div>
      </div>

      <p className="announcement-description">{announcement.description}</p>

      {showActions && (
        <div className="announcement-actions">
          <button 
            onClick={() => onEdit(announcement)} 
            className="btn btn-secondary"
          >
            ✏️ Edit
          </button>
          <button 
            onClick={() => onDelete(announcement.id)} 
            className="btn btn-danger"
          >
            🗑️ Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default AnnouncementCard;
