
import './FormField.css';

export default function FormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  options = [],
  error,
  required = false,
  disabled = false,
  rows = 4,
  hint,
  ...rest
}) {
  const commonProps = {
    id: name,
    name,
    value: value ?? '',
    onChange,
    placeholder,
    disabled,
    required,
    'aria-invalid': !!error,
    'aria-describedby': error
      ? `${name}-error`
      : hint
        ? `${name}-hint`
        : undefined,
    ...rest
  };

  return (
    <div className="form-field">

      {label && (
        <label htmlFor={name} className="form-field-label">
          {label}
          {required && <span className="required-star">*</span>}
        </label>
      )}

      {type === 'select' ? (

        <select
          {...commonProps}
          className={`form-field-control ${error ? 'has-error' : ''}`}
        >
          <option value="">
            {placeholder || `Select ${label || 'option'}`}
          </option>

          {options.map((option) => {
            const optionValue =
              typeof option === 'string' ? option : option.value;

            const optionLabel =
              typeof option === 'string' ? option : option.label;

            return (
              <option key={optionValue} value={optionValue}>
                {optionLabel}
              </option>
            );
          })}
        </select>

      ) : type === 'textarea' ? (

        <textarea
          {...commonProps}
          rows={rows}
          className={`form-field-control form-field-textarea ${
            error ? 'has-error' : ''
          }`}
        />

      ) : (

        <input
          {...commonProps}
          type={type}
          className={`form-field-control ${
            error ? 'has-error' : ''
          }`}
        />

      )}

      {hint && !error && (
        <small id={`${name}-hint`} className="form-field-hint">
          {hint}
        </small>
      )}

      {error && (
        <small id={`${name}-error`} className="form-field-error">
          {error}
        </small>
      )}

    </div>
  );
}
