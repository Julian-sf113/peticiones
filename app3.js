// 1. Funcion para obtener los pots de un usuario especifico 

const potsUsuario = async (id) => {
    //Agregamos el id como parametro de una consulta: /userId=id
    let respuesta = await fetch(`http://localhost:3000/posts/${id}`);
    let datos = await respuesta.json();
    return datos;
};

// 2. Ejecutamos la busqueda de los pots de un usuario específico

const ejecutarSolicitud = async () => {
  
    let posts = await potsUsuario(3);
    console.log(posts);
}

ejecutarSolicitud();