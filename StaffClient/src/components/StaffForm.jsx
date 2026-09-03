import React, { useState, useEffect } from 'react';
import { Save, X, UserPlus, Edit3 } from 'lucide-react';

export default function StaffForm({ initialData, isEditMode, onSubmit, onCancel, submitting }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: 'Engineering',
    jobTitle: '',
    hireDate: new Date().toISOString().split('T')[0],
    salary: 60000,
    isActive: true
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        firstName: initialData.firstName || '',
        lastName: initialData.lastName || '',
        email: initialData.email || '',
        department: initialData.department || 'Engineering',
        jobTitle: initialData.jobTitle || '',
        hireDate: initialData.hireDate || new Date().toISOString().split('T')[0],
        salary: initialData.salary ?? 60000,
        isActive: initialData.isActive ?? true
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      salary: parseFloat(formData.salary) || 0
    });
  };

  return (
    <div className="card staff-form-card">
      <div className="card-header">
        <div className="header-title-wrap">
          {isEditMode ? <Edit3 size={18} /> : <UserPlus size={18} />}
          <h2>{isEditMode ? 'Edit Staff Member' : 'New Staff Member'}</h2>
        </div>
        <button className="btn-icon" onClick={onCancel} title="Cancel">
          <X size={18} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="form-content">
        <div className="form-row">
          <div className="form-group">
            <label>First Name</label>
            <input
              type="text"
              name="firstName"
              required
              className="input"
              placeholder="e.g. Alice"
              value={formData.firstName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Last Name</label>
            <input
              type="text"
              name="lastName"
              required
              className="input"
              placeholder="e.g. Johnson"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            required
            className="input"
            placeholder="alice.johnson@company.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Department</label>
            <select
              name="department"
              className="select"
              value={formData.department}
              onChange={handleChange}
            >
              <option value="Engineering">Engineering</option>
              <option value="Human Resources">Human Resources</option>
              <option value="Finance">Finance</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
            </select>
          </div>

          <div className="form-group">
            <label>Job Title</label>
            <input
              type="text"
              name="jobTitle"
              required
              className="input"
              placeholder="e.g. Lead Engineer"
              value={formData.jobTitle}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Hire Date</label>
            <input
              type="date"
              name="hireDate"
              required
              className="input"
              value={formData.hireDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Salary (USD)</label>
            <input
              type="number"
              name="salary"
              required
              min="0"
              step="1000"
              className="input"
              value={formData.salary}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="isActive"
              checked={formData.isActive}
              onChange={handleChange}
            />
            <span>Active Employee</span>
          </label>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={submitting}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            <Save size={16} />
            <span>{submitting ? 'Saving...' : isEditMode ? 'Save Changes' : 'Create Staff'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
