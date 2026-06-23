import { useEffect, useState } from "react";
import BookCard from "../components/BookCard";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import Loading from "../components/Loading";
import API from "../services/api";

function Products() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const booksPerPage = 8;

  useEffect(() => {
    fetchBooks();
  }, []);

  useEffect(() => {
    filterBooks();
  }, [searchTerm, books]);

  const fetchBooks = async () => {
    try {
      const res = await API.get("/products");

      setBooks(res.data);
      setFilteredBooks(res.data);

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const filterBooks = () => {
    const filtered = books.filter((book) =>
      book.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );

    setFilteredBooks(filtered);
    setCurrentPage(1);
  };

  const addToCart = (book) => {
    console.log("Added To Cart", book);
  };

  const addToWishlist = (book) => {
    console.log("Added To Wishlist", book);
  };

  const indexOfLastBook =
    currentPage * booksPerPage;

  const indexOfFirstBook =
    indexOfLastBook - booksPerPage;

  const currentBooks =
    filteredBooks.slice(
      indexOfFirstBook,
      indexOfLastBook
    );

  const totalPages = Math.ceil(
    filteredBooks.length / booksPerPage
  );

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="products-page">

      <div className="products-header">
        <h1>Our Books Collection</h1>

        <p>
          Explore thousands of books from
          different categories.
        </p>
      </div>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <div className="products-grid">

        {currentBooks.length > 0 ? (
          currentBooks.map((book) => (
            <BookCard
              key={book._id}
              book={book}
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          ))
        ) : (
          <h2 className="no-books">
            No Books Found
          </h2>
        )}

      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />

    </div>
  );
}

export default Products;