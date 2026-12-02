/* Bloqueo por pago pendiente (José Manuel, 2-dic-2026).
 * Mientras BLOQUEADA sea true, nadie entra a la app: el inicio muestra el aviso y cada módulo regresa al inicio.
 * Para volver a abrir la app, cambia BLOQUEADA a false. */
(function () {
  "use strict";
  var BLOQUEADA = true;
  if (!BLOQUEADA) return;
  var raiz = /\/modulos\//.test(location.pathname) ? location.pathname.replace(/\/modulos\/.*$/, "/") : null;
  if (raiz) { location.replace(raiz); return; }
  var css = document.createElement("style");
  css.textContent = "body>*:not(#esgila-bloqueo){display:none!important}" +
    "#esgila-bloqueo{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;" +
    "background:#07111f;color:#f3f7fc;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;text-align:center}" +
    "#esgila-bloqueo .caja{max-width:460px;border:1px solid #2c4866;border-radius:18px;padding:28px 22px;background:#0d1e31}" +
    "#esgila-bloqueo img{width:96px;height:auto;margin-bottom:12px}" +
    "#esgila-bloqueo h1{font-size:22px;margin:0 0 10px}#esgila-bloqueo p{font-size:16px;line-height:1.5;margin:0;color:#cfe2fa}";
  document.head.appendChild(css);
  function poner() {
    if (document.getElementById("esgila-bloqueo")) return;
    var d = document.createElement("div");
    d.id = "esgila-bloqueo";
    d.setAttribute("role", "alert");
    d.innerHTML = '<div class="caja"><img src="cliente/logo.png" alt="ESGILA" onerror="this.remove()">' +
      "<h1>Acceso suspendido</h1>" +
      "<p>No se puede entrar a la aplicación hasta que se actualice el pago.<br>Para cualquier duda, comunícate con el administrador.</p></div>";
    document.body.appendChild(d);
  }
  if (document.body) poner(); else document.addEventListener("DOMContentLoaded", poner);
})();
