import MediaRow from '../components/MediaRow';
import {useMedia} from '../hooks/apiHooks';

// Etusivun näkymä, joka saa mediatiedostot sekä muokkaus- ja poistofunktiot useMedia-hookista
const Home = () => {
  const {mediaArray, deleteMedia, modifyMedia} = useMedia();

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">My Media</h2>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full border-collapse text-left">
          <thead className="border-b border-slate-200 bg-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-300">
            <tr>
              <th className="p-3">Thumbnail</th>
              <th className="p-3">Title</th>
              <th className="p-3">Description</th>
              <th className="p-3">Owner</th>
              <th className="p-3">Created</th>
              <th className="p-3">Size</th>
              <th className="p-3">Type</th>
              <th className="p-3">Options</th>
            </tr>
          </thead>
          <tbody>
            {/* Käydään mediaArray läpi map()-funktiolla ja luodaan jokaisesta alkiosta MediaRow-komponentti */}
            {mediaArray.map((item) => (
              <MediaRow
                key={item.media_id}
                item={item}
                deleteMedia={deleteMedia}
                modifyMedia={modifyMedia}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Home;
