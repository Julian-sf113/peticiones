const usuarioEspecifico = async(userId, title, body) => {
    let respuesta = await fetch(`http://localhost:3000/posts`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            userId: userId,
            title: title,
            body: body
        })
    });
 
 return await respuesta.json();

}

usuarioEspecifico(1, `Mi primer post`, `Estoy aprendiendo a usar fetch con POST`)
.then(respuesta => console.log(respuesta))