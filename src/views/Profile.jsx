import {useUserContext} from '../hooks/contextHooks';

// Profiilinäkymä (/profile), joka lukee kirjautuneen käyttäjän tiedot suoraan UserContextista
const Profile = () => {
  const {user} = useUserContext();

  return (
    <section className="max-w-lg space-y-4">
      <h2 className="text-2xl font-bold">Profile</h2>
      {user && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <dl className="divide-y divide-slate-200 dark:divide-slate-800">
            <div className="flex justify-between gap-4 py-3 first:pt-0">
              <dt className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                Username
              </dt>
              <dd className="text-sm font-medium">{user.username}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                Email
              </dt>
              <dd className="text-sm font-medium">{user.email}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                User level
              </dt>
              <dd>
                <span className="inline-block rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-800 dark:bg-blue-900/50 dark:text-blue-200">
                  {user.level_name}
                </span>
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3 last:pb-0">
              <dt className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                Created
              </dt>
              <dd className="text-sm font-medium">
                {new Date(user.created_at).toLocaleString('fi-FI')}
              </dd>
            </div>
          </dl>
        </div>
      )}
    </section>
  );
};

export default Profile;
