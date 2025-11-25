const API = import.meta.env.VITE_API_URL;
async function enviarObra(obra) {
  await fetch(`${API}/api/obras`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(obra)
  });
}


/*
crearObra({
  titulo: "Mi novela",
  genero: "Fantasía",
  descripcion: "Una historia épica..."
});
*/
