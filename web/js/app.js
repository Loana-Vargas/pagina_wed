(function () {
  var D = window.DLC;
  var pagina = document.body.dataset.pagina;

  var iconoChat = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C6.9 3 3 6.6 3 11c0 2.3 1.1 4.4 2.9 5.9L5 21l4.2-2.1c.9.2 1.8.3 2.8.3 5.1 0 9-3.6 9-8.1S17.1 3 12 3zm-4 9.3a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm4 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm4 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6z"/></svg>';

  // Encabezado
  var enc = document.querySelector("[data-encabezado]");
  if (enc) {
    var actual = function (p) { return pagina === p ? ' aria-current="page"' : ""; };
    enc.innerHTML =
      '<div class="wrap">' +
        '<a class="marca" href="index.html">DE LA CRUZ</a>' +
        '<ul class="menu">' +
          '<li><a href="catalogo.html"' + actual("catalogo") + '>Catálogo</a></li>' +
          D.categorias.map(function (c) { return '<li><a href="catalogo.html#' + c.id + '">' + c.nombre + "</a></li>"; }).join("") +
          '<li><a href="index.html#visitanos">Visitanos</a></li>' +
        "</ul>" +
        '<a class="enc-wsp" href="' + D.linkWhatsapp("Hola! Quería hacer una consulta.") + '" target="_blank" rel="noopener">WhatsApp</a>' +
      "</div>";
  }

  // Pie
  var pie = document.querySelector("[data-pie]");
  if (pie) {
    pie.innerHTML =
      '<div class="wrap">' +
        '<div class="pie-arriba">' +
          '<div><p style="max-width:34ch;color:var(--arena)">Espacio de diseño. Ropa de mujer para el día y, sobre todo, <span class="acento" style="color:var(--durazno)">para salir</span>.</p></div>' +
          "<div><h3>Comprar</h3><ul>" + D.categorias.map(function (c) { return '<li><a href="catalogo.html#' + c.id + '">' + c.nombre + "</a></li>"; }).join("") + "</ul></div>" +
          '<div><h3>Seguinos</h3><ul><li><a href="https://www.instagram.com/delacruz_espaciodediseno/" target="_blank" rel="noopener">Instagram</a></li><li><a href="' + D.linkWhatsapp("Hola!") + '" target="_blank" rel="noopener">WhatsApp</a></li></ul></div>' +
          '<div><h3>Local</h3><ul><li>Dirección de ejemplo 1234</li><li>Lun a sáb · 10 a 20 h</li></ul></div>' +
        "</div>" +
        '<div class="display pie-marca" aria-hidden="true">DE LA CRUZ</div>' +
        '<div class="pie-abajo"><span>© 2026 De La Cruz · @delacruz_espaciodediseno</span><span>Demo: precios, dirección y horarios de ejemplo</span></div>' +
      "</div>";
  }

  // WhatsApp flotante (en la ficha lo reemplaza el botón de consulta)
  if (pagina !== "producto") {
    var f = document.createElement("a");
    f.className = "wsp-flotante";
    f.href = D.linkWhatsapp("Hola! Quería hacer una consulta.");
    f.target = "_blank"; f.rel = "noopener";
    f.setAttribute("aria-label", "Escribinos por WhatsApp");
    f.innerHTML = iconoChat + "<span>Escribinos</span>";
    document.body.appendChild(f);
  }

  function tarjeta(p) {
    return '<a class="tarjeta" href="producto.html#' + p.id + '">' +
      '<div class="foto"><img src="img/' + p.fotos[0] + '.jpg" alt="' + p.nombre + '" loading="lazy">' +
      (p.nuevo ? '<span class="etiqueta">Nuevo</span>' : "") + "</div>" +
      '<div class="fila"><span>' + p.nombre + "</span><span>" + D.precio(p.precio) + "</span></div></a>";
  }
  D.tarjeta = tarjeta;

  // Grillas simples: data-grilla="nuevo" o un id de categoría
  document.querySelectorAll("[data-grilla]").forEach(function (el) {
    var filtro = el.dataset.grilla;
    var lista = D.productos.filter(function (p) { return filtro === "nuevo" ? p.nuevo : p.categorias.indexOf(filtro) > -1; });
    el.innerHTML = lista.slice(0, Number(el.dataset.max || 8)).map(tarjeta).join("");
  });

  // Catálogo
  if (pagina === "catalogo") {
    var chips = document.querySelector("[data-filtros]");
    var grilla = document.querySelector("[data-catalogo]");
    var titulo = document.querySelector("[data-titulo]");
    var cuenta = document.querySelector("[data-cuenta]");
    var opciones = [{ id: "", nombre: "Todo" }].concat(D.categorias);
    chips.innerHTML = opciones.map(function (c) {
      return '<a class="chip" href="#' + c.id + '" data-id="' + c.id + '">' + c.nombre + "</a>";
    }).join("");
    var pintar = function () {
      var id = location.hash.replace("#", "");
      var cat = D.categorias.filter(function (c) { return c.id === id; })[0];
      var lista = cat ? D.productos.filter(function (p) { return p.categorias.indexOf(id) > -1; }) : D.productos;
      titulo.textContent = cat ? cat.nombre : "Catálogo";
      cuenta.textContent = lista.length + (lista.length === 1 ? " prenda" : " prendas");
      grilla.innerHTML = lista.map(tarjeta).join("");
      chips.querySelectorAll(".chip").forEach(function (ch) {
        ch.setAttribute("aria-current", ch.dataset.id === (cat ? id : "") ? "true" : "false");
      });
    };
    window.addEventListener("hashchange", pintar);
    pintar();
  }

  // Ficha de producto
  if (pagina === "producto") {
    var cont = document.querySelector("[data-ficha]");
    var mostrar = function () {
      var id = location.hash.replace("#", "");
      var p = D.productos.filter(function (x) { return x.id === id; })[0] || D.productos[0];
      document.title = p.nombre + " · De La Cruz";
      var cat = D.categorias.filter(function (c) { return c.id === p.categorias[0]; })[0];
      var estado = { talle: null, color: p.colores[0], foto: 0 };

      cont.innerHTML =
        '<nav class="migas" aria-label="Ubicación"><a href="catalogo.html">Catálogo</a> / <a href="catalogo.html#' + cat.id + '">' + cat.nombre + "</a> / <span>" + p.nombre + "</span></nav>" +
        '<div class="ficha">' +
          '<div class="galeria">' +
            '<div class="galeria-principal"><img data-principal src="img/' + p.fotos[0] + '.jpg" alt="' + p.nombre + '"></div>' +
            (p.fotos.length > 1 ? '<div class="miniaturas">' + p.fotos.map(function (f, i) {
              return '<button type="button" class="mini" data-foto="' + i + '" aria-label="Ver foto ' + (i + 1) + '" aria-pressed="' + (i === 0) + '"><img src="img/' + f + '.jpg" alt=""></button>';
            }).join("") + "</div>" : "") +
          "</div>" +
          '<div class="info">' +
            (p.nuevo ? '<p class="eyebrow" style="color:var(--caramelo)">Nuevo ingreso</p>' : "") +
            '<h1 class="display ficha-nombre">' + p.nombre + "</h1>" +
            '<p class="ficha-precio">' + D.precio(p.precio) + "</p>" +
            '<p class="ficha-desc">' + p.descripcion + "</p>" +
            '<div class="opcion"><p class="eyebrow">Color · <span data-color-txt>' + estado.color + "</span></p>" +
              '<div class="opciones">' + p.colores.map(function (c, i) {
                return '<button type="button" class="op" data-color="' + c + '" aria-pressed="' + (i === 0) + '">' + c + "</button>";
              }).join("") + "</div></div>" +
            '<div class="opcion"><p class="eyebrow">Talle</p>' +
              '<div class="opciones">' + p.talles.map(function (t) {
                return '<button type="button" class="op op--talle" data-talle="' + t + '" aria-pressed="false">' + t + "</button>";
              }).join("") + "</div>" +
              '<p class="aviso" data-aviso>Elegí un talle para consultar.</p></div>' +
            '<a class="boton boton-consulta" data-consulta target="_blank" rel="noopener">' + iconoChat.replace("<svg", '<svg style="width:20px;height:20px;fill:currentColor"') + "Consultar por WhatsApp</a>" +
            '<ul class="detalles"><li><b>Retiro en el local</b>Lun a sáb de 10 a 20 h.</li><li><b>Envíos</b>A todo el país, coordinando por WhatsApp.</li><li><b>Cambios</b>Dentro de los 30 días, con etiqueta.</li></ul>' +
          "</div>" +
        "</div>";

      var boton = cont.querySelector("[data-consulta]");
      var aviso = cont.querySelector("[data-aviso]");
      var actualizar = function () {
        var txt = "Hola! Me interesa " + p.nombre + " (" + D.precio(p.precio) + ")" +
          ", color " + estado.color + (estado.talle ? ", talle " + estado.talle : "") + ". ¿Hay stock?";
        boton.href = D.linkWhatsapp(txt);
        aviso.textContent = estado.talle ? "Te respondemos por WhatsApp con el stock." : "Elegí un talle para consultar.";
      };
      cont.querySelectorAll("[data-talle]").forEach(function (b) {
        b.addEventListener("click", function () {
          estado.talle = b.dataset.talle;
          cont.querySelectorAll("[data-talle]").forEach(function (o) { o.setAttribute("aria-pressed", o === b); });
          actualizar();
        });
      });
      cont.querySelectorAll("[data-color]").forEach(function (b) {
        b.addEventListener("click", function () {
          estado.color = b.dataset.color;
          cont.querySelector("[data-color-txt]").textContent = estado.color;
          cont.querySelectorAll("[data-color]").forEach(function (o) { o.setAttribute("aria-pressed", o === b); });
          actualizar();
        });
      });
      var principal = cont.querySelector("[data-principal]");
      cont.querySelectorAll("[data-foto]").forEach(function (b) {
        b.addEventListener("click", function () {
          principal.src = "img/" + p.fotos[Number(b.dataset.foto)] + ".jpg";
          cont.querySelectorAll("[data-foto]").forEach(function (o) { o.setAttribute("aria-pressed", o === b); });
        });
      });
      actualizar();

      // Relacionados
      var rel = document.querySelector("[data-relacionados]");
      var otros = D.productos.filter(function (x) { return x.id !== p.id && x.categorias.some(function (c) { return p.categorias.indexOf(c) > -1; }); });
      if (otros.length < 4) otros = otros.concat(D.productos.filter(function (x) { return x.id !== p.id && otros.indexOf(x) < 0; }));
      rel.innerHTML = otros.slice(0, 4).map(tarjeta).join("");
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", mostrar);
    mostrar();
  }
})();
