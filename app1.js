const obtenerUsuarios = async () => {
    let respuesta = await fetch('http://localhost:3000/users');
    let datos = await respuesta.json();
    return datos;
};

const ejecutarSolicitud = async () => {
    console.log('=== SOLICITUD 1: Lista de usuarios ===');
    let usuarios = await obtenerUsuarios();
    console.log(usuarios);
};

ejecutarSolicitud();
