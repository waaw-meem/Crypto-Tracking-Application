import { useContext } from 'react';
import CryptoContext from '../context/CryptoContext';

function useCryptoContext() {
  return useContext(CryptoContext);
}

export default useCryptoContext;