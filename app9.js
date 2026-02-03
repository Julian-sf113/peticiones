fetch('http://localhost:3000/posts/${id}', { method: 'DELETE' })
  .then(respuestaDelete => {
    console.log("Estado tras eliminar:", respuestaDelete.status);

    // PASO 2: Intentar obtener el post que acabamos de "borrar"
    return fetch('https://jsonplaceholder.typicode.com/posts/1');
  })
  .then(respuestaGet => {
    console.log("Estado al intentar buscarlo de nuevo:", respuestaGet.status);
    return respuestaGet.json();
  })
  .then(datos => {
    console.log("Contenido de la respuesta:", datos);
  });