import PropTypes from 'prop-types';
import {Link, useNavigate} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';

// Yksittäisen taulukkorivin renderöivä komponentti
const MediaRow = (props) => {
  const {item, deleteMedia, modifyMedia} = props;
  const {user} = useUserContext();
  const navigate = useNavigate();

  // Näytetään Modify- ja Delete-napit vain kirjautuneelle omistajalle tai Admin-käyttäjälle
  const canEdit = Boolean(
    user &&
      (user.user_id === item.user_id ||
        user.level_name?.toLowerCase() === 'admin'),
  );

  // Yhteiset Tailwind-tyylit Show-, Modify- ja Delete-toiminnoille
  const actionBaseClass =
    'inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600';

  const handleModify = async () => {
    console.log('modify', item);
    if (!modifyMedia) return;

    const newTitle = window.prompt('New title:', item.title);
    if (newTitle === null) return;
    const newDescription = window.prompt('New description:', item.description);
    if (newDescription === null) return;

    try {
      const token = localStorage.getItem('token');
      await modifyMedia(
        item.media_id,
        {title: newTitle, description: newDescription},
        token,
      );
      navigate(0);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async () => {
    console.log('delete', item);
    if (!deleteMedia) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.title}"?`,
    );
    if (!confirmed) return;

    try {
      const token = localStorage.getItem('token');
      await deleteMedia(item.media_id, token);
      navigate(0);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <tr className="border-b border-slate-200 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900/60">
      <td className="p-3">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="block h-16 w-24 shrink-0 rounded-md object-cover bg-slate-200 dark:bg-slate-800"
        />
      </td>
      <td className="p-3 font-medium">{item.title}</td>
      <td className="max-w-md p-3 text-sm break-words text-slate-600 dark:text-slate-300">
        {item.description}
      </td>
      {/* Näytetään Auth API:sta haettu median omistajan käyttäjänimi */}
      <td className="p-3 text-sm">{item.username}</td>
      {/* Muunnetaan ISO-aikaleima suomalaiseen päivämäärä- ja kellonaikamuotoon */}
      <td className="p-3 text-sm whitespace-nowrap">
        {new Date(item.created_at).toLocaleString('fi-FI')}
      </td>
      <td className="p-3 text-sm whitespace-nowrap">{item.filesize}</td>
      <td className="p-3 text-sm whitespace-nowrap">{item.media_type}</td>
      <td className="p-3">
        <div className="flex flex-wrap gap-2">
          {/* React Routerin Link-komponentti ohjaa /single-reitille ja välittää item-objektin state-ominaisuudessa */}
          <Link
            to="/single"
            state={item}
            className={`${actionBaseClass} bg-blue-600 text-white hover:bg-blue-700`}
          >
            Show
          </Link>

          {canEdit && (
            <>
              <button
                type="button"
                className={`${actionBaseClass} bg-amber-500 text-slate-950 hover:bg-amber-600`}
                onClick={handleModify}
              >
                Modify
              </button>
              <button
                type="button"
                className={`${actionBaseClass} bg-rose-600 text-white hover:bg-rose-700`}
                onClick={handleDelete}
              >
                Delete
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
};

MediaRow.propTypes = {
  item: PropTypes.object.isRequired,
  deleteMedia: PropTypes.func,
  modifyMedia: PropTypes.func,
};

export default MediaRow;
