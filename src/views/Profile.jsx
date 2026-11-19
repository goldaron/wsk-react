import {useUserContext} from '../hooks/contextHooks';

// Profiilinäkymä (/profile), joka lukee kirjautuneen käyttäjän tiedot suoraan UserContextista
const Profile = () => {
  const {user} = useUserContext();

  return (
    <>
      <h2>Profile</h2>
      {user && (
        <div>
          <p>Username: {user.username}</p>
          <p>Email: {user.email}</p>
          <p>User level: {user.level_name}</p>
          <p>Created: {new Date(user.created_at).toLocaleString('fi-FI')}</p>
        </div>
      )}
    </>
  );
};

export default Profile;
