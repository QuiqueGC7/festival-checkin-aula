import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_PUBLICACION, MODELO_INCIDENCIA } from '../models/publicacion-incidencia.model.mjs';

export async function cambiarPrioridadIncidenciaRepository(incidenciaId, prioridad) {
  await MODELO_INCIDENCIA.build(EntityRepository).update(
    { incidenciaId, prioridad },
    { condition: { attr: 'incidenciaId', exists: true } }
  );
}

export async function crearIncidenciaRepository(incidencia) {
  await MODELO_INCIDENCIA.build(EntityRepository).put(
    incidencia,
    { condition: { attr: 'incidenciaId', exists: false } }
  );
}

export async function listarIncidenciasRepository() {
  const { Items = [] } = await MODELO_INCIDENCIA.build(EntityRepository).query(
    { index: 'porPublicacion', partition: incidencia.publicacionId},
    { update: { returnValues: 'ALL_NEW' } }
  );
  return Items;
}