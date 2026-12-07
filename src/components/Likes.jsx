import PropTypes from 'prop-types';
import {useEffect, useState} from 'react';
import {useLike} from '../hooks/apiHooks';
import {useUserContext} from '../hooks/contextHooks';

// Tykkäyskomponentti, joka näyttää tykkäysten määrän aina ja aktivoi napin kirjautuneille käyttäjille
const Likes = ({item}) => {
  const [likeCount, setLikeCount] = useState(0);
  const [userLike, setUserLike] = useState(null);
  const {user} = useUserContext();
  const {postLike, deleteLike, getLikeCountByMediaId, getLikeByUser} =
    useLike();

  // Haetaan tykkäysten määrä ja (jos käyttäjä on kirjautunut) käyttäjän oma tykkäys
  useEffect(() => {
    const fetchLikes = async () => {
      try {
        const countResult = await getLikeCountByMediaId(item.media_id);
        setLikeCount(countResult.count ?? 0);
      } catch (error) {
        console.error('Error fetching like count:', error.message);
      }

      const token = localStorage.getItem('token');
      if (user && token) {
        try {
          const likeResult = await getLikeByUser(item.media_id, token);
          setUserLike(likeResult);
        } catch {
          // API palauttaa virheen (404), jos käyttäjä ei ole vielä tykännyt kohteesta
          setUserLike(null);
        }
      } else {
        setUserLike(null);
      }
    };

    fetchLikes();
  }, [item.media_id, user, getLikeCountByMediaId, getLikeByUser]);

  // Lisää tai poistaa käyttäjän tykkäyksen ja päivittää tilan sekä määrän
  const handleLike = async () => {
    const token = localStorage.getItem('token');
    if (!user || !token) {
      return;
    }

    try {
      if (userLike) {
        await deleteLike(userLike.like_id, token);
        setUserLike(null);
      } else {
        await postLike(item.media_id, token);
        const likeResult = await getLikeByUser(item.media_id, token);
        setUserLike(likeResult);
      }
      const countResult = await getLikeCountByMediaId(item.media_id);
      setLikeCount(countResult.count ?? 0);
    } catch (error) {
      console.error('Error toggling like:', error.message);
    }
  };

  return (
    <div className="my-4 flex items-center gap-3">
      <button
        type="button"
        onClick={handleLike}
        disabled={!user}
        aria-pressed={Boolean(userLike)}
        className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
          !user
            ? 'cursor-not-allowed bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
            : userLike
              ? 'cursor-pointer bg-rose-600 text-white hover:bg-rose-700'
              : 'cursor-pointer bg-slate-200 text-slate-900 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600'
        }`}
      >
        <span aria-hidden="true">{userLike ? '♥' : '♡'}</span>
        <span>{userLike ? 'Liked (Unlike)' : 'Like'}</span>
      </button>

      <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
        {likeCount} {likeCount === 1 ? 'like' : 'likes'}
      </span>
    </div>
  );
};

Likes.propTypes = {
  item: PropTypes.object.isRequired,
};

export default Likes;
