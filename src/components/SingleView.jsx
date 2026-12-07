import PropTypes from 'prop-types';
import Likes from './Likes';

// Yksittäisen mediatiedoston esikatseluikkuna (modal/dialog)
const SingleView = (props) => {
  const {item, setSelectedItem} = props;

  return (
    <>
      {item && (
        <dialog
          open={Boolean(item)}
          className="fixed inset-0 m-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        >
          <h3 className="text-xl font-bold">{item.title}</h3>
          <p className="mt-1 text-slate-600 dark:text-slate-300">
            {item.description}
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Owner: {item.username}
          </p>

          {item.media_type.includes('video') ? (
            <video
              src={item.filename}
              controls
              className="my-4 block max-h-[60vh] w-full rounded-lg bg-black"
            />
          ) : (
            <img
              src={item.filename}
              alt={item.title}
              className="my-4 block max-h-[60vh] w-full rounded-lg object-contain"
            />
          )}

          {/* Tykkäyskomponentti */}
          <Likes item={item} />

          <div className="mt-4">
            <button
              type="button"
              onClick={() => {
                setSelectedItem(null);
              }}
              className="cursor-pointer rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              Close
            </button>
          </div>
        </dialog>
      )}
    </>
  );
};

SingleView.propTypes = {
  item: PropTypes.object,
  setSelectedItem: PropTypes.func.isRequired,
};

export default SingleView;
