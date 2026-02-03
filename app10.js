const obtenerPosts = async () =>{
    let respuesta = await fetch('http://localhost:3000/posts');
    let datos = await respuesta.json();

    console.log(`Código de estado: ${respuesta.status}`);
    console.log(`Datos obtenidos:`, datos);
};


obtenerPosts();