import {useEffect} from 'react';
import {useUserContext} from '../hooks/contextHooks';

// Uloskirjautumisnäkymä (/logout), joka kutsuu automaattisesti kontekstin handleLogout-funktiota
const Logout = () => {
  const {handleLogout} = useUserContext();

  useEffect(() => {
    handleLogout();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <h2>Logout</h2>
      <p>Logging out...</p>
    </>
  );
};

export default Logout;
