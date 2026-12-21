
import './EmptyState.css';

export default function EmptyState({
  icon = '📂',
  title = 'No Data Found',
  description = 'There are no records available right now.',
  actionText,
  onAction
}) {
  return (
    <div className="empty-state-container">

      <div className="empty-state-icon">
        {icon}
      </div>

      <h3 className="empty-state-title">
        {title}
      </h3>

      <p className="empty-state-description">
        {description}
      </p>

      {actionText && onAction && (
        <button
          type="button"
          className="empty-state-button"
          onClick={onAction}
        >
          <span>+</span>
          {actionText}
        </button>
      )}

    </div>
  );
}
