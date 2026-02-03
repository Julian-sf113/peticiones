const actualizarPostPATCH = async (id, nuevoTitulo) => {
    const respuesta = await fetch(`http://localhost:3000/posts/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            title: nuevoTitulo
        })
    });

    const data = await respuesta.json();
    console.log(data);
};

function actualizarPATCH() {
    actualizarPostPATCH(1, 'Solo cambié el título')
    .then(respuesta => console.log(respuesta));
}

actualizarPATCH();