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
    <>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="loginuser">Username</label>
          <input
            name="username"
            type="text"
            id="loginuser"
            onChange={handleInputChange}
            autoComplete="username"
          />
        </div>
        <div>
          <label htmlFor="loginpassword">Password</label>
          <input
            name="password"
            type="password"
            id="loginpassword"
            onChange={handleInputChange}
            autoComplete="current-password"
          />
        </div>
        <button type="submit">Login</button>
      </form>
    </>
  );
};

export default LoginForm;
