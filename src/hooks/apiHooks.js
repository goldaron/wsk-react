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

  // Poistaa mediatiedoston Media API:sta tunnisteen (id) perusteella
  const deleteMedia = async (id, token) => {
    const fetchOptions = {
      method: 'DELETE',
      headers: {
        Authorization: 'Bearer ' + token,
      },
    };
    const deleteResult = await fetchData(
      import.meta.env.VITE_MEDIA_API + '/media/' + id,
      fetchOptions,
    );
    return deleteResult;
  };

  // Päivittää mediatiedoston tiedot (esim. title, description) Media API:ssa
  const modifyMedia = async (id, inputs, token) => {
    const fetchOptions = {
      method: 'PUT',
      headers: {
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };
    const modifyResult = await fetchData(
      import.meta.env.VITE_MEDIA_API + '/media/' + id,
      fetchOptions,
    );
    return modifyResult;
  };

  return {mediaArray, postMedia, deleteMedia, modifyMedia};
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

// Custom hook tykkäysten (likes) hallintaan Media API:n /likes-päätepisteiden kautta
const useLike = () => {
  // Lisää tykkäyksen mediatiedostolle (POST /likes)
  const postLike = async (media_id, token) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({media_id}),
    };
    return await fetchData(
      import.meta.env.VITE_MEDIA_API + '/likes',
      fetchOptions,
    );
  };

  // Poistaa käyttäjän tykkäyksen like_id:n perusteella (DELETE /likes/:id)
  const deleteLike = async (like_id, token) => {
    const fetchOptions = {
      method: 'DELETE',
      headers: {
        Authorization: 'Bearer ' + token,
      },
    };
    return await fetchData(
      import.meta.env.VITE_MEDIA_API + '/likes/' + like_id,
      fetchOptions,
    );
  };

  // Hakee mediatiedoston tykkäysten kokonaismäärän (GET /likes/count/:media_id)
  const getLikeCountByMediaId = useCallback(async (media_id) => {
    return await fetchData(
      import.meta.env.VITE_MEDIA_API + '/likes/count/' + media_id,
    );
  }, []);

  // Hakee kirjautuneen käyttäjän tykkäyksen tietylle medialle (GET /likes/bymedia/user/:media_id)
  const getLikeByUser = useCallback(async (media_id, token) => {
    const fetchOptions = {
      headers: {
        Authorization: 'Bearer ' + token,
      },
    };
    return await fetchData(
      import.meta.env.VITE_MEDIA_API + '/likes/bymedia/user/' + media_id,
      fetchOptions,
    );
  }, []);

  return {postLike, deleteLike, getLikeCountByMediaId, getLikeByUser};
};

export {useMedia, useAuthentication, useUser, useFile, useLike};
