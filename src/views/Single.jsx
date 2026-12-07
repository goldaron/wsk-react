import {useLocation, useNavigate} from 'react-router';
import Likes from '../components/Likes';

// Yksittäisen mediatiedoston näkymä (/single)
const Single = () => {
  // Luetaan Link-komponentin state-ominaisuudessa välitetty mediaobjekti useLocation-hookilla
  const {state} = useLocation();
  // useNavigate-hookilla voidaan siirtyä ohjelmallisesti selaimen historiassa taaksepäin
  const navigate = useNavigate();
  const item = state;

  return (
    <section className="space-y-6">
      {item ? (
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-2xl font-bold">{item.title}</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            {item.description}
          </p>

          {/* Tarkistetaan mediatyyppi: jos video, käytetään <video>-elementtiä, muuten <img>-kuvaa */}
          {item.media_type.includes('video') ? (
            <video
              src={item.filename}
              controls
              className="my-5 block max-h-[70vh] w-full rounded-lg bg-black object-contain"
            />
          ) : (
            <img
              src={item.filename}
              alt={item.title}
              className="my-5 block max-h-[70vh] w-full rounded-lg object-contain"
            />
          )}

          {/* Tykkäyskomponentti: määrä näkyy aina, nappi aktiivinen vain kirjautuneille */}
          <Likes item={item} />

          <dl className="mt-4 grid gap-2 border-t border-slate-200 pt-4 text-sm sm:grid-cols-2 dark:border-slate-800">
            <div>
              <dt className="font-semibold text-slate-500 dark:text-slate-400">
                Owner
              </dt>
              <dd>{item.username}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-500 dark:text-slate-400">
                Created
              </dt>
              <dd>{new Date(item.created_at).toLocaleString('fi-FI')}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-500 dark:text-slate-400">
                Size
              </dt>
              <dd>{item.filesize}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-500 dark:text-slate-400">
                Type
              </dt>
              <dd>{item.media_type}</dd>
            </div>
          </dl>
        </article>
      ) : (
        <p className="text-slate-600 dark:text-slate-300">
          No media item selected.
        </p>
      )}

      {/* navigate(-1) palaa edelliselle sivulle selaimen historiassa */}
      <button
        type="button"
        onClick={() => {
          navigate(-1);
        }}
        className="cursor-pointer rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
      >
        Go back
      </button>
    </section>
  );
};

export default Single;
