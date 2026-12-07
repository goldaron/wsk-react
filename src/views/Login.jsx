import {useState} from 'react';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';

// Kirjautumis- ja rekisteröitymisnäkymä (/login)
const Login = () => {
  // Tila, jolla valitaan näytetäänkö kirjautumis- vai rekisteröitymislomake
  const [showLogin, setShowLogin] = useState(true);

  return (
    <section className="max-w-md space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {/* Ehdollinen renderöinti: näytetään joko LoginForm tai RegisterForm */}
        {showLogin ? <LoginForm /> : <RegisterForm />}
      </div>

      <p>
        <button
          type="button"
          onClick={() => {
            setShowLogin(!showLogin);
          }}
          className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          {showLogin
            ? 'No account yet? Register here'
            : 'Already have an account? Login here'}
        </button>
      </p>
    </section>
  );
};

export default Login;
