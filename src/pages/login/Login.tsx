import './Login.css'
import React, {useState} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import EnterForm from "../../components/EnterForm/EnterForm.tsx";
import {signIn} from "../../api/auth.ts"


function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    setError('');
    setLoading(true);

    try {
      await signIn({ email, password });
      const from = location.state?.from || '/';
      navigate(from, { replace: true });
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('Unknown error ' + error);
      }

    } finally {
      setLoading(false);
    }
  }

  return (
      <EnterForm
        errorText={error}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        handleSubmit={handleSubmit}
        formAction={loading ? 'Вход...' : 'Войти'}
        loading={loading}
      />
  );
}

export default Login;