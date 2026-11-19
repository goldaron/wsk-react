import {useEffect, useState} from 'react';
import {fetchData} from '../utils/fetchData';

// Oma custom hook mediatiedostojen ja niiden julkaisijoiden hakemiseen rajapinnasta
const useMedia = () => {
  // Tila (state) mediatiedostojen listalle, aluksi tyhjä taulukko []
  const [mediaArray, setMediaArray] = useState([]);

  // Kutsutaan getMedia-funktiota kerran, kun hookia käyttävä komponentti renderöidään ensimmäisen kerran
  useEffect(() => {
    // Funktio, joka hakee mediat Media API:sta ja yhdistää niihin käyttäjänimet Auth API:sta
    const getMedia = async () => {
      try {
        const mediaData = await fetchData(
          import.meta.env.VITE_MEDIA_API + '/media',
        );

        // Haetaan jokaiselle mediatiedostolle sen julkaisijan käyttäjänimi Auth API -rajapinnasta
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

  // Palautetaan mediaArray objektina, jotta komponentit voivat ottaa sen käyttöön
  return {mediaArray};
};

export {useMedia};
