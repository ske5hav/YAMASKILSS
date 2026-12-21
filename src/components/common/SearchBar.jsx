
import { Search, X } from 'lucide-react';
import './SearchBar.css';

export default function SearchBar({
  value = '',
  onChange,
  placeholder = 'Search...',
  width = '100%',
  disabled = false,
}) {
  const handleChange = (newValue) => {
    onChange?.(newValue);
  };

  return (
    <div className="searchbar-wrapper" style={{ width }}>

      <Search size={18} className="searchbar-icon" />

      <input
        type="text"
        className="searchbar-input"
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        aria-label={placeholder}
      />

      {value && (
        <button
          type="button"
          className="searchbar-clear"
          onClick={() => handleChange('')}
          aria-label="Clear search"
          disabled={disabled}
        >
          <X size={17} />
        </button>
      )}

    </div>
  );
}
