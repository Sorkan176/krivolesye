import './Register.css'
import React, {useState} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import {signUp} from "../../api/auth.ts";
import EnterForm from "../../components/EnterForm/EnterForm.tsx";


function Register() {
  const navigate = useNavigate();
  const location = useLocation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  // const [message, setMessage] = useState('');

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    setError('');
    // setMessage('');
    setLoading(true);

    try {
      const data = await signUp({name, email, password});

      if (data.session) {
        const from = location.state?.from || '/';
        navigate(from, { replace: true });
      } else {
        /* setMessage(
          'Проверьте почту и подтвердите регистрацию.'
        ); */
      }
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('Unknown error: ' + error);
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
      name={name}
      setName={setName}
      handleSubmit={handleSubmit}
      formAction={loading ? 'Регистрация...' : 'Зарегистрироваться'}
      loading={loading}
    />
  );
}

export default Register