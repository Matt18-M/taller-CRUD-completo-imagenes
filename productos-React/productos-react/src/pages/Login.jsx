import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { API_BASE_URL } from '../config/apiConfig';

function Login() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [err, setErr] = useState('');

    const navigate = useNavigate();
    const { login } = useAuth();

    const manejarSubmit = async (e) => {
        e.preventDefault();

        setErr('');

        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });

            if (!response.ok) {
                throw new Error('Usuario o contraseña incorrectos');
            }

            const datos = await response.json();

            login(datos.token);
            navigate('/perfil');

        } catch (error) {
            setErr(error.message);
        }
    };

    return (
        <div className="contenedor">
            <div className="card">
                <h1>INICIAR SESIÓN</h1>

                <form onSubmit={manejarSubmit}>
                    <div>
                        <label>Usuario:</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label>Contraseña:</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit">Iniciar sesión</button>
                </form>

                <Link to="/registrar">Crear cuenta nueva</Link>

                {err && <p className="error">{err}</p>}
            </div>
        </div>
    );
}

export default Login;