import { Avatar, Button, Card, CardContent } from '@mui/material';
import { Link } from 'react-router-dom';
import integrantes from '../integrantes.json';

export default function HomeContainer() {
  return <main className="container py-5">
    <section className="portada">
      <div className="row align-items-center g-4">
        <div className="col-lg-8"><p className="rotulo">Observatorio económico</p>
          <h1>La economía de Chile en cifras.</h1>
          <p className="bajada">Consulta el dólar observado, la UF y otros indicadores publicados por miindicador.cl en un solo lugar.</p>
          <Button component={Link} to="/implementacion" variant="contained">Explorar indicadores →</Button>
        </div>
        <div aria-hidden="true" className="col-lg-4 grafico">{[25,45,38,65,56,82,100].map(n => <i key={n} style={{height:n+'%'}}/>)}</div>
      </div>
    </section>
    <div className="row g-4 mt-2">
      <section className="col-md-7"><h2>Origen de los datos</h2><p>La API pública miindicador.cl reúne series económicas chilenas. Nuestro BFF en NestJS consulta la fuente, clasifica los indicadores y adapta sus valores y fechas para la aplicación React.</p></section>
      <section className="col-md-5"><h2>Equipo del taller</h2>
        {integrantes.length ? integrantes.map(p => <Card variant="outlined" key={p.rol}><CardContent className="d-flex gap-3"><Avatar>{p.nombre[0]}</Avatar><div><strong>{p.nombre}</strong><br/>Rol USM {p.rol}<br/>{p.correo ? <a href={'mailto:'+p.correo}>{p.correo}</a> : 'Correo pendiente'}</div></CardContent></Card>) : <p>Identificación de integrantes pendiente.</p>}
      </section>
    </div>
  </main>;
}
