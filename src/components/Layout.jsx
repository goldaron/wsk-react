import {useEffect} from 'react';
import {Link, Outlet} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';

// Jaettu asettelukomponentti (Layout), joka tarkistaa automaattisen kirjautumisen
// ja näyttää navigaatiolinkit sen mukaan, onko käyttäjä kirjautunut sisään
const Layout = () => {
  const {user, handleAutoLogin} = useUserContext();

  // Tarkistetaan sovelluksen käynnistyessä, löytyykö localStoragesta voimassa oleva token
  useEffect(() => {
    handleAutoLogin();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div>
      <header>
        <h1>My App</h1>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            {/* Jos käyttäjä on kirjautunut, näytetään Profile, Upload ja Logout; muuten Login */}
            {user ? (
              <>
                <li>
                  <Link to="/profile">Profile</Link>
                </li>
                <li>
                  <Link to="/upload">Upload</Link>
                </li>
                <li>
                  <Link to="/logout">Logout</Link>
                </li>
              </>
            ) : (
              <li>
                <Link to="/login">Login</Link>
              </li>
            )}
          </ul>
        </nav>
      </header>
      <main>
        {/* Outlet on paikkamerkki, johon aktiivisen reitin sisältö renderöidään */}
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
