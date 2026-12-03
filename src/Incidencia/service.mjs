import { crearIncidenciaRepository, listarIncidenciaRepository, cambiarPrioridadIncidenciaRepository } from './repository.mjs';

export async function cambiarPrioridadIncidenciaService(incidenciaId, prioridad) {
  await cambiarPrioridadIncidenciaRepository(incidenciaId, prioridad);
  return incidencia;
} 

export async function crearIncidenciaService(incidencia) {
  const incidenciaId = Date.now();
  const incidencia = { incidenciaId, descripcion, prioridad, ubicacion, publicacionId };
  await crearIncidenciaRepository(incidencia);
  return incidencia;
}

export async function listarIncidenciasService() {
  return await listarIncidenciasRepository();
}