import CryptoCard from './CryptoCard'
import "./CryptoList.css";

const CryptoList = ({coins,openModal}) => {

    const renderedCoins = coins.map((coin)=>{
        return <CryptoCard coin={coin} key={coin.id} openModal={openModal}/>
    })

  return (
    <div className='crypto-grid'>
      {renderedCoins}
    </div>
  )
}

export default CryptoList