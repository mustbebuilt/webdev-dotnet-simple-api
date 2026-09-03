import React from 'react';
import { Search, UserPlus, Trash2, Edit3, User, CheckCircle2, XCircle } from 'lucide-react';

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

      {/* Instant Filters (SPA reactive filtering) */}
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

      {/* List / Table */}
      <div className="list-container">
        {staff.length === 0 ? (
          <div className="empty-state">No staff members found matching your filters.</div>
        ) : (
          <ul className="staff-items">
            {staff.map((member) => {
              const isSelected = member.staffId === selectedId;
              return (
                <li
                  key={member.staffId}
                  className={`staff-item ${isSelected ? 'selected' : ''}`}
                  onClick={() => onSelectStaff(member.staffId)}
                >
                  <div className="staff-avatar">
                    {(member.firstName?.[0] || 'U')}{(member.lastName?.[0] || '')}
                  </div>

                  <div className="staff-info">
                    <div className="staff-name-row">
                      <span className="staff-name">
                        {member.firstName} {member.lastName}
                      </span>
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
                    <button
                      className="btn-icon"
                      title="Edit"
                      onClick={() => onEdit(member)}
                    >
                      <Edit3 size={15} />
                    </button>
                    <button
                      className="btn-icon delete"
                      title="Delete"
                      onClick={() => onDelete(member)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
