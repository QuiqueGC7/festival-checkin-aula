export const TABLA_PUBLICACION = new Table({
  name: process.env.TABLA_PUBLICACION, documentClient: db,
  partitionKey: { name: 'PUBLICACION_ID', type: 'number' }
});
export const TABLA_INCIDENCIA = new Table({
  name: process.env.TABLA_INCIDENCIA, documentClient: db,
  partitionKey: { name: 'INCIDENCIA_ID', type: 'number' },
  indexes: {
    PorPublicacion: {
      type: 'global',
      partitionKey: { name: 'PUBLICACION_ID', type: 'number' },
      sortKey: { name: 'INCIDENCIA_ID', type: 'number' }
    }
  }
});

export const MODELO_PUBLICACION = new Entity({
  name: 'Publicacion', table: TABLA_PUBLICACION,
  entityAttribute: false, timestamps: false,
  schema: item({
    publicacionId: number().key().savedAs('PUBLICACION_ID'),
    nombre: string().savedAs('NOMBRE'),
    paginas: number().savedAs('PAGINAS'),
    coleccion: string().savedAs('COLECCION'),
    editorialId: number().savedAs('EDITORIAL_ID')
  })
});
 
export const MODELO_INCIDENCIA = new Entity({
  name: 'Incidencia', table: TABLA_INCIDENCIA,
  entityAttribute: false, timestamps: false,
  schema: item({
    incidenciaId: number().key().savedAs('INCIDENCIA_ID'),
    descripcion: string().savedAs('DESCRIPCION'),
    prioridad: number().savedAs('PRIORIDAD'),
    ubicacion: string().savedAs('UBICACION')
  })
});