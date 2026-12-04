import { Button, Chip, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel } from '@mui/material';

export default function DataTable({ items, onDetalle, orden, onOrdenar }) {
  return <TableContainer component={Paper} variant="outlined"><Table aria-label="Comparación de indicadores">
    <TableHead><TableRow>
      <TableCell sortDirection={orden}><TableSortLabel active direction={orden} onClick={onOrdenar}>Indicador</TableSortLabel></TableCell>
      {['Valor publicado','Unidad','Fecha del dato'].map(h => <TableCell key={h}>{h}</TableCell>)}
    </TableRow></TableHead>
    <TableBody>{items.map(item => <TableRow key={item.codigo}>
      <TableCell component="th" scope="row"><Button onClick={() => onDetalle(item)}>{item.nombre}</Button></TableCell>
      <TableCell>{item.valor}</TableCell><TableCell><Chip label={item.unidad} size="small"/></TableCell><TableCell>{item.fecha}</TableCell>
    </TableRow>)}</TableBody>
  </Table></TableContainer>;
}
