const camposIndicador = ['codigo', 'nombre', 'unidad', 'valor', 'categoria', 'fecha'];

function indicadorValido(item) {
  return item != null && camposIndicador.every(campo =>
    typeof item[campo] === 'string' && item[campo].trim().length > 0);
}

export async function consultarIndicadores(signal) {
  let response;
  try {
    response = await fetch('/api/indicadores', { signal });
  } catch {
    throw new Error('No se pudo conectar con el BFF. Verifica la conexión y vuelve a actualizar.');
  }
  if (!response.ok) throw new Error('El BFF no pudo completar la consulta.');
  const data = await response.json().catch(() => null);
  if (!Array.isArray(data?.indicadores) || !data.indicadores.every(indicadorValido) ||
      typeof data.degradado !== 'boolean' || typeof data.consultado !== 'string' ||
      !Number.isFinite(Date.parse(data.consultado))) {
    throw new Error('El BFF devolvió una respuesta inesperada.');
  }
  return data;
}
