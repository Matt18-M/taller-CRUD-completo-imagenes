import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Registrar from './pages/Registrar';
import Perfil from './pages/Perfil';
import GestionProductos from './pages/GestionProductos';
import ProtectedRoute from './components/ProtectedRoute';
import './index.css';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/registrar" element={<Registrar />} />

                    <Route path="/perfil" element={<ProtectedRoute />}>
                        <Route index element={<Perfil />} />
                    </Route>

                    <Route path="/productos" element={<ProtectedRoute />}>
                        <Route index element={<GestionProductos />} />
                    </Route>

                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;