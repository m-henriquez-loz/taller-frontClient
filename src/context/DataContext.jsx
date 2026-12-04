import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { consultarIndicadores } from '../services/bffClient';

const Context = createContext(null);
export const useIndicadores = () => useContext(Context);

export function DataProvider({ children }) {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const activa = useRef(null);
  const refrescar = useCallback(async () => {
    activa.current?.abort();
    const consulta = new AbortController();
    activa.current = consulta;
    setCargando(true);
    setError('');
    try {
      const respuesta = await consultarIndicadores(consulta.signal);
      if (!consulta.signal.aborted) setDatos(respuesta);
    } catch (error) {
      if (!consulta.signal.aborted) setError(error.message);
    } finally {
      if (!consulta.signal.aborted) setCargando(false);
    }
  }, []);
  useEffect(() => {
    refrescar();
    return () => activa.current?.abort();
  }, [refrescar]);
  return <Context.Provider value={{ datos, cargando, error, refrescar }}>{children}</Context.Provider>;
}
