import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import type {FormEvent} from 'react'

import {getErrorMessage, registerUser} from '../api/api'
function Register() {

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');


    const [password, setPassword] = useState('');
    const [fullname, setFullname] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    async function handleSubmit(event: FormEvent) {
        event.preventDefault();
        if (!username || !password || !email || !fullname) {

            setMessage('Por favor, complete todos los campos.');
            return;
        }
        const data = {
            username,
            email,
            password,
            fullName: fullname,
        };
        try {
            const response = await registerUser(data);
            localStorage.setItem('token', response.token);
            navigate('/products');
        } catch (error:unknown) {
            setMessage(getErrorMessage(error, 'Error al registrar usuario'));
        }
    }

    return (
        <form onSubmit={handleSubmit} className="p-4">
            <h1 className="text-2xl font-bold mb-4">Registro</h1>
            <input 
            className="border p-2 mb-4 w-full"
            type="text" 
            placeholder="Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}/> 
            
            <input
            className="border p-2 mb-4 w-full"
            type="email" 
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}/>

            <input
            className="border p-2 mb-4 w-full"
            type="password" 
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}/>

            <input
            className="border p-2 mb-4 w-full"
            type="text" 
            placeholder="Full Name"
            value={fullname}
            onChange={(event) => setFullname(event.target.value)}/>

            <button
            className="bg-blue-500 text-white p-2 rounded w-full"
            type="submit">Register</button>
            <p> {message}</p>
        </form>
    );
}
            