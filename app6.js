const actualizarPostPUT = async (id, userId, title, body) => {
    const respuesta = await fetch(`http://localhost:3000/posts/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: id,
            userId: userId,
            title: title,
            body: body
        })
    });

    const data = await respuesta.json();
    console.log(data);
};

function actualizarPUT() {
    actualizarPostPUT(1, 1, 'Título actualizado', 'Contenido actualizado completamente')
        .then(respuesta => console.log(respuesta));
}

actualizarPUT();