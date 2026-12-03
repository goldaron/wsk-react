import {useCallback, useEffect, useState} from 'react';
import {fetchData} from '../utils/fetchData';

// Oma custom hook mediatiedostojen hakemiseen ja uuden median tallentamiseen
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

  // Tallentaa ladatun tiedoston metatiedot (otsikko, kuvaus, tiedostonimi, koko, tyyppi) Media API:in
  const postMedia = async (file, inputs, token) => {
    // Luodaan Media API:n odottama objekti yhdistämällä lomakkeen tiedot (inputs) ja tiedostopalvelimen vastaus (file.data)
    const mediaObject = {
      title: inputs.title,
      description: inputs.description,
      filename: file.data.filename,
      media_type: file.data.media_type,
      filesize: file.data.filesize,
    };

    const fetchOptions = {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(mediaObject),
    };

    const mediaResult = await fetchData(
      import.meta.env.VITE_MEDIA_API + '/media',
      fetchOptions,
    );
    return mediaResult;
  };

  return {mediaArray, postMedia};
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

// Custom hook fyysisen tiedoston lähettämiseen tiedostopalvelimelle (Upload API) FormData-objektina
const useFile = () => {
  const postFile = async (file, token) => {
    // Luodaan FormData-objekti ja liitetään valittu tiedosto avaimella 'file'
    const formData = new FormData();
    formData.append('file', file);

    // Huom: Content-Type-otsaketta EI aseteta käsin FormDataa käytettäessä,
    // selain asettaa multipart/form-data ja boundary-arvon automaattisesti
    const fetchOptions = {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + token,
      },
      body: formData,
    };

    const fileResult = await fetchData(
      import.meta.env.VITE_UPLOAD_SERVER + '/upload',
      fetchOptions,
    );
    return fileResult;
  };

  return {postFile};
};

export {useMedia, useAuthentication, useUser, useFile};
