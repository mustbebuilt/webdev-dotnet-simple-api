import React from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function Notification({ notification, onDismiss }) {
  if (!notification) return null;

  const isSuccess = notification.type === 'success';

  return (
    <div className={`notification-banner ${isSuccess ? 'success' : 'error'}`}>
      <div className="notification-content">
        {isSuccess ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
        <span>{notification.message}</span>
      </div>
      <button className="notification-close" onClick={onDismiss}>
        <X size={14} />
      </button>
    </div>
  );
}
