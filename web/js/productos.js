// Prendas de la demo. Nombres, precios y descripciones son de ejemplo.
window.DLC = {
  // Número de ejemplo: reemplazar por el WhatsApp real de la tienda (con código de país, sin + ni espacios).
  whatsapp: "5490000000000",
  categorias: [
    { id: "para-salir", nombre: "Para salir" },
    { id: "tops", nombre: "Tops y blusas" },
    { id: "camperas", nombre: "Camperas" },
    { id: "conjuntos", nombre: "Conjuntos" }
  ],
  productos: [
    {
      id: "vestido-nube", nombre: "Vestido Nube", precio: 72900, nuevo: true,
      categorias: ["para-salir"], colores: ["Gris y negro"], talles: ["S", "M", "L"],
      fotos: ["vestido-nube", "vestido-nube-2"],
      descripcion: "Vestido largo de tul estampado efecto batik, escote profundo con breteles cruzados, aberturas en la cintura y tajo."
    },
    {
      id: "conjunto-charol", nombre: "Conjunto Charol", precio: 64900, nuevo: true,
      categorias: ["para-salir", "conjuntos"], colores: ["Negro"], talles: ["S", "M", "L"],
      fotos: ["conjunto-charol"],
      descripcion: "Top strapless con broches y minifalda tableada, los dos en charol. Para la noche, con botas o tacos."
    },
    {
      id: "top-volados", nombre: "Top Volados", precio: 38900, nuevo: true,
      categorias: ["para-salir", "tops"], colores: ["Negro"], talles: ["S", "M", "L"],
      fotos: ["top-volados"],
      descripcion: "Top de breteles finos con volados de gasa que caen largos atrás. Queda bien con short o jean."
    },
    {
      id: "campera-tachas", nombre: "Campera Tachas", precio: 89900, nuevo: true,
      categorias: ["camperas", "para-salir"], colores: ["Marrón"], talles: ["S", "M", "L", "XL"],
      fotos: ["campera-tachas"],
      descripcion: "Campera de cuero ecológico con tachas plateadas en los hombros, cinturón y cierres metálicos."
    },
    {
      id: "campera-marron", nombre: "Campera Biker", precio: 82900,
      categorias: ["camperas"], colores: ["Marrón"], talles: ["S", "M", "L", "XL"],
      fotos: ["campera-marron"],
      descripcion: "Campera corta estilo biker en cuero ecológico marrón, con cierres cruzados y cinturón."
    },
    {
      id: "blusa-popelin", nombre: "Blusa Popelín", precio: 32900, nuevo: true,
      categorias: ["tops"], colores: ["Marrón", "Negro"], talles: ["S", "M", "L"],
      fotos: ["blusa-popelin", "blusa-popelin-2"],
      descripcion: "Blusa de popelín con mangas abullonadas y elástico en la cintura. Se usa con o sin hombros."
    },
    {
      id: "blusa-hombros", nombre: "Blusa Hombros Libres", precio: 30900,
      categorias: ["tops", "para-salir"], colores: ["Marrón"], talles: ["S", "M", "L"],
      fotos: ["blusa-hombros"],
      descripcion: "Blusa con escote bote para usar con los hombros al aire, mangas fruncidas y peplum."
    },
    {
      id: "conjunto-lunares", nombre: "Conjunto Lunares", precio: 54900,
      categorias: ["conjuntos"], colores: ["Marrón con lunares"], talles: ["S", "M", "L"],
      fotos: ["conjunto-lunares", "conjunto-lunares-2", "conjunto-lunares-3"],
      descripcion: "Musculosa y pantalón ancho con lunares crudos sobre fondo marrón. Liviano, para el día."
    },
    {
      id: "conjunto-arena", nombre: "Conjunto Arena", precio: 61900,
      categorias: ["conjuntos"], colores: ["Arena"], talles: ["S", "M", "L", "XL"],
      fotos: ["conjunto-arena", "conjunto-arena-2"],
      descripcion: "Camisa oversize sin mangas con bordado en el bolsillo y pantalón sastrero de tiro alto."
    }
  ]
};

window.DLC.precio = function (n) {
  return "$ " + n.toLocaleString("es-AR");
};
window.DLC.linkWhatsapp = function (texto) {
  return "https://wa.me/" + window.DLC.whatsapp + "?text=" + encodeURIComponent(texto);
};
