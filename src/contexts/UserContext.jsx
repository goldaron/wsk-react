import PropTypes from 'prop-types';
import {createContext, useState} from 'react';
import {useLocation, useNavigate} from 'react-router';
import {useAuthentication, useUser} from '../hooks/apiHooks';

const UserContext = createContext(null);

// Kontekstin tarjoaja (Provider), joka jakaa kirjautuneen käyttäjän tilan ja funktiot koko sovellukselle
const UserProvider = ({children}) => {
  const [user, setUser] = useState(null);
  const {postLogin} = useAuthentication();
  const {getUserByToken} = useUser();
  const navigate = useNavigate();
  const location = useLocation();

  // Kirjautumisfunktio: lähettää tunnukset API:lle, tallentaa tokenin ja asettaa käyttäjän tilaan
  const handleLogin = async (credentials) => {
    try {
      const loginResult = await postLogin(credentials);
      localStorage.setItem('token', loginResult.token);
      setUser(loginResult.user);
      navigate('/');
    } catch (error) {
      alert(error.message);
    }
  };

  // Uloskirjautumisfunktio: poistaa tokenin localStoragesta, nollaa käyttäjätilan ja ohjaa etusivulle
  const handleLogout = () => {
    try {
      localStorage.removeItem('token');
      setUser(null);
      navigate('/');
    } catch (error) {
      alert(error.message);
    }
  };

  // Automaattinen kirjautuminen sovelluksen latautuessa, jos localStoragessa on voimassa oleva token
  const handleAutoLogin = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const userResult = await getUserByToken(token);
        setUser(userResult.user);
        // Ohjataan takaisin sille sivulle, jolla käyttäjä oli ennen sivun päivitystä (refresh)
        navigate(location.pathname);
      }
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <UserContext.Provider
      value={{user, handleLogin, handleLogout, handleAutoLogin}}
    >
      {children}
    </UserContext.Provider>
  );
};

UserProvider.propTypes = {
  children: PropTypes.node,
};

// eslint-disable-next-line react-refresh/only-export-components
export {UserProvider, UserContext};
