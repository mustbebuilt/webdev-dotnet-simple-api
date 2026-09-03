import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function DeleteModal({ staff, onConfirm, onCancel, submitting }) {
  if (!staff) return null;

  return (
    <div className="modal-backdrop" onClick={() => !submitting && onCancel()}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-danger">
            <AlertTriangle size={20} />
            <h3>Delete Staff Member</h3>
          </div>
          <button className="btn-icon" onClick={() => !submitting && onCancel()}>
            <X size={16} />
          </button>
        </div>

        <div className="modal-body">
          <p>
            Are you sure you want to delete <strong>{staff.firstName} {staff.lastName}</strong> ({staff.email})?
          </p>
          <p className="modal-subtext">
            This will remove the record directly from the SQLite database.
          </p>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onCancel} disabled={submitting}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={submitting}>
            {submitting ? 'Deleting...' : 'Confirm Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
