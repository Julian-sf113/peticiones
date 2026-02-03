const eliminarPublicacion = async (id) => {
    const respuesta = await fetch(`http://localhost:3000/posts/${id}`, {
        method: 'DELETE'
    });

    console.log('Publicación eliminada');
};

function eliminar() {
    eliminarPublicacion(1)
     .then(respuesta => console.log(respuesta));
}

eliminar();