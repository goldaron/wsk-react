import {useCallback, useEffect, useState} from 'react';
import {fetchData} from '../utils/fetchData';

// Oma custom hook mediatiedostojen ja niiden julkaisijoiden hakemiseen rajapinnasta
const useMedia = () => {
  const [mediaArray, setMediaArray] = useState([]);

  useEffect(() => {
    const getMedia = async () => {
      try {
        const mediaData = await fetchData(
          import.meta.env.VITE_MEDIA_API + '/media',
        );

        const mediaWithUsers = await Promise.all(
          mediaData.map(async (item) => {
            const userData = await fetchData(
              import.meta.env.VITE_AUTH_API + '/users/' + item.user_id,
            );
            return {...item, username: userData.username};
          }),
        );

        setMediaArray(mediaWithUsers);
      } catch (error) {
        console.error('Error fetching media:', error);
      }
    };

    getMedia();
  }, []);

  return {mediaArray};
};

// Custom hook kirjautumiseen (autentikaatioon)
const useAuthentication = () => {
  // Lähettää käyttäjätunnuksen ja salasanan Auth API:n /auth/login-päätepisteeseen
  const postLogin = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };
    const loginResult = await fetchData(
      import.meta.env.VITE_AUTH_API + '/auth/login',
      fetchOptions,
    );
    return loginResult;
  };

  return {postLogin};
};

// Custom hook käyttäjätietojen hakemiseen ja uuden käyttäjän rekisteröintiin
const useUser = () => {
  // Hakee kirjautuneen käyttäjän tiedot JWT-tokenin perusteella (/users/token)
  const getUserByToken = useCallback(async (token) => {
    const fetchOptions = {
      headers: {
        Authorization: 'Bearer ' + token,
      },
    };
    const userResult = await fetchData(
      import.meta.env.VITE_AUTH_API + '/users/token',
      fetchOptions,
    );
    return userResult;
  }, []);

  // Rekisteröi uuden käyttäjän Auth API:n /users-päätepisteeseen
  const postUser = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };
    const registerResult = await fetchData(
      import.meta.env.VITE_AUTH_API + '/users',
      fetchOptions,
    );
    return registerResult;
  };

  return {getUserByToken, postUser};
};

export {useMedia, useAuthentication, useUser};
