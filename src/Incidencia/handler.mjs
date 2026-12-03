
import { crearIncidenciaService, listarIncidenciaService, cambiarPrioridadIncidenciaService} from './service.mjs';

export async function cambiarPrioridadHandler(event) {
  const { incidenciaId, prioridad } = JSON.parse(event.body);
  await cambiarPrioridadIncidenciaService(incidenciaId, prioridad);
  return { statusCode: 200, body: JSON.stringify({ incidenciaId, prioridad }) };
}

export async function crearHandler(event) {
  const { descripcion, publicacionId } = JSON.parse(event.body);
  const incidencia = await crearIncidenciaService({ descripcion, publicacionId });
  return { statusCode: 201, body: JSON.stringify(incidencia) };
}

export async function listarHandler() {
  const incidencias = await listarIncidenciasService();
  return { statusCode: 200, body: JSON.stringify(incidencias) };
}