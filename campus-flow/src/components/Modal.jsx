import { createPortal } from 'react-dom';
import { useEffect } from 'react';
import Icon from './Icons.jsx';

// Reusable modal rendered into document.body via a portal (bonus A)
export default function Modal({ title, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return createPortal(
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{title}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close"><Icon name="close" /></button>
        </div>
        {children}
      </div>
    </div>,
    document.body
  );
}

export function ConfirmModal({ title = 'Are you sure?', message, confirmText = 'Delete', onConfirm, onCancel }) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="confirm-text">{message}</p>
      <div className="row end">
        <button className="btn ghost" onClick={onCancel}>Cancel</button>
        <button className="btn solid-danger" onClick={onConfirm}>{confirmText}</button>
      </div>
    </Modal>
  );
}
