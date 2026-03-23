import axios from "axios";

const cryptoAPI = async () => {
  try {
    const response = await axios.get(
      "https://api.coingecko.com/api/v3/coins/markets",
      {
        params: {
          vs_currency: "usd",
          order: "market_cap_desc",
          per_page: 100,
          page: 1
        }
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error fetching Coins:", error);
    return [];
  }
};

export default cryptoAPI;

export const searchCoin = async (term) => {
  try {

    const searchResponse = await axios.get(
      "https://api.coingecko.com/api/v3/search",
      {
        params: {
          query: term,
        }
      }
    );

    const coins = searchResponse.data.coins;

    if (!coins || coins.length === 0) {
      return [];
    }

    const ids = coins
      .map((coin) => coin.id)
      .join(",");

    const marketResponse = await axios.get(
      "https://api.coingecko.com/api/v3/coins/markets",
      {
        params: {
          vs_currency: "usd",
          ids: ids
        }
      }
    );

    console.log('market response', marketResponse)
    return marketResponse.data;

  } catch (error) {
    console.error("Error fetching Coins:", error);
    return [];
  }
};

export const fetchChart = async (id) => {
  const res = await fetch(
    `https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=30`
  );
  const data = await res.json();
  return data;
};

// import axios from 'axios'

// const cryptoAPI = async () => {
//     try {
//         const response = await axios.get('https://api.coingecko.com/api/v3/coins/markets', {
//             params: {
//                 vs_currency: "usd",
//                 per_page: 10,
//                 page: 1
//             }
//         })
//         return response.data
//     } catch (error) {
//         console.error("Error fetching Coins:", error);
//         return [];
//     }
// }

// export default cryptoAPI
