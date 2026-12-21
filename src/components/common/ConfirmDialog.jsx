
import './ConfirmDialog.css';

export default function ConfirmDialog({
  isOpen,
  title = 'Confirm Delete',
  message = 'Are you sure you want to delete this record?',
  confirmText = 'Delete',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  loading = false
}) {
  if (!isOpen) return null;

  const handleOverlayClick = () => {
    if (!loading) {
      onCancel?.();
    }
  };

  return (
    <div
      className="confirm-overlay"
      onClick={handleOverlayClick}
    >
      <div
        className="confirm-dialog"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
      >
        <div className="confirm-icon">!</div>

        <div className="confirm-content">
          <h3 id="confirm-title">{title}</h3>
          <p>{message}</p>
        </div>

        <div className="confirm-actions">
          <button
            type="button"
            className="confirm-cancel"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelText}
          </button>

          <button
            type="button"
            className="confirm-delete"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? 'Deleting...' : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
