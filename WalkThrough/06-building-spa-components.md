# Step 6: Building Modular SPA Components

In this step, you will build the modular Single Page Application (SPA) components and connect them in a Master-Detail layout.

---

## 1. Why Master-Detail SPA Architecture?

Traditional multi-page apps require a full page reload every time a user views, creates, or edits a record. A Single Page Application maintains client state in memory, allowing:
- **Instant Search & Filter** with zero server latency.
- **Side-by-side Inspection** without losing scroll position or context.
- **Dynamic Form Reusability** for both adding and editing records.

```text
StaffClient/src/
├── components/
│   ├── StaffList.jsx     <-- Master list with instant search & filter
│   ├── StaffDetails.jsx  <-- Detail viewer for active employee
│   ├── StaffForm.jsx     <-- Reusable Add/Edit form
│   ├── DeleteModal.jsx   <-- Delete confirmation dialog
│   └── Notification.jsx  <-- Reactive feedback banner
├── App.jsx               <-- Master state manager
├── main.jsx              <-- App entry point
└── index.css             <-- Global styles
```

---

## 2. Component 1: `StaffList.jsx` (Master View)

Create `src/components/StaffList.jsx`:

```jsx
import React from 'react';
import { Search, UserPlus, Trash2, Edit3 } from 'lucide-react';

export default function StaffList({
  staff,
  selectedId,
  onSelectStaff,
  onAddNew,
  onEdit,
  onDelete,
  search,
  onSearchChange,
  department,
  onDepartmentChange
}) {
  return (
    <div className="card staff-list-card">
      <div className="card-header">
        <div className="header-title-wrap">
          <h2>Staff Directory</h2>
          <span className="count-badge">{staff.length}</span>
        </div>
        <button className="btn btn-primary" onClick={onAddNew}>
          <UserPlus size={16} />
          <span>Add Staff</span>
        </button>
      </div>

      <div className="filters-bar">
        <div className="search-input-wrap">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            className="input"
            placeholder="Filter by name, email or title..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <select
          className="select"
          value={department}
          onChange={(e) => onDepartmentChange(e.target.value)}
        >
          <option value="">All Departments</option>
          <option value="Engineering">Engineering</option>
          <option value="Human Resources">Human Resources</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
          <option value="Sales">Sales</option>
        </select>
      </div>

      <div className="list-container">
        {staff.length === 0 ? (
          <div className="empty-state">No staff members found.</div>
        ) : (
          <ul className="staff-items">
            {staff.map((member) => (
              <li
                key={member.staffId}
                className={`staff-item ${member.staffId === selectedId ? 'selected' : ''}`}
                onClick={() => onSelectStaff(member.staffId)}
              >
                <div className="staff-avatar">
                  {(member.firstName?.[0] || 'U')}{(member.lastName?.[0] || '')}
                </div>
                <div className="staff-info">
                  <div className="staff-name-row">
                    <span className="staff-name">{member.firstName} {member.lastName}</span>
                    <span className={`badge badge-${(member.department || 'General').replace(/\s+/g, '')}`}>
                      {member.department}
                    </span>
                  </div>
                  <div className="staff-meta">
                    <span>{member.jobTitle}</span>
                    <span className="dot">•</span>
                    <span>{member.email}</span>
                  </div>
                </div>
                <div className="item-actions" onClick={(e) => e.stopPropagation()}>
                  <button className="btn-icon" onClick={() => onEdit(member)} title="Edit">
                    <Edit3 size={15} />
                  </button>
                  <button className="btn-icon delete" onClick={() => onDelete(member)} title="Delete">
                    <Trash2 size={15} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
```

---

## 3. Component 2: `StaffDetails.jsx` (Detail View)

Create `src/components/StaffDetails.jsx`:

```jsx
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
          <p>Click on any member from the directory on the left to instantly view their details.</p>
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
          <div className="detail-label"><Mail size={15} /><span>Email</span></div>
          <div className="detail-value">{staff.email}</div>
        </div>
        <div className="detail-item">
          <div className="detail-label"><Building size={15} /><span>Department</span></div>
          <div className="detail-value">{staff.department}</div>
        </div>
        <div className="detail-item">
          <div className="detail-label"><DollarSign size={15} /><span>Salary</span></div>
          <div className="detail-value highlight-salary">${(staff.salary || 0).toLocaleString()}</div>
        </div>
        <div className="detail-item">
          <div className="detail-label"><Calendar size={15} /><span>Hire Date</span></div>
          <div className="detail-value">{staff.hireDate}</div>
        </div>
      </div>

      <div className="details-actions">
        <button className="btn btn-secondary" onClick={() => onEdit(staff)}>
          <Edit3 size={15} /><span>Edit Profile</span>
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(staff)}>
          <Trash2 size={15} /><span>Delete</span>
        </button>
      </div>
    </div>
  );
}
```

---

## 4. Component 3: `StaffForm.jsx` (Reusable Form)

Create `src/components/StaffForm.jsx`:

```jsx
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
        <button className="btn-icon" onClick={onCancel}>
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
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Department</label>
            <select name="department" className="select" value={formData.department} onChange={handleChange}>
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
```

---

## 5. Master Orchestrator: `App.jsx`

In `src/App.jsx`, connect the components together:

```jsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import StaffList from './components/StaffList';
import StaffDetails from './components/StaffDetails';
import StaffForm from './components/StaffForm';
import DeleteModal from './components/DeleteModal';
import Notification from './components/Notification';
import { Users, RefreshCw } from 'lucide-react';

const API_BASE = '/api/staff';

export default function App() {
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStaffId, setSelectedStaffId] = useState(null);
  const [viewMode, setViewMode] = useState('details'); // 'details' | 'create' | 'edit'
  const [editingStaff, setEditingStaff] = useState(null);
  const [deletingStaff, setDeletingStaff] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification((curr) => (curr?.message === message ? null : curr)), 4000);
  };

  const fetchStaff = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(API_BASE);
      if (response.ok) {
        setStaffList(await response.json());
      } else {
        showNotification('Failed to fetch staff', 'error');
      }
    } catch {
      showNotification('Cannot reach .NET backend', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStaff();
  }, [fetchStaff]);

  const filteredStaff = useMemo(() => {
    return staffList.filter((item) => {
      const matchSearch = !search.trim() ||
        `${item.firstName} ${item.lastName} ${item.email} ${item.jobTitle}`
          .toLowerCase().includes(search.toLowerCase());
      const matchDept = !department || item.department?.toLowerCase() === department.toLowerCase();
      return matchSearch && matchDept;
    });
  }, [staffList, search, department]);

  const selectedStaff = useMemo(() => 
    staffList.find((s) => s.staffId === selectedStaffId) || null,
    [staffList, selectedStaffId]
  );

  const handleCreateSubmit = async (formData) => {
    setSubmitting(true);
    try {
      const response = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        const created = await response.json();
        showNotification(`Created ${created.firstName} ${created.lastName}!`);
        await fetchStaff();
        setSelectedStaffId(created.staffId);
        setViewMode('details');
      } else {
        const err = await response.json().catch(() => ({}));
        showNotification(err.message || 'Failed to create staff', 'error');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateSubmit = async (formData) => {
    if (!editingStaff) return;
    setSubmitting(true);
    try {
      const response = await fetch(`${API_BASE}/${editingStaff.staffId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ staffId: editingStaff.staffId, ...formData })
      });
      if (response.ok || response.status === 204) {
        showNotification(`Updated ${formData.firstName} ${formData.lastName}!`);
        await fetchStaff();
        setViewMode('details');
      } else {
        const err = await response.json().catch(() => ({}));
        showNotification(err.message || 'Failed to update staff', 'error');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteSubmit = async () => {
    if (!deletingStaff) return;
    setSubmitting(true);
    try {
      const response = await fetch(`${API_BASE}/${deletingStaff.staffId}`, { method: 'DELETE' });
      if (response.ok || response.status === 204) {
        showNotification(`Deleted ${deletingStaff.firstName} ${deletingStaff.lastName}`);
        if (selectedStaffId === deletingStaff.staffId) setSelectedStaffId(null);
        setDeletingStaff(null);
        await fetchStaff();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="spa-app">
      <header className="spa-navbar">
        <div className="navbar-brand">
          <div className="brand-icon"><Users size={22} /></div>
          <div>
            <h1>Staff Manager SPA</h1>
            <p className="brand-subtitle">ASP.NET Core & SQLite Single Page Application</p>
          </div>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={fetchStaff}>
          <RefreshCw size={14} className={loading ? 'spinning' : ''} />
          <span>Refresh</span>
        </button>
      </header>

      <Notification notification={notification} onDismiss={() => setNotification(null)} />

      <main className="spa-main-layout">
        <section className="spa-master-pane">
          <StaffList
            staff={filteredStaff}
            selectedId={selectedStaffId}
            onSelectStaff={(id) => { setSelectedStaffId(id); setViewMode('details'); }}
            onAddNew={() => { setSelectedStaffId(null); setEditingStaff(null); setViewMode('create'); }}
            onEdit={(staff) => { setEditingStaff(staff); setSelectedStaffId(staff.staffId); setViewMode('edit'); }}
            onDelete={(staff) => setDeletingStaff(staff)}
            search={search}
            onSearchChange={setSearch}
            department={department}
            onDepartmentChange={setDepartment}
          />
        </section>

        <section className="spa-detail-pane">
          {viewMode === 'create' && (
            <StaffForm isEditMode={false} onSubmit={handleCreateSubmit} onCancel={() => setViewMode('details')} submitting={submitting} />
          )}
          {viewMode === 'edit' && editingStaff && (
            <StaffForm initialData={editingStaff} isEditMode={true} onSubmit={handleUpdateSubmit} onCancel={() => setViewMode('details')} submitting={submitting} />
          )}
          {viewMode === 'details' && (
            <StaffDetails staff={selectedStaff} onEdit={(staff) => { setEditingStaff(staff); setViewMode('edit'); }} onDelete={(staff) => setDeletingStaff(staff)} onClose={() => setSelectedStaffId(null)} />
          )}
        </section>
      </main>

      <DeleteModal staff={deletingStaff} onConfirm={handleDeleteSubmit} onCancel={() => setDeletingStaff(null)} submitting={submitting} />
    </div>
  );
}
```

---

⬅️ **Previous**: [05. Setting Up React Client](./05-setting-up-react-client.md) | ➡️ **Next Step**: [07. Running & Testing Full-Stack](./07-running-and-testing-full-stack.md)
