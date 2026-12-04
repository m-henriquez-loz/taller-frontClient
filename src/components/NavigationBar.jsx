import { AppBar, Toolbar } from '@mui/material';
import { NavLink } from 'react-router-dom';

export default function NavigationBar() {
  return <AppBar position="static" color="transparent" elevation={0} className="barra">
    <Toolbar className="container navegacion">
      <NavLink to="/" className="marca"><span aria-hidden="true">▥</span> Pulso Chile</NavLink>
      <nav aria-label="Principal"><NavLink to="/" end>Inicio</NavLink><NavLink to="/implementacion">Indicadores</NavLink></nav>
    </Toolbar>
  </AppBar>;
}
