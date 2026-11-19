import MediaRow from '../components/MediaRow';
import {useMedia} from '../hooks/apiHooks';

// Etusivun näkymä, joka saa mediatiedostot suoraan omasta useMedia-hookista
const Home = () => {
  // Haetaan mediaArray-tila useMedia-custom hookin kautta (logiikka on eriytetty apiHooks.js-tiedostoon)
  const {mediaArray} = useMedia();

  return (
    <>
      <h2>My Media</h2>
      <table>
        <thead>
          <tr>
            <th>Thumbnail</th>
            <th>Title</th>
            <th>Description</th>
            <th>Owner</th>
            <th>Created</th>
            <th>Size</th>
            <th>Type</th>
            <th>Options</th>
          </tr>
        </thead>
        <tbody>
          {/* Käydään mediaArray läpi map()-funktiolla ja luodaan jokaisesta alkiosta MediaRow-komponentti */}
          {mediaArray.map((item) => (
            <MediaRow key={item.media_id} item={item} />
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Home;
