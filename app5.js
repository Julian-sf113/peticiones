const crearComentario = async (postId, name, body) =>{
    let respuesta = await fetch(`http://localhost:3000/comments`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            postId: postId,
            name: name,
            body: body
        })
    });

    return await respuesta.json();
}

function comentar (){
    crearComentario(1, `Este es un comentario de prueba con API`)
    .then(respuesta => console.log(respuesta))
}

comentar();