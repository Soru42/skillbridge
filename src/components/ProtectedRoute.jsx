import { Navigate, Outlet } from 'react-router-dom';
import { getToken } from '../utils/api';

function ProtectedRoute() {
    const token = getToken();

    // Token nahi hai = login nahi hai, to login page par bhejo
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // Token hai to andar ke pages dikhao
    return <Outlet />;
}

export default ProtectedRoute;