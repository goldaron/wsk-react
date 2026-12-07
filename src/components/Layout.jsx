import {useEffect} from 'react';
import {Link, Outlet} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';

// Jaettu asettelukomponentti (Layout), tyylitelty Tailwind CSS -luokilla
const Layout = () => {
  const {user, handleAutoLogin} = useUserContext();

  // Tarkistetaan sovelluksen käynnistyessä, löytyykö localStoragesta voimassa oleva token
  useEffect(() => {
    handleAutoLogin();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="space-y-6">
      <header className="border-b border-slate-300 pb-4 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-bold tracking-tight">My App</h1>
          <nav aria-label="Main navigation">
            {/* *: luokat tyylittelevät ul-elementin suorat li-lapsielementit */}
            <ul className="m-0 flex list-none flex-wrap gap-3 p-0 *:rounded-lg *:bg-slate-200/70 *:transition hover:*:bg-slate-300/80 dark:*:bg-slate-800 dark:hover:*:bg-slate-700">
              <li>
                <Link
                  to="/"
                  className="block px-3.5 py-2 text-sm font-semibold no-underline"
                >
                  Home
                </Link>
              </li>
              {/* Jos käyttäjä on kirjautunut, näytetään Profile, Upload ja Logout; muuten Login */}
              {user ? (
                <>
                  <li>
                    <Link
                      to="/profile"
                      className="block px-3.5 py-2 text-sm font-semibold no-underline"
                    >
                      Profile
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/upload"
                      className="block px-3.5 py-2 text-sm font-semibold no-underline"
                    >
                      Upload
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/logout"
                      className="block px-3.5 py-2 text-sm font-semibold no-underline"
                    >
                      Logout
                    </Link>
                  </li>
                </>
              ) : (
                <li>
                  <Link
                    to="/login"
                    className="block px-3.5 py-2 text-sm font-semibold no-underline"
                  >
                    Login
                  </Link>
                </li>
              )}
            </ul>
          </nav>
        </div>
      </header>
      <main>
        {/* Outlet on paikkamerkki, johon aktiivisen reitin sisältö renderöidään */}
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
