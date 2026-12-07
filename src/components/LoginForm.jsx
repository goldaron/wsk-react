import {useUserContext} from '../hooks/contextHooks';
import useForm from '../hooks/formHooks';

// Kirjautumislomakekomponentti, joka käyttää UserContextin handleLogin-funktiota
const LoginForm = () => {
  const {handleLogin} = useUserContext();

  // Lomakkeen kenttien alkuarvot
  const initValues = {
    username: '',
    password: '',
  };

  // Otetaan useForm-hookista syötteet ja tapahtumankäsittelijät käyttöön
  const {inputs, handleInputChange, handleSubmit} = useForm(
    doLogin,
    initValues,
  );

  // Kutsutaan kun kirjautumislomake lähetetään
  async function doLogin() {
    try {
      await handleLogin(inputs);
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Login</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="loginuser" className="text-sm font-medium">
            Username
          </label>
          <input
            name="username"
            type="text"
            id="loginuser"
            onChange={handleInputChange}
            autoComplete="username"
            className="rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm focus:border-blue-600 focus:outline-none dark:border-slate-700"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="loginpassword" className="text-sm font-medium">
            Password
          </label>
          <input
            name="password"
            type="password"
            id="loginpassword"
            onChange={handleInputChange}
            autoComplete="current-password"
            className="rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm focus:border-blue-600 focus:outline-none dark:border-slate-700"
          />
        </div>
        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
