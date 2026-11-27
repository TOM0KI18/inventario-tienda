import { useEffect, useState } from 'react';

function App() {
  const [estado, setEstado] = useState("Cargando conexión...");

  useEffect(() => {
    // Prueba de conexión Frontend -> Backend
    fetch("http://localhost:3000/api/health")
      .then(res => res.json())
      .then(data => setEstado(data.message))
      .catch(() => setEstado("Error: Backend desconectado"));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Gestor de Inventario</h1>
      <p>Estado del sistema: <strong>{estado}</strong></p>
    </div>
  );
}

export default App;