/* ==========================================================================
   Electrónica ML | Lógica de Interfaz y Seguridad (app.js)
   Compatible con CMS-ML (style.css)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  
// 1. Control de Tema (Oscuro / Claro) con toggle en dos botones sin función
const body = document.body;
const btnTema1 = document.getElementById("btn-tema");
const btnTema2 = document.getElementById("btn-mobile-tema");
const temaGuardado = localStorage.getItem("ml-tema");

if (temaGuardado === "light") {
  body.classList.remove("ml-dark-mode");
  body.classList.add("ml-light-mode");
  if (btnTema1) btnTema1.textContent = "🌙 Modo Oscuro";
  if (btnTema2) btnTema2.textContent = "🌙 Modo Oscuro";
} else {
  body.classList.remove("ml-light-mode");
  body.classList.add("ml-dark-mode");
  if (btnTema1) btnTema1.textContent = "☀️ Modo Claro";
  if (btnTema2) btnTema2.textContent = "☀️ Modo Claro";
}

if (btnTema1) {
  btnTema1.addEventListener("click", () => {
    const esClaro = body.classList.contains("ml-light-mode");
    const nuevoModo = esClaro ? "dark" : "light";
    localStorage.setItem("ml-tema", nuevoModo);

    if (nuevoModo === "light") {
      body.classList.remove("ml-dark-mode");
      body.classList.add("ml-light-mode");
      btnTema1.textContent = "🌙 Modo Oscuro";
      if (btnTema2) btnTema2.textContent = "🌙 Modo Oscuro";
    } else {
      body.classList.remove("ml-light-mode");
      body.classList.add("ml-dark-mode");
      btnTema1.textContent = "☀️ Modo Claro";
      if (btnTema2) btnTema2.textContent = "☀️ Modo Claro";
    }
  });
}

if (btnTema2) {
  btnTema2.addEventListener("click", () => {
    const esClaro = body.classList.contains("ml-light-mode");
    const nuevoModo = esClaro ? "dark" : "light";
    localStorage.setItem("ml-tema", nuevoModo);

    if (nuevoModo === "light") {
      body.classList.remove("ml-dark-mode");
      body.classList.add("ml-light-mode");
      btnTema2.textContent = "🌙 Modo Oscuro";
      if (btnTema1) btnTema1.textContent = "🌙 Modo Oscuro";
    } else {
      body.classList.remove("ml-light-mode");
      body.classList.add("ml-dark-mode");
      btnTema2.textContent = "☀️ Modo Claro";
      if (btnTema1) btnTema1.textContent = "☀️ Modo Claro";
    }
  });
}

  // 2. Filtrado Avanzado de la Tabla de Descargas RustDesk
  const pillsSO = document.querySelectorAll(".ml-filter-pill");
  const selectArch = document.getElementById("filtro-arch");
  const tabla = document.getElementById("tabla-rustdesk");
  const estadoFiltro = document.getElementById("estado-filtro");

  let osSeleccionado = "all";
  let archSeleccionada = "all";

  const actualizarTabla = () => {
    if (!tabla) return;
    const filas = tabla.querySelectorAll("tbody tr");
    const encabezados = tabla.querySelectorAll("thead th[data-col]");
    const esMovil = window.innerWidth <= 768;
    let filasVisibles = 0;

    encabezados.forEach((th) => {
      const col = th.getAttribute("data-col");
      if (osSeleccionado === "all" || col === osSeleccionado) {
        th.classList.remove("ml-hide");
      } else {
        th.classList.add("ml-hide");
      }
    });

    filas.forEach((fila) => {
      const archFila = fila.getAttribute("data-arch");
      const coincideArch = archSeleccionada === "all" || archFila === archSeleccionada;
      const celdasSO = fila.querySelectorAll("td[data-col]");
      let tieneDescargaEnSO = false;

      celdasSO.forEach((td) => {
        const col = td.getAttribute("data-col");
        const coincideCol = osSeleccionado === "all" || col === osSeleccionado;

        if (coincideCol) {
          td.classList.remove("ml-hide");
          if (esMovil && td.classList.contains("ml-td-empty") && osSeleccionado === "all") {
            td.classList.add("ml-td-hidden-mobile");
          } else {
            td.classList.remove("ml-td-hidden-mobile");
          }
          if (!td.classList.contains("ml-td-empty")) {
            tieneDescargaEnSO = true;
          }
        } else {
          td.classList.add("ml-hide");
        }
      });

      if (coincideArch && (osSeleccionado === "all" || tieneDescargaEnSO)) {
        fila.classList.remove("ml-hide");
        filasVisibles++;
      } else {
        fila.classList.add("ml-hide");
      }
    });

    if (estadoFiltro) {
      const textoSO = osSeleccionado === "all" ? "todas las plataformas" : osSeleccionado.toUpperCase();
      const textoArch = archSeleccionada === "all" ? "todas las arquitecturas" : archSeleccionada;
      estadoFiltro.textContent = `Mostrando ${filasVisibles} arquitectura(s) para ${textoSO} (${textoArch}) — RustDesk v1.5.3.`;
    }
  };

  pillsSO.forEach((btn) => {
    btn.addEventListener("click", () => {
      pillsSO.forEach((b) => b.classList.remove("ml-active"));
      btn.classList.add("ml-active");
      osSeleccionado = btn.getAttribute("data-os") || "all";
      actualizarTabla();
    });
  });

  if (selectArch) {
    selectArch.addEventListener("change", (e) => {
      archSeleccionada = e.target.value;
      actualizarTabla();
    });
  }

  window.addEventListener("resize", actualizarTabla);
  actualizarTabla();

  // 3. Modal de Guía Segura RustDesk
  const modalGuia = document.getElementById("modal-guia");
  const btnAbrirGuia = document.getElementById("btn-abrir-guia");
  const btnCerrarModal = document.getElementById("btn-cerrar-modal");
  const btnEntendidoModal = document.getElementById("btn-entendido-modal");

  const cerrarModal = () => {
    if (modalGuia) modalGuia.style.display = "none";
  };

  if (btnAbrirGuia && modalGuia) {
    btnAbrirGuia.addEventListener("click", () => { modalGuia.style.display = "block"; });
  }
  if (btnCerrarModal) btnCerrarModal.addEventListener("click", cerrarModal);
  if (btnEntendidoModal) btnEntendidoModal.addEventListener("click", cerrarModal);
  window.addEventListener("click", (e) => { if (e.target === modalGuia) cerrarModal(); });

  // 4. Capa de Seguridad y Generación de Diagnóstico para WhatsApp
  const formDiagnostico = document.getElementById("form-diagnostico");
  const cajaResumen = document.getElementById("caja-resumen");
  const textoResumen = document.getElementById("texto-resumen");
  const btnCopiarResumen = document.getElementById("btn-copiar-resumen");
  const btnEnviarWhatsapp = document.getElementById("btn-enviar-whatsapp");
  const alertaSeguridad = document.getElementById("alerta-seguridad-diagnostico");

  const configSeguridadDefault = {
    canal: { proveedor: "Electrónica ML", telefono_e164: "584127452548", base_url_wa: "https://wa.me/" },
    limites: { rustdesk_id_min: 5, rustdesk_id_max: 20, descripcion_min: 10, descripcion_max: 900, max_lineas_descripcion: 15 },
    listas_permitidas: {
      equipo_so: ["Windows 10 / 11", "Linux (Debian / Ubuntu / Mint / BSD)", "Móvil o Tablet Android", "Servidor / Red / IpFire", "macOS / iOS"],
      modalidad_atencion: ["Soporte Remoto Nivel 1 ($8–$10/h)", "Soporte Remoto Nivel 2 ($12–$15/h)", "Asistencia guiada paso a paso", "Servidores / Redes / IpFire", "Plan Mensual PYME / Continuidad / Gestión"]
    },
    reglas_seguridad: {
      rustdesk_id_regex: "^[0-9 ]{5,20}$",
      patrones_bloqueados: ["<script", "</script", "javascript:", "data:text/html", "vbscript:", "onload=", "onerror="],
      max_enlaces_en_descripcion: 2
    }
  };

  let configSeguridad = configSeguridadDefault;

  // Intentar cargar el JSON de seguridad (requiere servidor local ej. Live Server)
  fetch("seguridad-soporte.json", { cache: "no-store" })
    .then((resp) => (resp.ok ? resp.json() : Promise.reject(new Error("HTTP " + resp.status))))
    .then((data) => {
      if (data && data.canal && data.limites && data.reglas_seguridad) {
        configSeguridad = data;
      }
    })
    .catch(() => {
      console.warn("Usando configuración de seguridad por defecto (no se pudo cargar el JSON).");
    });

  const mostrarAlerta = (mensaje) => {
    if (!alertaSeguridad) return;
    alertaSeguridad.textContent = "⚠️ " + mensaje;
    alertaSeguridad.classList.remove("ml-hide");
  };

  const ocultarAlerta = () => {
    if (!alertaSeguridad) return;
    alertaSeguridad.textContent = "";
    alertaSeguridad.classList.add("ml-hide");
  };

  const sanitizarTexto = (valor, maxLen) => {
    return String(valor || "")
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
      .replace(/[<>]/g, "")
      .trim()
      .slice(0, maxLen);
  };

  const validarYConstruirPayload = () => {
    const reglas = configSeguridad.reglas_seguridad;
    const limites = configSeguridad.limites;
    const permitidas = configSeguridad.listas_permitidas;

    const soRaw = document.getElementById("equipo-so").value;
    const modRaw = document.getElementById("modalidad-atencion").value;
    const idRaw = document.getElementById("rustdesk-id").value;
    const descRaw = document.getElementById("descripcion-falla").value;

    const so = permitidas.equipo_so.includes(soRaw) ? soRaw : permitidas.equipo_so[0];
    const modalidad = permitidas.modalidad_atencion.includes(modRaw) ? modRaw : permitidas.modalidad_atencion[0];

    const idLimpio = sanitizarTexto(idRaw, limites.rustdesk_id_max).replace(/\s+/g, " ");
    let idRustDesk = "Pendiente por instalar";

    if (idLimpio.length > 0) {
      const regexId = new RegExp(reglas.rustdesk_id_regex);
      if (!regexId.test(idLimpio)) {
        return { error: "El ID de RustDesk solo debe contener números y espacios (entre 5 y 20 caracteres)." };
      }
      idRustDesk = idLimpio;
    }

    const descripcion = sanitizarTexto(descRaw, limites.descripcion_max);
    if (descripcion.length < limites.descripcion_min) {
      return { error: `Describe un poco más la falla o requerimiento (mínimo ${limites.descripcion_min} caracteres).` };
    }

    const lineas = descripcion.split(/\r?\n/);
    if (lineas.length > limites.max_lineas_descripcion) {
      return { error: `La descripción excede el máximo de ${limites.max_lineas_descripcion} líneas permitidas.` };
    }

    const textoMinusculas = descripcion.toLowerCase();
    const tienePatronProhibido = reglas.patrones_bloqueados.some((patron) =>
      textoMinusculas.includes(patron.toLowerCase())
    );
    if (tienePatronProhibido) {
      return { error: "Se detectaron caracteres o patrones no permitidos por seguridad en la descripción." };
    }

    const coincidenciasEnlaces = descripcion.match(/https?:\/\/|www\./gi) || [];
    if (coincidenciasEnlaces.length > reglas.max_enlaces_en_descripcion) {
      return { error: `Por seguridad, se permiten como máximo ${reglas.max_enlaces_en_descripcion} enlaces en la descripción.` };
    }

    const resumen = [
      "=== SOLICITUD DE SOPORTE TÉCNICO - ELECTRÓNICA ML ===",
      `• Sistema / Equipo: ${so}`,
      `• Modalidad / Plan: ${modalidad}`,
      `• ID RustDesk: ${idRustDesk}`,
      `• Descripción: ${descripcion}`
    ].join("\n");

    const telefonoLimpio = String(configSeguridad.canal.telefono_e164 || "584127452548").replace(/\D/g, "");
    const baseUrl = configSeguridad.canal.base_url_wa || "https://wa.me/";
    const urlWhatsapp = `${baseUrl}${telefonoLimpio}?text=${encodeURIComponent(resumen)}`;

    return { resumen, urlWhatsapp };
  };

  if (formDiagnostico) {
    formDiagnostico.addEventListener("submit", (e) => {
      e.preventDefault();
      ocultarAlerta();

      const resultado = validarYConstruirPayload();
      if (resultado.error) {
        mostrarAlerta(resultado.error);
        if (cajaResumen) cajaResumen.classList.add("ml-hide");
        if (btnEnviarWhatsapp) btnEnviarWhatsapp.classList.add("ml-hide");
        if (btnCopiarResumen) btnCopiarResumen.classList.add("ml-hide");
        return;
      }

      if (textoResumen && cajaResumen) {
        textoResumen.textContent = resultado.resumen;
        cajaResumen.classList.remove("ml-hide");
      }

      if (btnEnviarWhatsapp) {
        btnEnviarWhatsapp.setAttribute("href", resultado.urlWhatsapp);
        btnEnviarWhatsapp.classList.remove("ml-hide");
      }

      if (btnCopiarResumen) {
        btnCopiarResumen.classList.remove("ml-hide");
      }
    });
  }

  if (btnEnviarWhatsapp) {
    btnEnviarWhatsapp.addEventListener("click", (e) => {
      ocultarAlerta();
      const resultado = validarYConstruirPayload();
      if (resultado.error) {
        e.preventDefault();
        mostrarAlerta(resultado.error);
        return;
      }
      btnEnviarWhatsapp.setAttribute("href", resultado.urlWhatsapp);
    });
  }

  if (btnCopiarResumen && textoResumen) {
    btnCopiarResumen.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(textoResumen.textContent);
        const textoOriginal = btnCopiarResumen.textContent;
        btnCopiarResumen.textContent = "✔️ ¡Resumen Copiado!";
        setTimeout(() => {
          btnCopiarResumen.textContent = textoOriginal;
        }, 2200);
      } catch {
        alert("No se pudo copiar automáticamente. Selecciona el texto del cuadro y cópialo con Ctrl+C.");
      }
    });
  }

});