const obtenerPostEliminado = async () =>{
  let respuesta = await fetch('http://localhost:3000/posts/1');
  let texto = await respuesta.text();

  console.log(`Código de estado: ${respuesta.status}`);
  console.log(`Respuesta del servidor: ${texto}`);
}

obtenerPostEliminado();