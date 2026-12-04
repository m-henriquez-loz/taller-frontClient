import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

export default function DetailDialog({ item, onClose }) {
  return <Dialog open={Boolean(item)} onClose={onClose} aria-labelledby="detalle" fullWidth maxWidth="xs">
    <DialogTitle id="detalle">{item?.nombre}</DialogTitle>
    {item && <DialogContent><dl>{Object.entries({'Código':item.codigo,'Categoría':item.categoria,'Valor':item.valor,'Unidad de medida':item.unidad,'Fecha del dato':item.fecha}).map(([label,value]) =>
      <div className="detalle" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></DialogContent>}
    <DialogActions><Button onClick={onClose}>Cerrar</Button></DialogActions>
  </Dialog>;
}
