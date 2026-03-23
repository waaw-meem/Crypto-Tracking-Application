import ReactDOM from "react-dom";
import Chart from "./Chart";
import useCrypto from "../hook/useCrypto";
import "./Modal.css"

const Modal = () => {

  
  const { selectedCoin, chartData, closeModal } = useCrypto();
  
  if (!selectedCoin) return null;
  const isNegative = selectedCoin.price_change_percentage_24h < 0;

  return ReactDOM.createPortal(
    <div className="modal-overlay">

      <div className={`crypto-modal ${isNegative ? "negative-bg" : ""}`}>


        <div className="modal-header">
          <div className="coin-info">
            <img
              src={selectedCoin.image}
              className="coin-logo"
              alt={selectedCoin.name}
            />
            <div>
              <h2>
                {selectedCoin.name}{" "}
                <span>({selectedCoin.symbol.toUpperCase()})</span>
              </h2>
              <p className="rank">
                Rank #{selectedCoin.market_cap_rank}
              </p>
            </div>
          </div>

          <button className="close-btn" onClick={closeModal}>✕</button>
        </div>


        <div className="price-section">
          <h1>
            ${selectedCoin.current_price?.toLocaleString()}
          </h1>

          <span className={`price-change ${isNegative ? "negative" : "positive"}`}>
            {selectedCoin.price_change_percentage_24h?.toFixed(2)}% (24h)
          </span>
        </div>


        <div className="mini-stats">
          <div className="stat-card">
            <p>24h</p>
            <span>
              {selectedCoin.price_change_percentage_24h?.toFixed(2)}%
            </span>
          </div>

          <div className="stat-card">
            <p>High 24h</p>
            <span>
              ${selectedCoin.high_24h?.toLocaleString()}
            </span>
          </div>

          <div className="stat-card">
            <p>Low 24h</p>
            <span>
              ${selectedCoin.low_24h?.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="chart-section">
          <div className="chart-header">
            <h3>Price History</h3>
            <span className="chart-price">
              ${selectedCoin.current_price?.toLocaleString()}
            </span>
          </div>

          <div className="chart-placeholder">
            {chartData?.length ? (
              <Chart data={chartData} isNegative={isNegative} />
            ) : (
              "Loading Chart..."
            )}
          </div>
        </div>


        <div className="market-stats">
          <h3>Market Stats</h3>

          <div className="stats-grid">
            <div className="market-card">
              <p>Market Cap</p>
              <span>${selectedCoin.market_cap?.toLocaleString()}</span>
            </div>

            <div className="market-card">
              <p>24h Volume</p>
              <span>${selectedCoin.total_volume?.toLocaleString()}</span>
            </div>

            <div className="market-card">
              <p>Fully Diluted</p>
              <span>${selectedCoin.fully_diluted_valuation?.toLocaleString()}</span>
            </div>

            <div className="market-card">
              <p>Circulating Supply</p>
              <span>
                {selectedCoin.circulating_supply?.toLocaleString()}
              </span>
            </div>

            <div className="market-card">
              <p>Max Supply</p>
              <span>
                {selectedCoin.max_supply
                  ? selectedCoin.max_supply.toLocaleString()
                  : "Unlimited"}
              </span>
            </div>

            <div className="market-card">
              <p>Total Supply</p>
              <span>
                {selectedCoin.total_supply?.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

      </div>

    </div>,
    document.getElementById("detail-modal")
  );
};

export default Modal;