import { useState } from 'react';
import { Alert, Button, CircularProgress, ToggleButton, ToggleButtonGroup } from '@mui/material';
import dayjs from 'dayjs';
import { useIndicadores } from '../context/DataContext';
import DataCard from '../components/DataCard';
import DataTable from '../components/DataTable';
import DetailDialog from '../components/DetailDialog';

export default function ImplementationContainer() {
  const { datos, error, cargando, refrescar } = useIndicadores();
  const [vista, setVista] = useState('tarjetas');
  const [detalle, setDetalle] = useState(null);
  const [orden, setOrden] = useState('asc');
  const items = datos?.indicadores ?? [];
  const ordenarPorNombre = (a, b) => a.nombre.localeCompare(b.nombre, 'es-CL') * (orden === 'asc' ? 1 : -1);
  return <main className="container py-5">
    <p className="rotulo">Observatorio económico</p><h1>Indicadores de Chile</h1>
    <div className="herramientas"><p>{datos ? 'Última consulta · '+dayjs(datos.consultado).format('DD/MM/YYYY HH:mm') : 'Fuente · miindicador.cl'}</p>
      <Button variant="contained" disabled={cargando} onClick={refrescar}>{cargando ? 'Consultando…' : 'Actualizar datos'}</Button></div>
    <div aria-live="polite">{cargando && <CircularProgress aria-label="Cargando indicadores" size={28}/>}
      {error && <Alert severity="error">{error}{items.length > 0 && ' Se conservan los datos de la consulta anterior.'}</Alert>}
      {!error && datos?.degradado && <Alert severity="warning">La fuente externa está temporalmente indisponible. Vuelve a actualizar en unos minutos.</Alert>}</div>
    {items.length > 0 && <><div className="herramientas"><h2>{items.length} indicadores</h2>
      <ToggleButtonGroup size="small" exclusive value={vista} aria-label="Formato de vista" onChange={(_,v) => v && setVista(v)}>
        <ToggleButton value="tarjetas">Tarjetas</ToggleButton><ToggleButton value="tabla">Tabla</ToggleButton></ToggleButtonGroup></div>
      {vista === 'tabla' ? <DataTable items={[...items].sort(ordenarPorNombre)} onDetalle={setDetalle}
        orden={orden} onOrdenar={() => setOrden(actual => actual === 'asc' ? 'desc' : 'asc')}/> :
        <div className="row g-3">{items.map(item => <div className="col-sm-6 col-lg-4" key={item.codigo}><DataCard item={item} onDetalle={setDetalle}/></div>)}</div>}</>}
    <DetailDialog item={detalle} onClose={() => setDetalle(null)}/>
  </main>;
}
