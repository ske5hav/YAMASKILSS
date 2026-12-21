
import './Card.css';

export default function Card({
  title,
  subtitle,
  action,
  children,
  className = '',
  hover = false
}) {
  return (
    <section
      className={`card ${hover ? 'card-hover' : ''} ${className}`}
    >

      {/* CARD HEADER */}
      {(title || action) && (
        <header className="card-head">

          <div>
            {title && <h3>{title}</h3>}

            {subtitle && <p>{subtitle}</p>}
          </div>

          {action}

        </header>
      )}

      {/* CARD CONTENT */}
      {children}

    </section>
  );
}
