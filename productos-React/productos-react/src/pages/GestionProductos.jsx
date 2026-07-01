import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../config/apiConfig';
import { useAuth } from '../context/AuthContext';
import ListaProductos from '../components/ListaProductos';

function GestionProductos() {

    const [nombre, setNombre] = useState('');
    const [categoria, setCategoria] = useState('');
    const [archivo, setArchivo] = useState(null);
    const [errorMsg, setErrorMsg] = useState('');
    const [succesMsg, setSuccesMsg] = useState('');
    const [listaProductos, setListaProductos] = useState([]);

    const { token } = useAuth();
    const navigate = useNavigate();

    const cargarProductos = useCallback(async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/productos`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error('No se pudo obtener la lista de productos');
            }

            const datos = await response.json();
            setListaProductos(datos);

        } catch (error) {
            setErrorMsg(error.message);
        }
    }, [token]);

    useEffect(() => {
        cargarProductos();
    }, [cargarProductos]);

    const manejarArchivo = (e) => {
        setArchivo(e.target.files[0]);
    };

    const manejarSubmit = async (e) => {
        e.preventDefault();

        setErrorMsg('');
        setSuccesMsg('');

        if (!archivo) {
            setErrorMsg('Debe seleccionar una foto del producto');
            return;
        }

        const formData = new FormData();

        formData.append('file', archivo);
        formData.append('nombre', nombre);
        formData.append('categoria', categoria);

        try {
            const response = await fetch(`${API_BASE_URL}/auth/productos/registrar`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: formData
            });

            if (!response.ok) {
                throw new Error('No se pudo registrar el producto');
            }

            setSuccesMsg('Producto registrado con éxito');
            setNombre('');
            setCategoria('');
            setArchivo(null);
            cargarProductos();

        } catch (error) {
            setErrorMsg(error.message);
        }
    };

    return (
        <div className="contenedor productos-bg">
            <div className="panel-productos">
                <button className="btn-volver" onClick={() => navigate('/perfil')}>
                    Volver al Perfil
                </button>

                <h1>Inventario de Productos</h1>
                <h2>Registrar nuevo producto</h2>

                <form className="form-productos" onSubmit={manejarSubmit}>
                    <div>
                        <label>Nombre:</label>
                        <input
                            type="text"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label>Categoría:</label>
                        <input
                            type="text"
                            value={categoria}
                            onChange={(e) => setCategoria(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label>Foto:</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={manejarArchivo}
                        />
                    </div>

                    <button type="submit">Registrar Producto</button>
                </form>

                {errorMsg && <p className="error">{errorMsg}</p>}
                {succesMsg && <p className="exito">{succesMsg}</p>}

                <ListaProductos
                    productos={listaProductos}
                    cargarProductos={cargarProductos}
                />
            </div>
        </div>
    );
}

export default GestionProductos;