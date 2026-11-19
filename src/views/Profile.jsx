import {useEffect, useState} from 'react';
import {useUser} from '../hooks/apiHooks';

// Profiilinäkymä (/profile), joka hakee kirjautuneen käyttäjän tiedot tokenin avulla
const Profile = () => {
  const [user, setUser] = useState(null);
  const {getUserByToken} = useUser();

  useEffect(() => {
    const fetchUser = async () => {
      // Haetaan tallennettu JWT-token selaimen localStoragesta
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const userResult = await getUserByToken(token);
          setUser(userResult.user);
        } catch (error) {
          console.error('Error fetching user:', error.message);
        }
      }
    };

    fetchUser();
  }, [getUserByToken]);

  return (
    <>
      <h2>Profile</h2>
      {user ? (
        <div>
          <p>Username: {user.username}</p>
          <p>Email: {user.email}</p>
          <p>User level: {user.level_name}</p>
          <p>Created: {new Date(user.created_at).toLocaleString('fi-FI')}</p>
        </div>
      ) : (
        <p>Not logged in.</p>
      )}
    </>
  );
};

export default Profile;
