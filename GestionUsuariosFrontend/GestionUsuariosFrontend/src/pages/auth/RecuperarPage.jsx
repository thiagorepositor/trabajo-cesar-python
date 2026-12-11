import { useState } from 'react';
import { Link } from 'react-router-dom';
import { recuperarContrasenaService } from '../../services/authService';

export const RecuperarPage = () => {
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMensaje(null);
    setError(null);

    try {
      const data = await recuperarContrasenaService(correo);
      setMensaje(data.mensaje);
    } catch (err) {
      setError(err.response?.data?.error || 'No se pudo enviar la solicitud.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow border-0 w-50 mx-auto">
      <div className="card-header bg-success text-white text-center py-3">
        <h4 className="mb-0">Recuperar contraseña</h4>
      </div>
      <div className="card-body p-4">
        <p className="small text-muted">
          Escribe el correo con el que te registraste. Te enviaremos una contraseña temporal.
        </p>

        {mensaje && (
          <div className="alert alert-success small" role="alert">
            {mensaje}
          </div>
        )}

        {error && (
          <div className="alert alert-danger small" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="form-label fw-semibold">Correo electrónico</label>
            <input
              type="email"
              className="form-control"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="ejemplo@correo.com"
              required
            />
          </div>

          <button type="submit" className="btn btn-success text-white w-100 fw-bold" disabled={loading}>
            {loading ? 'Enviando...' : 'Enviar contraseña temporal'}
          </button>
        </form>
      </div>
      <div className="card-footer text-center bg-white py-3">
        <small>
          <Link to="/login">Volver al inicio de sesión</Link>
        </small>
      </div>
    </div>
  );
};
