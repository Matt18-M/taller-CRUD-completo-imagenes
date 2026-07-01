import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../config/apiConfig';

function Registrar() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [rol, setRol] = useState('USER');
    const [mensaje, setMensaje] = useState('');
    const [err, setErr] = useState('');

    const navigate = useNavigate();

    const manejarSubmit = async (e) => {
        e.preventDefault();

        setMensaje('');
        setErr('');

        try {
            const response = await fetch(`${API_BASE_URL}/auth/registrar`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password, rol }),
            });

if (!response.ok) {
    const textoError = await response.text();
    throw new Error(textoError || 'No se pudo registrar el usuario');
}

            setMensaje('Usuario registrado correctamente');

            setTimeout(() => {
                navigate('/login');
            }, 2000);

        } catch (error) {
            setErr(error.message);
        }
    };

    return (
        <div className="contenedor">
            <div className="card">
                <h1>REGISTRO</h1>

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

                    <div>
                        <label>Rol:</label>
                        <select value={rol} onChange={(e) => setRol(e.target.value)}>
                            <option value="USER">USER</option>
                            <option value="ADMIN">ADMIN</option>
                        </select>
                    </div>

                    <button type="submit">Registrar</button>
                </form>

                <Link to="/login">Volver al login</Link>

                {mensaje && <p className="exito">{mensaje}</p>}
                {err && <p className="error">{err}</p>}
            </div>
        </div>
    );
}

export default Registrar;