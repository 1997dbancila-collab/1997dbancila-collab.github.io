(function () {
  "use strict";
  var quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var tactil = window.matchMedia("(hover: none)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; };

  /* =====================================================================
     PROYECTOS (salen de proyectos.js)
     ===================================================================== */
  var cont = $("#lista-proyectos");
  PROYECTOS.forEach(function (p, i) {
    var enCurso = p.estado === "en-curso";
    var el = document.createElement("details");
    el.className = "project revela";
    el.dataset.areas = (p.areas || []).join(" ");
    el.dataset.indice = i + 1;
    if (i === 0) el.open = true;
    el.innerHTML =
      '<summary>' +
        '<span class="led' + (enCurso ? ' amber' : '') + '" role="img" aria-label="' + (enCurso ? "En curso" : "Terminado") + '"></span>' +
        '<span class="p-head"><span class="p-title">' + esc(p.titulo) + '</span><span class="p-ctx">' + esc(p.contexto) + '</span></span>' +
        '<span class="p-year">' + esc(p.anyo) + '</span><span class="chev" aria-hidden="true"></span>' +
      '</summary>' +
      '<div class="p-body">' +
        '<p>' + esc(p.resumen) + '</p>' +
        '<ul>' + p.detalles.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join("") + '</ul>' +
        '<p class="tags">' + p.tecnologias.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join("") + '</p>' +
        (p.enlaces && p.enlaces.length ? '<p class="p-links">' + p.enlaces.map(function (l) {
          return '<a class="btn" href="' + encodeURI(l.url) + '" target="_blank" rel="noopener">' + esc(l.texto) + '</a>';
        }).join("") + '</p>' : '') +
      '</div>';
    cont.appendChild(el);
  });

  /* Luz que sigue al ratón dentro de cada tarjeta */
  $$(".project").forEach(function (el) {
    el.addEventListener("mousemove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--cx", (e.clientX - r.left) + "px");
      el.style.setProperty("--cy", (e.clientY - r.top) + "px");
    });
  });

  /* =====================================================================
     FILTROS (botones y unidades del rack)
     ===================================================================== */
  function filtrar(area, desdeRack) {
    $$(".filtro").forEach(function (b) { b.classList.toggle("activo", b.dataset.filtro === area); });
    $$("button.unit").forEach(function (u) { u.classList.toggle("activa", u.dataset.area === area); });
    var n = 0;
    $$(".project").forEach(function (p) {
      var ok = area === "todos" || p.dataset.areas.split(" ").indexOf(area) >= 0;
      p.classList.toggle("oculto", !ok);
      if (ok) { p.classList.remove("entra"); void p.offsetWidth; p.style.animationDelay = (n++ * 90) + "ms"; p.classList.add("entra", "visible"); }
    });
    if (desdeRack) $("#proyectos").scrollIntoView({ behavior: quieto ? "auto" : "smooth" });
  }
  $$(".filtro").forEach(function (b) { b.addEventListener("click", function () { filtrar(b.dataset.filtro); }); });
  $$("button.unit").forEach(function (u) { u.addEventListener("click", function () { filtrar(u.dataset.area, true); }); });

  /* =====================================================================
     CINTA DE TECNOLOGÍAS
     ===================================================================== */
  var tec = ["Cisco", "OpenVPN", "Firewalls", "Active Directory", "Microsoft Intune", "Windows Server", "Linux", "PowerShell", "Bash"];
  PROYECTOS.forEach(function (p) { p.tecnologias.forEach(function (t) { if (tec.indexOf(t) < 0) tec.push(t); }); });
  var html = tec.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
  $("#cinta").innerHTML = html + html;

  /* =====================================================================
     TÍTULOS QUE SE DESCIFRAN + APARICIÓN AL HACER SCROLL
     ===================================================================== */
  var simbolos = "!<>-_\\/[]{}=+*^?#01";
  function descifrar(h) {
    if (quieto || h.dataset.hecho) return;
    h.dataset.hecho = 1;
    var nodos = [];
    (function rec(n) { n.childNodes.forEach(function (c) { if (c.nodeType === 3 && c.textContent.trim()) nodos.push(c); else if (c.nodeType === 1) rec(c); }); })(h);
    nodos.forEach(function (nodo) {
      var final = nodo.textContent, f = 0, total = 22;
      (function paso() {
        var salida = "";
        for (var i = 0; i < final.length; i++) {
          var listo = i < (f / total) * final.length;
          salida += listo || final[i] === " " ? final[i] : simbolos[Math.floor(Math.random() * simbolos.length)];
        }
        nodo.textContent = salida;
        if (f++ < total) setTimeout(paso, 35); else nodo.textContent = final;
      })();
    });
  }
  var obs = new IntersectionObserver(function (ents) {
    ents.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      if (e.target.tagName === "H2") descifrar(e.target);
      obs.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  $$(".revela").forEach(function (el) { obs.observe(el); });

  /* =====================================================================
     ROL QUE SE ESCRIBE SOLO
     ===================================================================== */
  var roles = ["con especialización en IA y Big Data", "orientado a ciberseguridad", "que automatiza con PowerShell y Python", "que monitoriza redes y servidores"];
  var rol = $("#rol");
  if (!quieto && rol) {
    var r = 0, c = roles[0].length, borrando = true;
    setTimeout(function tick() {
      if (borrando) { c--; if (c <= 0) { borrando = false; r = (r + 1) % roles.length; } }
      else { c++; if (c >= roles[r].length) { borrando = true; rol.textContent = roles[r]; return setTimeout(tick, 2200); } }
      rol.textContent = roles[r].slice(0, Math.max(c, 0));
      setTimeout(tick, borrando ? 26 : 50);
    }, 2400);
  }

  /* =====================================================================
     CIFRAS QUE CUENTAN
     ===================================================================== */
  if (!quieto) $$(".cifra b").forEach(function (b) {
    var fin = +b.dataset.num, pre = b.dataset.pre || "", t0 = null;
    (function paso(t) { if (t) { if (!t0) t0 = t; var k = Math.min((t - t0) / 1500, 1); b.textContent = pre + Math.round(fin * (1 - Math.pow(1 - k, 3))); if (k >= 1) return; } requestAnimationFrame(paso); })();
  });

  /* =====================================================================
     PUERTOS DEL RACK CON TRÁFICO
     ===================================================================== */
  var puertos = $$(".ports i");
  puertos.forEach(function (p) { if (Math.random() < .45) p.classList.add("act"); });
  if (!quieto) setInterval(function () { puertos[Math.floor(Math.random() * puertos.length)].classList.toggle("act"); }, 140);

  /* =====================================================================
     BARRA DE PROGRESO, FOCO DE LUZ, BOTONES MAGNÉTICOS, INCLINACIÓN 3D
     ===================================================================== */
  var barra = $("#progreso");
  window.addEventListener("scroll", function () {
    var h = document.documentElement.scrollHeight - innerHeight;
    barra.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
  }, { passive: true });

  if (!tactil && !quieto) {
    var foco = $("#foco");
    window.addEventListener("mousemove", function (e) {
      foco.style.setProperty("--mx", e.clientX + "px");
      foco.style.setProperty("--my", e.clientY + "px");
    });

    $$(".btn, .filtro").forEach(function (b) {
      b.addEventListener("mousemove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * .28) + "px," + ((e.clientY - r.top - r.height / 2) * .4) + "px)";
      });
      b.addEventListener("mouseleave", function () { b.style.transform = ""; });
    });

    // El rack gira según dónde esté el ratón en la portada
    var rack = $(".rack-frame"), hero = $(".hero");
    hero.addEventListener("mousemove", function (e) {
      var x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      rack.style.transform = "perspective(1200px) rotateY(" + (x * 16) + "deg) rotateX(" + (-y * 10) + "deg)";
    });
    hero.addEventListener("mouseleave", function () { rack.style.transform = ""; });

    $$(".panel").forEach(function (p) {
      p.classList.add("tilt");
      p.addEventListener("mousemove", function (e) {
        var r = p.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        p.style.transform = "perspective(900px) rotateY(" + (x * 8) + "deg) rotateX(" + (-y * 8) + "deg) translateZ(6px)";
      });
      p.addEventListener("mouseleave", function () { p.style.transform = ""; });
    });
  }

  /* =====================================================================
     TERMINAL
     ===================================================================== */
  var salida = $("#term-salida"), entrada = $("#term-in"), historial = [], hIdx = -1;
  function linea(html, cls) { var p = document.createElement("p"); if (cls) p.className = cls; p.innerHTML = html; salida.appendChild(p); salida.scrollTop = salida.scrollHeight; return p; }
  function lineas(arr, cada) {
    return new Promise(function (ok) {
      var i = 0;
      (function sig() { if (i >= arr.length) return ok(); linea(arr[i][0], arr[i][1]); i++; setTimeout(sig, quieto ? 0 : (cada || 45)); })();
    });
  }
  var AREAS = { redes: "Redes", sistemas: "Sistemas", contenedores: "Contenedores", datos: "Datos e IA" };
  var CMDS = {
    help: function () {
      return lineas([
        ["Comandos disponibles:", "acc"],
        ["  <b>whoami</b>        quién soy"], ["  <b>skills</b>        tecnologías por área"],
        ["  <b>proyectos</b>     lista de proyectos  ·  <b>abrir 1</b> abre el primero"],
        ["  <b>experiencia</b>   dónde he trabajado"], ["  <b>formacion</b>     estudios y cursos"],
        ["  <b>ping</b> [host]   prueba de conectividad"], ["  <b>contacto</b>      cómo escribirme"],
        ["  <b>cv</b>            descargar CV"], ["  <b>clear</b>         limpiar la pantalla"],
        ["Usa ↑ ↓ para el historial y Tab para autocompletar.", "mor"]
      ]);
    },
    whoami: function () {
      return lineas([
        ["Dennis Bancila", "acc"],
        ["Técnico de sistemas y redes, con especialización en IA y Big Data."],
        ["Más de 2 años en Alphanet Security Systems, Ricoh (Inditex), HM Hospitales y NTT DATA."],
        ["Ahora: soporte N2/N3 y migración de VPN de municipios.", "ok"],
        ["Busco: sistemas y redes, ciberseguridad junior y datos. Barcelona.", "mor"]
      ], 90);
    },
    skills: function () {
      return lineas([
        ["[redes]         Cisco, Milesight, OpenVPN, firewalls, VLAN, switching L2/L3", "acc"],
        ["[sistemas]      Active Directory, GPOs, Intune, Orkesta, Windows Server, Linux, macOS", "acc"],
        ["[seguridad]     BitLocker, FileVault, IAM, bastionado de equipos", "acc"],
        ["[contenedores]  Docker, Docker Swarm, Kubernetes, Proxmox VE", "acc"],
        ["[automatizar]   PowerShell, Bash, Python, Ansible", "acc"],
        ["[monitorizar]   Zabbix, TWS, IBM Mainframe", "acc"],
        ["[datos e IA]    Python, SQL (MySQL/MariaDB), Ollama", "acc"]
      ], 80);
    },
    proyectos: function () {
      var a = PROYECTOS.map(function (p, i) { return ["  " + (i + 1) + "  " + esc(p.titulo) + "  <span class='mor'>(" + esc(p.anyo) + ")</span>"]; });
      a.unshift(["Proyectos:", "acc"]); a.push(["Escribe <b>abrir 2</b> para ver el segundo.", "ok"]);
      return lineas(a, 90);
    },
    abrir: function (arg) {
      var n = parseInt(arg, 10), el = $('.project[data-indice="' + n + '"]');
      if (!el) return lineas([["No existe el proyecto " + esc(arg || "") + ". Escribe <b>proyectos</b> para ver la lista.", "err"]]);
      filtrar("todos"); el.open = true;
      setTimeout(function () { el.scrollIntoView({ behavior: quieto ? "auto" : "smooth", block: "center" }); }, 300);
      return lineas([["Abriendo «" + esc(PROYECTOS[n - 1].titulo) + "»…", "ok"]]);
    },
    experiencia: function () {
      return lineas([
        ["2026–hoy   Alphanet Security Systems   Técnico de Sistemas y Redes N2/N3", "acc"],
        ["2025–2026  Ricoh (proyecto Inditex)    Sistemas y Soporte IT, workplace"],
        ["2025       HM Hospitales              Técnico informático"],
        ["2024–2025  NTT DATA                   Operador Mainframe y Batch"],
        ["2024       eDynamix (Erasmus+)        Técnico de sistemas en prácticas"]
      ], 90);
    },
    formacion: function () {
      return lineas([
        ["Curso de Especialización en IA y Big Data   Institut Sa Palomera, 2025–2026", "acc"],
        ["Técnico Superior en ASIR                    Institut Sa Palomera, 2022–2024"],
        ["Técnico en SMX                              Centre d'Estudis Freta, 2016–2018"],
        ["+ 7 cursos: CCNA, Python, MySQL, Active Directory, Windows Server, PowerShell, Docker", "mor"]
      ], 90);
    },
    ping: function (arg) {
      var host = esc(arg || "dennis.dev");
      if (window.lanzarPing) window.lanzarPing();
      var a = [["PING " + host + ": 56 bytes de datos", "acc"]];
      for (var i = 0; i < 4; i++) a.push(["64 bytes desde " + host + ": icmp_seq=" + (i + 1) + " ttl=64 tiempo=" + (8 + Math.random() * 14).toFixed(1) + " ms"]);
      a.push(["4 paquetes enviados, 4 recibidos, 0% perdidos. Conexión estable ✔", "ok"]);
      return lineas(a, 380);
    },
    contacto: function () {
      return lineas([
        ["email     <a href='mailto:1997dbancila@gmail.com'>1997dbancila@gmail.com</a>", "acc"],
        ["linkedin  <a href='https://www.linkedin.com/in/dennis-bancila-5a404a180' target='_blank' rel='noopener'>linkedin.com/in/dennis-bancila-5a404a180</a>", "acc"],
        ["teléfono  <a href='tel:+34722677333'>+34 722 677 333</a>", "acc"]
      ], 90);
    },
    cv: function () {
      return lineas([
        ["Elige versión:", "acc"],
        ["  <a href='cv/CV-Dennis-Bancila-Sistemas.pdf' download>sistemas.pdf</a>   <a href='cv/CV-Dennis-Bancila-Ciberseguridad.pdf' download>ciberseguridad.pdf</a>   <a href='cv/CV-Dennis-Bancila-Datos-e-IA.pdf' download>datos-e-ia.pdf</a>"]
      ]);
    },
    ls: function () { return lineas([["proyectos/  experiencia/  formacion/  contacto.txt  cv/", "acc"]]); },
    sudo: function (arg) {
      if ((arg || "").indexOf("contratar") === 0) {
        return lineas([
          ["[sudo] contraseña para reclutador: ********", "mor"],
          ["Comprobando permisos…"], ["Acceso concedido ✔", "ok"],
          ["Siguiente paso: <a href='mailto:1997dbancila@gmail.com?subject=Oferta%20de%20empleo'>escríbeme un email</a> y hablamos.", "acc"]
        ], 420);
      }
      return lineas([["Buen intento. Prueba <b>sudo contratar</b>.", "err"]]);
    },
    clear: function () { salida.innerHTML = ""; return Promise.resolve(); },
    date: function () { return lineas([[new Date().toLocaleString("es-ES")]]); }
  };
  CMDS.formación = CMDS.formacion; CMDS.skill = CMDS.skills; CMDS.cls = CMDS.clear; CMDS.ayuda = CMDS.help;

  function ejecutar(texto) {
    var t = texto.trim(); if (!t) return Promise.resolve();
    historial.unshift(t); hIdx = -1;
    linea('<span class="prompt">dennis@portfolio:~$</span> ' + esc(t), "cmd");
    var partes = t.split(/\s+/), cmd = partes[0].toLowerCase(), arg = partes.slice(1).join(" ");
    if (cmd === "echo") return lineas([[esc(arg)]]);
    var f = CMDS[cmd];
    if (!f) return lineas([["comando no encontrado: " + esc(cmd) + ". Escribe <b>help</b> para ver la lista.", "err"]]);
    return f(arg);
  }
  $("#term-form").addEventListener("submit", function (e) { e.preventDefault(); var v = entrada.value; entrada.value = ""; ejecutar(v); });
  entrada.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp" && historial.length) { hIdx = Math.min(hIdx + 1, historial.length - 1); entrada.value = historial[hIdx]; e.preventDefault(); }
    else if (e.key === "ArrowDown") { hIdx = Math.max(hIdx - 1, -1); entrada.value = hIdx < 0 ? "" : historial[hIdx]; e.preventDefault(); }
    else if (e.key === "Tab") {
      var v = entrada.value.toLowerCase(), m = Object.keys(CMDS).filter(function (k) { return k.indexOf(v) === 0 && /^[a-z]+$/.test(k); });
      if (v && m.length === 1) { entrada.value = m[0] + " "; e.preventDefault(); }
    }
  });
  $("#term").addEventListener("click", function (e) { if (e.target.tagName !== "A") entrada.focus({ preventScroll: true }); });

  // Escribe un comando letra a letra y lo ejecuta (atajos y demo inicial)
  function teclear(cmd) {
    return new Promise(function (ok) {
      if (quieto) { ejecutar(cmd).then(ok); return; }
      var i = 0; entrada.value = "";
      (function sig() { if (i < cmd.length) { entrada.value += cmd[i++]; setTimeout(sig, 55); } else setTimeout(function () { entrada.value = ""; ejecutar(cmd).then(ok); }, 180); })();
    });
  }
  $$("#atajos button").forEach(function (b) { b.addEventListener("click", function () { teclear(b.dataset.cmd); }); });

  // Arranque de la terminal cuando aparece en pantalla
  var arrancada = false;
  new IntersectionObserver(function (ents, o) {
    if (!ents[0].isIntersecting || arrancada) return; arrancada = true; o.disconnect();
    lineas([
      ["Iniciando portfolio v2.0…", "mor"],
      ["[ OK ] Red de nodos conectada", "ok"], ["[ OK ] Rack en línea: redes, sistemas, contenedores, datos", "ok"],
      ["[ OK ] Proyectos cargados: " + PROYECTOS.length, "ok"],
      ["Escribe <b>help</b> o toca un atajo de abajo.", "acc"]
    ], 260).then(function () { return teclear("whoami"); });
  }, { threshold: .4 }).observe($("#term"));

  /* =====================================================================
     RED DE NODOS DE FONDO (con ping al hacer clic)
     ===================================================================== */
  var cv = $("#red");
  if (!cv) return;
  var ctx = cv.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W, H, nodos = [], ondas = [], raton = { x: -999, y: -999 };
  var colores = ["#38c6ff", "#3d7bff", "#8b5cf6", "#d946ef"];
  function medir() {
    W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(120, (W * H) / 12500)); nodos = [];
    for (var i = 0; i < n; i++) nodos.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4, r: Math.random() * 1.8 + 1, c: colores[i % 4], f: 0 });
  }
  function ping(x, y) { ondas.push({ x: x, y: y, r: 0 }); if (ondas.length > 6) ondas.shift(); }
  window.lanzarPing = function () { ping(W * (.25 + Math.random() * .5), H * (.3 + Math.random() * .4)); };
  function dibujar() {
    ctx.clearRect(0, 0, W, H);
    ondas.forEach(function (o) {
      o.r += 7;
      var al = Math.max(0, 1 - o.r / Math.max(W, H));
      ctx.strokeStyle = "rgba(56,198,255," + (al * .8) + ")"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "rgba(217,70,239," + (al * .5) + ")"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(o.x, o.y, o.r * .82, 0, Math.PI * 2); ctx.stroke();
      nodos.forEach(function (n) { var d = Math.hypot(n.x - o.x, n.y - o.y); if (Math.abs(d - o.r) < 9) n.f = 1; });
    });
    ondas = ondas.filter(function (o) { return o.r < Math.max(W, H) * 1.1; });
    for (var i = 0; i < nodos.length; i++) {
      var a = nodos[i];
      if (!quieto) {
        var mx = a.x - raton.x, my = a.y - raton.y, md = Math.hypot(mx, my);
        if (md < 120 && md > 0) { a.x += mx / md * .9; a.y += my / md * .9; } // se apartan un poco del cursor
        a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > W) a.vx *= -1; if (a.y < 0 || a.y > H) a.vy *= -1;
      }
      for (var j = i + 1; j < nodos.length; j++) {
        var b = nodos[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
        if (d < 17000) {
          var brillo = Math.max(a.f, b.f);
          ctx.strokeStyle = brillo > .05 ? "rgba(56,198,255," + (.25 + brillo * .6) + ")" : "rgba(110,130,255," + (0.22 * (1 - d / 17000)) + ")";
          ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      var rx = a.x - raton.x, ry = a.y - raton.y, rd = rx * rx + ry * ry;
      if (rd < 42000) { ctx.strokeStyle = "rgba(217,70,239," + (0.55 * (1 - rd / 42000)) + ")"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(raton.x, raton.y); ctx.stroke(); }
      ctx.fillStyle = a.f > .05 ? "#ffffff" : a.c; ctx.shadowColor = a.c; ctx.shadowBlur = 10 + a.f * 20;
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r + a.f * 2.5, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
      a.f *= .94;
    }
    if (!quieto) requestAnimationFrame(dibujar);
  }
  window.addEventListener("resize", medir);
  var hero = cv.parentElement;
  hero.addEventListener("mousemove", function (e) { var r = cv.getBoundingClientRect(); raton.x = e.clientX - r.left; raton.y = e.clientY - r.top; });
  hero.addEventListener("mouseleave", function () { raton.x = raton.y = -999; });
  hero.addEventListener("click", function (e) {
    if (e.target.closest("a, button")) return;
    var r = cv.getBoundingClientRect(); ping(e.clientX - r.left, e.clientY - r.top);
  });
  medir(); dibujar();
  if (!quieto) setTimeout(function () { ping(W * .7, H * .45); }, 900); // un primer ping para que se vea
})();
