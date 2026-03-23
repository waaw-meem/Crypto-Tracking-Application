import useCrypto from "../hook/useCrypto";
import "./CryptoCard.css"

const CryptoCard = ({ coin }) => {

    const { openModal } = useCrypto();

  
  return (
    <div className="crypto-card group" onClick={() => openModal(coin)}>
      
      <div className="card-top">
        <div className="coin-details">
          <img src={coin?.image} alt={coin?.name} className="coin-img" />
          <div className="text-info">
            <h3 className="coin-name">{coin?.name}</h3>
            <span className="coin-symbol">{coin?.symbol?.toUpperCase()}</span>
          </div>
        </div>
        <span className="rank">#{coin?.market_cap_rank}</span>
      </div>

      <div className="price-row">
        <h2 className="price">${coin?.current_price?.toLocaleString()}</h2>
        <span className={
            coin?.price_change_percentage_24h > 0
            ? "change positive"
            : "change negative"
        }>
          {coin?.price_change_percentage_24h?.toFixed(2)}%
        </span>
      </div>

      <div className="extra-stats">
        <div className="stat">
          <span>Market Cap</span>
          <strong>${coin?.market_cap?.toLocaleString()}</strong>
        </div>
        <div className="stat">
          <span>24h Volume</span>
          <strong>${coin?.total_volume?.toLocaleString()}</strong>
        </div>
        <div className="stat">
          <span>24h High</span>
          <strong>${coin?.high_24h?.toLocaleString()}</strong>
        </div>
      </div>

    </div>
  )
}

export default CryptoCard