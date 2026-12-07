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
      alert(error.message);
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Register</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="registeruser" className="text-sm font-medium">
            Username
          </label>
          <input
            name="username"
            type="text"
            id="registeruser"
            onChange={handleInputChange}
            autoComplete="username"
            className="rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm focus:border-blue-600 focus:outline-none dark:border-slate-700"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="registeremail" className="text-sm font-medium">
            Email
          </label>
          <input
            name="email"
            type="email"
            id="registeremail"
            onChange={handleInputChange}
            autoComplete="email"
            className="rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm focus:border-blue-600 focus:outline-none dark:border-slate-700"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="registerpassword" className="text-sm font-medium">
            Password
          </label>
          <input
            name="password"
            type="password"
            id="registerpassword"
            onChange={handleInputChange}
            autoComplete="new-password"
            className="rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm focus:border-blue-600 focus:outline-none dark:border-slate-700"
          />
        </div>
        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default RegisterForm;
