//1.Modificamos la función para que reciba un 'id' //
const usuarioEspecifico = async (id) => {
    // Agregamos el id al final de la ruta: /users/id
    let respuesta = await fetch(`http://localhost:3000/users/${id}`);
    let datos = await respuesta.json();
    return datos;
}

// 2. Ejecutamos la búsqueda de un usuario específico
const ejecutarSolicitud = async () => {
    console.log('=== Buscando al usuario con ID: 3 ===');
    
    let usuario = await usuarioEspecifico(3);
    console.log(usuario);
};

ejecutarSolicitud();