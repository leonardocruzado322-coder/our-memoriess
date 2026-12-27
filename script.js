
// ======================================
// 1. CALENDARIO DE 31 RECUERDOS
// ======================================

const mensajes = [
    "Una fotito de nuestras sombritas juntos amorcito en el condominio",
    "Lumbreritas observando un partido de voley que te encantaba",
    "Cuando estabamos rellenando el álbum del mundial (hay que escaparnos para ir al centro a terminar de llenar el álbum)",
    "El día de mi cumpleaños amor fue un regalo que me gustó mucho mi vida y te lo agradezco un montón",
    "La vez que tomamos un fourloko y acabamos lokos",
    "Subimos el cerro de Pasco amor y tuvimos un hermoso atardecer",
    "¿Por qué eres tan bella amor? Me dan ganas de estar pegado a ti",
    "Amor pareciera que eres de Rusia ¿Eres rusa?",
    "Unas de las mejores fotos amor que me gustan porque sales guapa y chill",
    "Cuando en Tarma te hacías tus peinados tops",
    "Cuando mi tía nos invitó a su babyshower gozu",
    "La primera vez que te sorprendí con las flores amor",
    "Comiendo tus nuggets amorcito",
    "Selfie con el amor de mi vida",
    "Amor ya parece que vas a trabajar y te ves hermosa",
    "Me gusta cuando me envías fotitos randoms amor",
    "Post jalowin con el mejor traje del siglo",
    "Llegaron a salvar jolowin",
    "Me volví fotógrafo por ti mi vida",
    "Me hice bolita de la nada amor no me acuerdo por qué",
    "MI INGENIERA HERMOSA BELLA PRECIOSA",
    "Siempre le cambiaremos las tapitas oki? y si no lo hago me pegas",
    "El japiverdetuyu del gordo",
    "FAK AMOR porque eres tan besha",
    "When cuando como el gordo durmiendo",
    "Mi PAPITA comiendo su tortita ñam ñam",
    "Momento histórico chat mi amorcito tomando awita",
    "AJASKSJAKJS amor el hipopótamo se fusionó con tu naricita",
    "La foto más random que me enviaste amorcito lo voy a poner de destacada",
    "Siempre amorcito comiendo su brostercito juntitos",
    "Foto cuando llegaste tarde a la academia amorcito"
];


// ======================================
// 2. ELEMENTOS DEL MODAL
// ======================================

const modal = document.getElementById("modal");
const contenidoModal = document.getElementById("modal-contenido");
const imagenModal = document.getElementById("imagen-modal");
const tituloModal = document.getElementById("titulo-modal");
const mensajeModal = document.getElementById("mensaje-modal");

function abrirRecuerdo(dia) {
    if (!modal || !contenidoModal || !imagenModal ||
        !tituloModal || !mensajeModal) {
        console.error("Faltan elementos del modal en index.html");
        return;
    }

    const extension = dia <= 10 ? "jpg" : "jpeg";

    imagenModal.onerror = () => {
        console.error(`No se encontró: Fotos/foto${dia}.${extension}`);
        imagenModal.alt = "No se encontró la fotografía";
    };

   imagenModal.src = `${window.location.origin}/our-memoriess/Fotos/foto${dia}.${extension}`;
    imagenModal.alt = `Foto del recuerdo ${dia}`;

    tituloModal.textContent = `Día ${dia}`;
    mensajeModal.textContent = mensajes[dia - 1];

    contenidoModal.classList.remove("girada");
    modal.classList.add("activo");
}

function cerrarModal() {
    modal?.classList.remove("activo");
    contenidoModal?.classList.remove("girada");
}


// ======================================
// 3. CREAR CALENDARIO
// ======================================

function crearCalendario() {
    const album = document.getElementById("album");

    if (!album) {
        console.error("No existe el elemento #album");
        return;
    }

    album.innerHTML = "";

    mensajes.forEach((mensaje, indice) => {
        const dia = indice + 1;
        const cuadro = document.createElement("button");

        cuadro.type = "button";
        cuadro.className = "dia";

        const numero = document.createElement("span");
        numero.textContent = dia;

        const descripcion = document.createElement("small");
        descripcion.textContent = "Recuerdo ❤️";

        cuadro.appendChild(numero);
        cuadro.appendChild(descripcion);

        cuadro.addEventListener("click", () => abrirRecuerdo(dia));

        album.appendChild(cuadro);
    });

    console.log("Calendario creado correctamente");
}


// ======================================
// 4. BOTONES DEL MODAL
// ======================================

crearCalendario();

document.getElementById("cerrar-modal")
    ?.addEventListener("click", cerrarModal);

document.getElementById("cerrar-modal-2")
    ?.addEventListener("click", cerrarModal);

document.getElementById("btn-girar")
    ?.addEventListener("click", () => {
        contenidoModal?.classList.add("girada");
    });

document.getElementById("btn-volver")
    ?.addEventListener("click", () => {
        contenidoModal?.classList.remove("girada");
    });

modal?.addEventListener("click", (evento) => {
    if (evento.target === modal) cerrarModal();
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") cerrarModal();
});


// ======================================
// 5. CONEXIÓN CON SUPABASE
// ======================================

const SUPABASE_URL = "https://ngfcyjzdmjzcmupzistw.supabase.co";
const SUPABASE_KEY = "sb_publishable_473MaeDzUls5stlrzQ0NTQ_CBSKRJPO";

let supabaseClient = null;
let usuarioActual = null;

const estadoLogin = document.getElementById("estado-login");

if (window.supabase) {
    supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );
} else if (estadoLogin) {
    estadoLogin.textContent =
        "No se pudo cargar Supabase. Recarga la página.";
    console.error("No se encontró la biblioteca de Supabase.");
}


// ======================================
// 6. ELEMENTOS DEL ÁLBUM
// ======================================

const formularioLogin = document.getElementById("form-login");
const loginBox = document.getElementById("login-box");
const panelUsuario = document.getElementById("panel-usuario");

const correoLogin = document.getElementById("correo-login");
const claveLogin = document.getElementById("clave-login");
const correoUsuario = document.getElementById("correo-usuario");

const formularioRecuerdo = document.getElementById("formulario-recuerdo");
const fotoNueva = document.getElementById("foto-nueva");
const descripcionNueva = document.getElementById("descripcion-nueva");
const botonSubir = document.getElementById("btn-subir");
const estadoSubida = document.getElementById("estado-subida");

const galeria = document.getElementById("galeria-compartida");


// ======================================
// 7. ACTUALIZAR SESIÓN
// ======================================

async function actualizarSesion(session) {
    usuarioActual = session?.user || null;

    if (usuarioActual) {
        if (loginBox) loginBox.hidden = true;
        if (panelUsuario) panelUsuario.hidden = false;
        if (formularioRecuerdo) formularioRecuerdo.hidden = false;

        if (correoUsuario) {
            correoUsuario.textContent = usuarioActual.email || "";
        }

        await cargarGaleria();
    } else {
        if (loginBox) loginBox.hidden = false;
        if (panelUsuario) panelUsuario.hidden = true;
        if (formularioRecuerdo) formularioRecuerdo.hidden = true;

        if (galeria) {
            galeria.innerHTML =
                "<p>Inicia sesión para ver nuestros nuevos recuerdos.</p>";
        }
    }
}


// ======================================
// 8. INICIAR SESIÓN
// ======================================

formularioLogin?.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    if (!supabaseClient) {
        if (estadoLogin) {
            estadoLogin.textContent = "No hay conexión con Supabase.";
        }
        return;
    }

    if (!correoLogin || !claveLogin) return;

    if (estadoLogin) estadoLogin.textContent = "Ingresando...";

    try {
        const { data, error } =
            await supabaseClient.auth.signInWithPassword({
                email: correoLogin.value.trim(),
                password: claveLogin.value
            });

        if (error) throw error;

        await actualizarSesion(data.session);

        if (estadoLogin) {
            estadoLogin.textContent =
                "Sesión iniciada correctamente 💚";
        }
    } catch (error) {
        console.error("Error de inicio de sesión:", error);

        if (estadoLogin) {
            estadoLogin.textContent =
                "No se pudo iniciar sesión. Revisa el correo y la contraseña.";
        }
    }
});


// ======================================
// 9. CERRAR SESIÓN
// ======================================

document.getElementById("btn-cerrar-sesion")
    ?.addEventListener("click", async () => {
        if (!supabaseClient) return;

        try {
            const { error } = await supabaseClient.auth.signOut();

            if (error) throw error;

        } catch (error) {
            console.error("Error al cerrar sesión:", error);

            if (estadoLogin) {
                estadoLogin.textContent = "No se pudo cerrar sesión.";
            }
        }
    });


// ======================================
// 10. COMPROBAR SESIÓN
// ======================================

if (supabaseClient) {
    supabaseClient.auth.onAuthStateChange((_evento, session) => {
        actualizarSesion(session).catch(console.error);
    });

    supabaseClient.auth.getSession()
        .then(({ data, error }) => {
            if (error) throw error;
            return actualizarSesion(data.session);
        })
        .catch((error) => {
            console.error("Error al comprobar sesión:", error);

            if (estadoLogin) {
                estadoLogin.textContent =
                    "No se pudo comprobar la sesión.";
            }
        });
}


// ======================================
// 11. SUBIR FOTOGRAFÍAS Y NOTAS
// ======================================

botonSubir?.addEventListener("click", async (evento) => {
    evento.preventDefault();

    if (!supabaseClient || !usuarioActual) {
        if (estadoSubida) {
            estadoSubida.textContent = "Primero debes iniciar sesión.";
        }
        return;
    }

    if (!fotoNueva || !descripcionNueva || !estadoSubida) return;

    const archivo = fotoNueva.files?.[0];
    const descripcion = descripcionNueva.value.trim();

    if (!archivo) {
        estadoSubida.textContent = "Selecciona una fotografía.";
        return;
    }

    if (!archivo.type.startsWith("image/")) {
        estadoSubida.textContent = "El archivo debe ser una imagen.";
        return;
    }

    if (archivo.size > 5 * 1024 * 1024) {
        estadoSubida.textContent = "La imagen debe pesar menos de 5 MB.";
        return;
    }

    if (!descripcion) {
        estadoSubida.textContent = "Escribe una descripción.";
        return;
    }

    botonSubir.disabled = true;
    estadoSubida.textContent = "Guardando nuestro recuerdo...";

    let rutaFoto = null;

    try {
        const nombreSeguro = archivo.name.replace(
            /[^a-zA-Z0-9._-]/g,
            "_"
        );

        rutaFoto =
            `${usuarioActual.id}/${Date.now()}-${nombreSeguro}`;

        const { error: errorFoto } = await supabaseClient
            .storage
            .from("recuerdos")
            .upload(rutaFoto, archivo, {
                contentType: archivo.type,
                upsert: false
            });

        if (errorFoto) throw errorFoto;

        const { error: errorDatos } = await supabaseClient
            .from("memorias")
            .insert({
                descripcion,
                foto_path: rutaFoto,
                creado_por: usuarioActual.id
            });

        if (errorDatos) throw errorDatos;

        estadoSubida.textContent =
            "¡Recuerdo guardado correctamente! 💚";

        fotoNueva.value = "";
        descripcionNueva.value = "";

        await cargarGaleria();

    } catch (error) {
        console.error("Error al guardar:", error);

        if (rutaFoto) {
            const { error: errorEliminar } = await supabaseClient
                .storage
                .from("recuerdos")
                .remove([rutaFoto]);

            if (errorEliminar) {
                console.error("No se pudo eliminar la foto:", errorEliminar);
            }
        }

        estadoSubida.textContent =
            "No se pudo guardar. Revisa los permisos y las tablas de Supabase.";

    } finally {
        botonSubir.disabled = false;
    }
});


// ======================================
// 12. CARGAR GALERÍA COMPARTIDA
// ======================================

async function cargarGaleria() {
    if (!supabaseClient || !usuarioActual || !galeria) return;

    galeria.innerHTML = "<p>Cargando nuestros recuerdos...</p>";

    const { data: recuerdos, error } = await supabaseClient
        .from("memorias")
        .select("*")
        .order("creado_en", { ascending: false });

    if (error) {
        console.error("Error al cargar galería:", error);
        galeria.innerHTML =
            "<p>No se pudieron cargar los recuerdos.</p>";
        return;
    }

    if (!recuerdos?.length) {
        galeria.innerHTML =
            "<p>Aún no tenemos recuerdos compartidos. ¡Agreguemos el primero! 💚</p>";
        return;
    }

    galeria.innerHTML = "";

    for (const recuerdo of recuerdos) {
        const { data: imagen, error: errorImagen } = await supabaseClient
            .storage
            .from("recuerdos")
            .createSignedUrl(recuerdo.foto_path, 3600);

        if (errorImagen) {
            console.error("Error al mostrar imagen:", errorImagen);
            continue;
        }

        const tarjeta = document.createElement("article");
        tarjeta.className = "recuerdo-card";

        const foto = document.createElement("img");
        foto.src = imagen.signedUrl;
        foto.alt = "Nuestro recuerdo";
        foto.loading = "lazy";

        const texto = document.createElement("p");
        texto.textContent =
            recuerdo.descripcion || "Un recuerdo especial ❤️";

        const fecha = document.createElement("small");
        fecha.textContent = recuerdo.creado_en
            ? new Date(recuerdo.creado_en).toLocaleDateString("es-PE", {
                day: "numeric",
                month: "long",
                year: "numeric"
            })
            : "";

        tarjeta.appendChild(foto);
        tarjeta.appendChild(texto);
        tarjeta.appendChild(fecha);

        galeria.appendChild(tarjeta);
    }
}


// ======================================
// 13. MÚSICA DE FONDO
// ======================================

const musica = document.getElementById("musica-fondo");
const botonMusica = document.getElementById("btn-musica");

botonMusica?.addEventListener("click", async () => {
    if (!musica) return;

    if (musica.paused) {
        try {
            await musica.play();
            botonMusica.textContent = "❚❚ Pausar música ❤️";
        } catch (error) {
            console.error("Error al reproducir música:", error);
        }
    } else {
        musica.pause();
        botonMusica.textContent = "▶ Reproducir música ❤️";
    }
});
