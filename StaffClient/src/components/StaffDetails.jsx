import React from 'react';
import { Mail, Briefcase, Building, Calendar, DollarSign, CheckCircle2, XCircle, Edit3, Trash2, X } from 'lucide-react';

export default function StaffDetails({ staff, onEdit, onDelete, onClose }) {
  if (!staff) {
    return (
      <div className="card details-empty-card">
        <div className="empty-prompt">
          <div className="empty-icon-circle">
            <Building size={32} />
          </div>
          <h3>Select a Staff Member</h3>
          <p>Click on any member from the directory on the left to instantly view their details without reloading the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card staff-details-card">
      <div className="card-header">
        <h2>Employee Profile</h2>
        <button className="btn-icon" onClick={onClose} title="Close">
          <X size={18} />
        </button>
      </div>

      <div className="profile-header">
        <div className="profile-avatar">
          {(staff.firstName?.[0] || 'U')}{(staff.lastName?.[0] || '')}
        </div>
        <div className="profile-titles">
          <h3>{staff.firstName} {staff.lastName}</h3>
          <p className="profile-role">{staff.jobTitle}</p>
          <span className={`status-pill ${staff.isActive ? 'active' : 'inactive'}`}>
            {staff.isActive ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
            {staff.isActive ? 'Active Staff' : 'Inactive'}
          </span>
        </div>
      </div>

      <div className="details-grid">
        <div className="detail-item">
          <div className="detail-label">
            <Mail size={15} />
            <span>Email Address</span>
          </div>
          <div className="detail-value">{staff.email}</div>
        </div>

        <div className="detail-item">
          <div className="detail-label">
            <Building size={15} />
            <span>Department</span>
          </div>
          <div className="detail-value">{staff.department}</div>
        </div>

        <div className="detail-item">
          <div className="detail-label">
            <DollarSign size={15} />
            <span>Annual Salary</span>
          </div>
          <div className="detail-value highlight-salary">${(staff.salary || 0).toLocaleString()}</div>
        </div>

        <div className="detail-item">
          <div className="detail-label">
            <Calendar size={15} />
            <span>Hire Date</span>
          </div>
          <div className="detail-value">{staff.hireDate}</div>
        </div>
      </div>

      <div className="details-actions">
        <button className="btn btn-secondary" onClick={() => onEdit(staff)}>
          <Edit3 size={15} />
          <span>Edit Profile</span>
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(staff)}>
          <Trash2 size={15} />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
}
