import {useNavigate} from 'react-router';
import {useAuthentication} from '../hooks/apiHooks';
import useForm from '../hooks/formHooks';

// Kirjautumislomakekomponentti
const LoginForm = () => {
  const {postLogin} = useAuthentication();
  const navigate = useNavigate();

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

  // Kutsutaan kun kirjautumislomake lähetetään (function-määrittely nostetaan / hoisted automaattisesti)
  async function doLogin() {
    try {
      const loginResult = await postLogin(inputs);
      console.log('loginResult:', loginResult);
      // Tallennetaan palvelimen palauttama JWT-token selaimen localStorageen
      if (loginResult.token) {
        localStorage.setItem('token', loginResult.token);
      }
      // Ohjataan käyttäjä onnistuneen kirjautumisen jälkeen etusivulle
      navigate('/');
    } catch (error) {
      console.error('Login error:', error.message);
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
