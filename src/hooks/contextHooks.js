import {useContext} from 'react';
import {UserContext} from '../contexts/UserContext';

// Custom hook UserContextin käyttämiseen komponenteissa.
// Varmistaa samalla, että komponentti on UserProviderin sisällä.
const useUserContext = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUserContext must be used within an UserProvider');
  }

  return context;
};

export {useUserContext};
