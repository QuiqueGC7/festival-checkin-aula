import { crearPublicacionRepository, listarPublicacionRepository, getPublicacionRepository } from './repository.mjs';

export async function crearPublicacionService(nombre, paginas, coleccion) {
  const publicacionId = Date.now();
  const publicacion = { publicacionId, nombre, paginas, coleccion };
  await crearPublicacionRepository(publicacion);
  return publicacion;
}

export async function listarPublicacionesService() {
  return await listarPublicacionesRepository();
}

export async function getPublicacionService(publicacionId) {
  return await getPublicacionRepository(publicacionId);
}