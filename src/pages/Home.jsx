import { useEffect } from "react";
import SearchBar from "../components/SearchBar";
import CryptoList from "../components/CryptoList";
import Modal from "../components/Modal";
import Loader from "../components/Loader";
import useCrypto from "../hook/useCrypto";
import "./Home.css"

const Home = () => {

  const {
    currentCoins,
    totalPages,
    currentPage,
    loading,
    fetchCoins,
    search,
    changePage,
    openModal,
    selectedCoin,
    chartData,
    closeModal
  } = useCrypto();

  useEffect(() => {
    fetchCoins();
  }, []);

  return (
    <div className="app-container">

      <header className="header">
        <h1>Crypto Price Tracker</h1>
      </header>

      <SearchBar onUserSearch={search} />

      {loading ? (
        <Loader />
      ) : (
        <>
          <CryptoList coins={currentCoins} />

          <div className="pagination">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => changePage(i + 1)}
                className={currentPage === i + 1 ? "active-page" : ""}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </>
      )}

      {selectedCoin && <Modal />}

    </div>
  );
};

export default Home;