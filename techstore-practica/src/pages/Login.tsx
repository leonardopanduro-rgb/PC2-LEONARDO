import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import type {FormEvent} from 'react'

import {getErrorMessage, loginUser} from '../api/api'
function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!username || !password) {
            setMessage('Por favor, complete todos los campos.');
            return;
        }
        const data = {username, password};
        try {
            const response = await loginUser(data);
            localStorage.setItem('token', response.token);
            navigate('/products');
        } catch (error: unknown) {
            setMessage(getErrorMessage(error, 'Error al iniciar sesión'));
        }
    }
    return (
        <form onSubmit={handleSubmit} className="p-4">
            <h1 className="text-2xl font-bold mb-4">Iniciar Sesión</h1>
            <input
                className="border p-2 mb-4 w-full"
                type="text"
                placeholder="Username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
            />
            <input
                className="border p-2 mb-4 w-full"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
            />

            <button
                className="bg-blue-500 text-white p-2 rounded w-full"
                type="submit"
            >
                Iniciar Sesión
            </button>
            <p className="text-red-500">{message}</p>
            </form>
    );
}
export default Login;
