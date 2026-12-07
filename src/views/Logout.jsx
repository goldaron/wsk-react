import {useEffect} from 'react';
import {useUserContext} from '../hooks/contextHooks';

// Uloskirjautumisnäkymä (/logout), joka kutsuu automaattisesti kontekstin handleLogout-funktiota
const Logout = () => {
  const {handleLogout} = useUserContext();

  useEffect(() => {
    handleLogout();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="space-y-2">
      <h2 className="text-2xl font-bold">Logout</h2>
      <p className="text-slate-600 dark:text-slate-300">Logging out...</p>
    </section>
  );
};

export default Logout;
