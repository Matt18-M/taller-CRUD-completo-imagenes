import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../config/apiConfig';
import { useAuth } from '../context/AuthContext';

function Perfil() {
    const [datosPerfil, setDatosPerfil] = useState('');
    const [err, setErr] = useState('');

    const { token, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const cargarPerfil = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/auth/perfil`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    throw new Error('No se pudo cargar el perfil');
                }

                const datos = await response.json();
                setDatosPerfil(datos);

            } catch (error) {
                setErr(error.message);
            }
        };

        cargarPerfil();
    }, [token]);

    const manejarLogOut = async () => {
        try {
            await fetch(`${API_BASE_URL}/auth/logout`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            logout();
            navigate('/login');

        } catch (error) {
            setErr(error.message);
        }
    };

    return (
        <div className="contenedor">
            <div className="card perfil-card">
                <h1>PERFIL DE USUARIO</h1>

                {err && <p className="error">{err}</p>}

                {datosPerfil && (
                    <div className="perfil-info">
                        <p>{datosPerfil.Mensaje}</p>
                        <p><strong>Usuario:</strong> {datosPerfil.Usuario}</p>
                        <p><strong>Rol:</strong> {datosPerfil.rol_detectado}</p>
                        <p><strong>Estado:</strong> {datosPerfil.status}</p>
                    </div>
                )}

                <button onClick={() => navigate('/productos')}>
                    Gestionar Productos
                </button>

                <button className="btn-secundario" onClick={manejarLogOut}>
                    Cerrar sesión
                </button>
            </div>
        </div>
    );
}

export default Perfil;