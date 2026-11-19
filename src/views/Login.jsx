import {useState} from 'react';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';

// Kirjautumis- ja rekisteröitymisnäkymä (/login)
const Login = () => {
  // Tila, jolla valitaan näytetäänkö kirjautumis- vai rekisteröitymislomake
  const [showLogin, setShowLogin] = useState(true);

  return (
    <>
      {/* Ehdollinen renderöinti: näytetään joko LoginForm tai RegisterForm */}
      {showLogin ? <LoginForm /> : <RegisterForm />}

      <p style={{marginTop: '1rem'}}>
        <button
          type="button"
          onClick={() => {
            setShowLogin(!showLogin);
          }}
        >
          {showLogin
            ? 'No account yet? Register here'
            : 'Already have an account? Login here'}
        </button>
      </p>
    </>
  );
};

export default Login;
