import React, { useState, useEffect, useCallback, useMemo } from 'react';
import StaffList from './components/StaffList';
import StaffDetails from './components/StaffDetails';
import StaffForm from './components/StaffForm';
import DeleteModal from './components/DeleteModal';
import Notification from './components/Notification';
import { Users, Sparkles, RefreshCw, Server } from 'lucide-react';

const API_BASE = '/api/staff';

export default function App() {
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStaffId, setSelectedStaffId] = useState(null);
  
  // Right-pane mode: 'details' | 'create' | 'edit'
  const [viewMode, setViewMode] = useState('details');
  const [editingStaff, setEditingStaff] = useState(null);
  const [deletingStaff, setDeletingStaff] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  
  // Search & Filter state
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  
  // Notification state
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification((curr) => (curr?.message === message ? null : curr));
    }, 4000);
  };

  // Helper to extract clean error message from API response
  const parseErrorMessage = async (response, defaultMsg) => {
    try {
      const text = await response.text();
      try {
        const json = JSON.parse(text);
        return json.message || json.title || json.detail || defaultMsg;
      } catch {
        return text || defaultMsg;
      }
    } catch {
      return defaultMsg;
    }
  };

  // Fetch all staff members from .NET SQLite API
  const fetchStaff = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(API_BASE);
      if (response.ok) {
        const data = await response.json();
        setStaffList(data);
      } else {
        const msg = await parseErrorMessage(response, 'Failed to fetch staff from API');
        showNotification(msg, 'error');
      }
    } catch (err) {
      showNotification('Unable to connect to .NET API on port 5178', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStaff();
  }, [fetchStaff]);

  // Client-side instant filtered list (demonstrating SPA reactive UI)
  const filteredStaff = useMemo(() => {
    return staffList.filter((item) => {
      const matchesSearch =
        !search.trim() ||
        item.firstName?.toLowerCase().includes(search.toLowerCase()) ||
        item.lastName?.toLowerCase().includes(search.toLowerCase()) ||
        item.email?.toLowerCase().includes(search.toLowerCase()) ||
        item.jobTitle?.toLowerCase().includes(search.toLowerCase());

      const matchesDept =
        !department ||
        item.department?.toLowerCase() === department.toLowerCase();

      return matchesSearch && matchesDept;
    });
  }, [staffList, search, department]);

  // Get currently selected staff member
  const selectedStaff = useMemo(() => {
    return staffList.find((s) => s.staffId === selectedStaffId) || null;
  }, [staffList, selectedStaffId]);

  // Handle selecting a staff member (Master -> Detail)
  const handleSelectStaff = (id) => {
    setSelectedStaffId(id);
    setViewMode('details');
  };

  // Switch right-pane to "Create" mode
  const handleAddNew = () => {
    setSelectedStaffId(null);
    setEditingStaff(null);
    setViewMode('create');
  };

  // Switch right-pane to "Edit" mode
  const handleEdit = (staff) => {
    setEditingStaff(staff);
    setSelectedStaffId(staff.staffId);
    setViewMode('edit');
  };

  // Submit Create (POST /api/staff)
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
        showNotification(`Created ${created.firstName} ${created.lastName} successfully!`);
        await fetchStaff();
        setSelectedStaffId(created.staffId);
        setViewMode('details');
      } else {
        const msg = await parseErrorMessage(response, 'Failed to create staff member');
        showNotification(msg, 'error');
      }
    } catch (err) {
      showNotification('Network error while creating staff', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  // Submit Update (PUT /api/staff/{id})
  const handleUpdateSubmit = async (formData) => {
    if (!editingStaff) return;
    setSubmitting(true);
    try {
      const response = await fetch(`${API_BASE}/${editingStaff.staffId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          staffId: editingStaff.staffId,
          ...formData
        })
      });

      if (response.ok || response.status === 204) {
        showNotification(`Updated ${formData.firstName} ${formData.lastName}!`);
        await fetchStaff();
        setViewMode('details');
      } else {
        const msg = await parseErrorMessage(response, 'Failed to update staff member');
        showNotification(msg, 'error');
      }
    } catch (err) {
      showNotification('Network error while updating staff', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  // Submit Delete (DELETE /api/staff/{id})
  const handleDeleteSubmit = async () => {
    if (!deletingStaff) return;
    setSubmitting(true);
    try {
      const response = await fetch(`${API_BASE}/${deletingStaff.staffId}`, {
        method: 'DELETE'
      });

      if (response.ok || response.status === 204) {
        showNotification(`Deleted ${deletingStaff.firstName} ${deletingStaff.lastName}`);
        if (selectedStaffId === deletingStaff.staffId) {
          setSelectedStaffId(null);
          setViewMode('details');
        }
        setDeletingStaff(null);
        await fetchStaff();
      } else {
        const msg = await parseErrorMessage(response, 'Failed to delete staff member');
        showNotification(msg, 'error');
      }
    } catch (err) {
      showNotification('Network error while deleting staff', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="spa-app">
      {/* Top Navbar */}
      <header className="spa-navbar">
        <div className="navbar-brand">
          <div className="brand-icon">
            <Users size={22} />
          </div>
          <div>
            <h1>Staff Manager SPA</h1>
            <p className="brand-subtitle">Single Page Application with ASP.NET Core & SQLite</p>
          </div>
        </div>

        <div className="navbar-right">
          <button className="btn btn-secondary btn-sm" onClick={fetchStaff} title="Refresh Staff Data">
            <RefreshCw size={14} className={loading ? 'spinning' : ''} />
            <span>Refresh</span>
          </button>
        </div>
      </header>

      {/* Reactive Notification Banner */}
      <Notification
        notification={notification}
        onDismiss={() => setNotification(null)}
      />

      {/* Master-Detail SPA Layout */}
      <main className="spa-main-layout">
        {/* Left Master Pane: Staff List Component */}
        <section className="spa-master-pane">
          <StaffList
            staff={filteredStaff}
            selectedId={selectedStaffId}
            onSelectStaff={handleSelectStaff}
            onAddNew={handleAddNew}
            onEdit={handleEdit}
            onDelete={(staff) => setDeletingStaff(staff)}
            search={search}
            onSearchChange={setSearch}
            department={department}
            onDepartmentChange={setDepartment}
          />
        </section>

        {/* Right Detail Pane: Dynamic View Switching (Details vs Form) */}
        <section className="spa-detail-pane">
          {viewMode === 'create' && (
            <StaffForm
              isEditMode={false}
              onSubmit={handleCreateSubmit}
              onCancel={() => setViewMode('details')}
              submitting={submitting}
            />
          )}

          {viewMode === 'edit' && editingStaff && (
            <StaffForm
              initialData={editingStaff}
              isEditMode={true}
              onSubmit={handleUpdateSubmit}
              onCancel={() => setViewMode('details')}
              submitting={submitting}
            />
          )}

          {viewMode === 'details' && (
            <StaffDetails
              staff={selectedStaff}
              onEdit={handleEdit}
              onDelete={(staff) => setDeletingStaff(staff)}
              onClose={() => setSelectedStaffId(null)}
            />
          )}
        </section>
      </main>

      {/* Delete Confirmation Dialog Component */}
      <DeleteModal
        staff={deletingStaff}
        onConfirm={handleDeleteSubmit}
        onCancel={() => setDeletingStaff(null)}
        submitting={submitting}
      />
    </div>
  );
}
