import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config/apiConfig';
import { useAuth } from '../context/AuthContext';

function ListaProductos({ productos, cargarProductos }) {

    const [fotosUrl, setFotoUrls] = useState({});
    const [editandoId, setEditandoId] = useState(null);
    const [nombreEditado, setNombreEditado] = useState('');
    const [categoriaEditada, setCategoriaEditada] = useState('');
    const [archivoEditado, setArchivoEditado] = useState(null);
    const { token } = useAuth();

    useEffect(() => {
        const urlsCreadas = [];

        const descargarFotos = async () => {
            for (const producto of productos) {
                try {
                    const res = await fetch(`${API_BASE_URL}/auth/productos/${producto.id}/foto`, {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const urlLocal = URL.createObjectURL(blob);

                        urlsCreadas.push(urlLocal);

                        setFotoUrls((prev) => ({
                            ...prev,
                            [producto.id]: urlLocal
                        }));
                    }

                } catch (error) {
                    console.log('FALLO AL DESCARGAR LA FOTO: ', error);
                }
            }
        };

        if (productos.length > 0) {
            descargarFotos();
        }

        return () => {
            for (const url of urlsCreadas) {
                URL.revokeObjectURL(url);
            }
        };
    }, [productos, token]);

    const eliminarProducto = async (id) => {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/productos/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error('No se pudo eliminar el producto');
            }

            cargarProductos();

        } catch (error) {
            console.log(error.message);
        }
    };

    const activarEdicion = (producto) => {
        setEditandoId(producto.id);
        setNombreEditado(producto.nombre);
        setCategoriaEditada(producto.categoria);
        setArchivoEditado(null);
    };

    const guardarEdicion = async (id) => {
        const formData = new FormData();

        formData.append('nombre', nombreEditado);
        formData.append('categoria', categoriaEditada);

        if (archivoEditado) {
            formData.append('file', archivoEditado);
        }

        try {
            const response = await fetch(`${API_BASE_URL}/auth/productos/${id}`, {
                method: 'PUT',
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: formData
            });

            if (!response.ok) {
                throw new Error('No se pudo editar el producto');
            }

            setEditandoId(null);
            cargarProductos();

        } catch (error) {
            console.log(error.message);
        }
    };

    return (
        <div className="productos-listado">
            <h2>Productos Registrados</h2>

            {productos.length === 0 ? (
                <p className="sin-datos">No hay productos registrados</p>
            ) : (
                <div className="grid-productos">
                    {productos.map((p) => (
                        <div className="producto-card" key={p.id}>

                            {fotosUrl[p.id] && (
                                <img
                                    src={fotosUrl[p.id]}
                                    alt="Foto del producto"
                                />
                            )}

                            {editandoId === p.id ? (
                                <div className="editar-box">
                                    <input
                                        type="text"
                                        value={nombreEditado}
                                        onChange={(e) => setNombreEditado(e.target.value)}
                                    />

                                    <input
                                        type="text"
                                        value={categoriaEditada}
                                        onChange={(e) => setCategoriaEditada(e.target.value)}
                                    />

                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setArchivoEditado(e.target.files[0])}
                                    />

                                    <button onClick={() => guardarEdicion(p.id)}>
                                        Guardar
                                    </button>

                                    <button
                                        className="btn-secundario"
                                        onClick={() => setEditandoId(null)}
                                    >
                                        Cancelar
                                    </button>
                                </div>
                            ) : (
                                <div>
                                    <h3>{p.nombre}</h3>
                                    <p><strong>Categoría:</strong> {p.categoria}</p>
                                    <p><strong>Tipo:</strong> {p.mime_type}</p>

                                    <div className="acciones">
                                        <button onClick={() => activarEdicion(p)}>
                                            Editar
                                        </button>

                                        <button
                                            className="btn-eliminar"
                                            onClick={() => eliminarProducto(p.id)}
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ListaProductos;