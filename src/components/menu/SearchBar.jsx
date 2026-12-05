import "./SearchBar.css";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <i className="fas fa-magnifying-glass" aria-hidden="true"></i>
      <input
        type="search"
        placeholder="Buscar platillo o bebida"
        aria-label="Buscar en el menú"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button type="button" aria-label="Borrar búsqueda" onClick={() => onChange("")}>
          <i className="fas fa-xmark"></i>
        </button>
      )}
    </div>
  );
}
