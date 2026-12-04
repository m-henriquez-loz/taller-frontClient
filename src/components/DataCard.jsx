import { Avatar, Button, Card, CardActions, CardContent, CardHeader, Chip } from '@mui/material';

const siglas = { dolar: 'USD', dolar_intercambio: 'USD', euro: 'EUR', bitcoin: 'BTC',
  libra_cobre: 'Cu', tasa_desempleo: '%' };

export default function DataCard({ item, onDetalle }) {
  return <Card variant="outlined" className="h-100">
    <CardHeader avatar={<Avatar className="moneda" sx={{ fontSize: 13 }}>{siglas[item.codigo] ?? item.codigo.toUpperCase()}</Avatar>}
      title={item.nombre} subheader={item.categoria}/>
    <CardContent><strong className="valor">{item.valor}</strong><Chip size="small" label={item.unidad}/></CardContent>
    <CardActions><Button onClick={() => onDetalle(item)} aria-label={'Ver detalle de '+item.nombre}>Ver detalle →</Button></CardActions>
  </Card>;
}
