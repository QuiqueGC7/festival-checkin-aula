
import { crearPublicacionService, listarPublicacionesService, getPublicacionService } from './service.mjs';
export async function getHandler(event) {
  const { publicacionId } = event.pathParameters;
  const publicacion = await getPublicacionService(publicacionId);
  return { statusCode: 200, body: JSON.stringify(publicacion) };
}

export async function crearHandler(event) {
  const { nombre, paginas, coleccion } = JSON.parse(event.body);
  const publicacion = await crearPublicacionService(nombre, paginas, coleccion);
  return { statusCode: 201, body: JSON.stringify(publicacion) };
}

export async function listarHandler() {
  const publicaciones = await listarPublicacionesService();
  return { statusCode: 200, body: JSON.stringify(publicaciones) };
}