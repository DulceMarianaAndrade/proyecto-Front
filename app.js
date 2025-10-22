//Manejo del modal de login (funciona en cualquier página)
document.addEventListener('DOMContentLoaded', function() {
    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const closeModal = document.getElementById('closeModal');

    if (loginBtn && loginModal && closeModal) {
        //Abrir modal al hacer clic en el botón de login
        loginBtn.onclick = function() {
            loginModal.style.display = 'block';
        };
        //Cerrar modal al hacer clic en la X
        closeModal.onclick = function() {
            loginModal.style.display = 'none';
        };
        //Cerrar modal si el usuario hace clic fuera de él
        window.onclick = function(event) {
            if (event.target === loginModal) {
                loginModal.style.display = 'none';
            }
        };
    }

    //Capturamos el formulario
    const form = document.getElementById("formLogin");

    if(form){
        //Escuchamos el evento "submit"
        form.addEventListener("submit", async (e) => {
            e.preventDefault(); // evita que la página se recargue

            //Obtener los valores escritos por el usuario
            const login = document.getElementById("login").value;
            const contrasena = document.getElementById("password").value;
            
            //Enviar los datos al servidor usando fetch + async/await
            try {
                const res = await fetch("http://localhost:3000/api/login", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        cuenta: login,
                        contrasena: contrasena
                    })
                });

                let data;
                try {
                    data = await res.json();
                } catch (parseError) {
                    console.warn("Respuesta no JSON del servidor", parseError);
                    data = {};
                }

                //Revisar la respuesta
                if (res.ok) {
                    const cuenta = data.usuario?.cuenta;
                    if (cuenta) {
                        // SweetAlert2 en lugar de alert
                        Swal.fire({
                            icon: 'success',
                            title: '¡Acceso permitido!',
                            text: `Bienvenido ${cuenta}`,
                            timer: 2000,
                            showConfirmButton: false
                        });

                        console.log("Usuario recibido:", data.usuario);
                        //Mostrar el nombre junto al candado
                        const userNameSpan = document.getElementById('userName');
                        if (userNameSpan) userNameSpan.textContent = cuenta;
                        //Cerrar modal automáticamente
                        if (loginModal) loginModal.style.display = 'none';
                    } else {
                        console.warn("200 OK sin usuario:", data);
                        Swal.fire({
                            icon: 'warning',
                            title: 'Error',
                            text: 'Respuesta incompleta del servidor. No se permite el acceso.'
                        });
                    }
                } else {
                    //Respuesta de error: mostrar mensaje si viene en el body
                    Swal.fire({
                        icon: 'error',
                        title: `Error ${res.status}`,
                        text: data?.error ?? res.statusText
                    });
                    //Limpiar los campos del formulario tras error
                    const loginInput = document.getElementById("login");
                    const passInput = document.getElementById("password");
                    if (loginInput) loginInput.value = "";
                    if (passInput) passInput.value = "";
                }
            }catch(err){
                console.error("Error al conectar con el servidor:", err);
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'No se pudo conectar con el servidor'
                });
            }
        });
    }

    //Mostrar fecha actual en footer
    const currentDate = document.getElementById('currentDate');
    if(currentDate) currentDate.textContent = new Date().getFullYear();
});