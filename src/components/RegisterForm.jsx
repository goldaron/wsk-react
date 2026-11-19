import {useUser} from '../hooks/apiHooks';
import useForm from '../hooks/formHooks';

// Rekisteröitymislomakekomponentti uuden käyttäjän luomiseen
const RegisterForm = () => {
  const {postUser} = useUser();

  // Lomakkeen kenttien alkuarvot
  const initValues = {
    username: '',
    password: '',
    email: '',
  };

  // Käytetään samaa useForm-hookia kuin kirjautumislomakkeessa
  const {inputs, handleInputChange, handleSubmit} = useForm(
    doRegister,
    initValues,
  );

  // Kutsutaan kun rekisteröitymislomake lähetetään
  async function doRegister() {
    try {
      const registerResult = await postUser(inputs);
      console.log('registerResult:', registerResult);
    } catch (error) {
      console.error('Register error:', error.message);
    }
  }

  return (
    <>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="registeruser">Username</label>
          <input
            name="username"
            type="text"
            id="registeruser"
            onChange={handleInputChange}
            autoComplete="username"
          />
        </div>
        <div>
          <label htmlFor="registeremail">Email</label>
          <input
            name="email"
            type="email"
            id="registeremail"
            onChange={handleInputChange}
            autoComplete="email"
          />
        </div>
        <div>
          <label htmlFor="registerpassword">Password</label>
          <input
            name="password"
            type="password"
            id="registerpassword"
            onChange={handleInputChange}
            autoComplete="new-password"
          />
        </div>
        <button type="submit">Register</button>
      </form>
    </>
  );
};

export default RegisterForm;
