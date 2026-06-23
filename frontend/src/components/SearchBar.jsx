import { FaSearch } from "react-icons/fa";

function SearchBar({
  searchTerm,
  setSearchTerm,
}) {
  return (
    <div className="search-container">

      <div className="search-input-wrapper">
        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search books by title, author..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
          className="search-input"
        />
      </div>

    </div>
  );
}

export default SearchBar;