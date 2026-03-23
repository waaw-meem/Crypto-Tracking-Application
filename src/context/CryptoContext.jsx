import { createContext, useState } from "react";
import cryptoAPI, { fetchChart, searchCoin } from "../api/crypto";

const CryptoContext = createContext();

export const CryptoProvider = ({ children }) => {

  const [coins, setCoins] = useState([]);
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const coinsPerPage = 20;

  const indexOfLastCoin = currentPage * coinsPerPage;
  const indexOfFirstCoin = indexOfLastCoin - coinsPerPage;

  const currentCoins = coins.slice(indexOfFirstCoin, indexOfLastCoin);
  const totalPages = Math.ceil(coins.length / coinsPerPage);

  const fetchCoins = async () => {
    setLoading(true);
    const data = await cryptoAPI();
    setCoins(data);
    setLoading(false);
  };

  const search = async (term) => {
    setLoading(true);
    const data = await searchCoin(term);
    setCoins(data);
    setCurrentPage(1);
    setLoading(false);
  };

  const changePage = (page) => {
    setCurrentPage(page);
  };

  const openModal = async (coin) => {
    setSelectedCoin(coin);
    const data = await fetchChart(coin.id);
    setChartData(data.prices);
  };

  const closeModal = () => {
    setSelectedCoin(null);
  };

  return (
    <CryptoContext.Provider
      value={{
        currentCoins,
        totalPages,
        currentPage,
        loading,
        fetchCoins,
        search,
        changePage,
        openModal,
        closeModal,
        selectedCoin,
        chartData
      }}
    >
      {children}
    </CryptoContext.Provider>
  );
};

export default CryptoContext;