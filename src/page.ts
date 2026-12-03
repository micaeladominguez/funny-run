// Página pública del Funny Run. Va dentro de un template literal:
// prohibido usar backticks o la secuencia dólar-llave acá adentro.
export const PAGE = String.raw`<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Funny Run · NEW WAVE</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;600;700&display=swap">
<style>
/* Layout: un paso por pantalla, ancho de celular, barra de progreso arriba y botones fijos abajo */
:root{
  --rosa:#CC1685; --rosa-oscuro:#A61069; --celeste:#78BDE5; --celeste-texto:#1F6FA5;
  --bg:#FAF6F8; --sup:#FFFFFF; --sup2:#F4EDF1;
  --ink:#1A0F18; --muted:#6D5E67; --line:#E7DCE3;
  --ok:#0C7A57; --ok-bg:#E2F3EC; --alerta:#B0184B; --alerta-bg:#FCE9F0;
  --display:"Archivo Black",system-ui,sans-serif;
  --body:"Inter",system-ui,-apple-system,sans-serif;
  --r:14px;
}
@media (prefers-color-scheme:dark){:root{
  --rosa:#FF4FAE; --rosa-oscuro:#FF7AC2; --celeste:#8FCBEE; --celeste-texto:#8FCBEE;
  --bg:#130A10; --sup:#1D1219; --sup2:#261823;
  --ink:#F7EFF4; --muted:#AB9BA4; --line:#36242E;
  --ok:#49C79B; --ok-bg:#10281F; --alerta:#FF6E9C; --alerta-bg:#2C101C;
  color-scheme:dark;
}}
*{box-sizing:border-box}
html,body{margin:0}
body{background:var(--bg);color:var(--ink);font:400 16px/1.55 var(--body);-webkit-text-size-adjust:100%}
h1,h2,h3{font-family:var(--display);font-weight:400;text-wrap:balance;margin:0;letter-spacing:-.01em;line-height:1.1}
h1{font-size:clamp(26px,7.2vw,36px)}
h2{font-size:clamp(21px,5.6vw,26px)}
h3{font-size:16px}
p{margin:0}
img{max-width:100%;display:block}
.muted{color:var(--muted)}
.tiny{font-size:13px;line-height:1.5}
.num{font-variant-numeric:tabular-nums}

/* progreso */
.prog{position:fixed;top:0;left:0;right:0;height:4px;background:var(--line);z-index:30}
.prog>i{display:block;height:100%;width:0;background:var(--rosa);transition:width .35s ease}

/* estructura */
.wrap{max-width:520px;margin:0 auto;
  padding-left:max(18px,env(safe-area-inset-left,0px));
  padding-right:max(18px,env(safe-area-inset-right,0px));
  padding-block:0 128px}
.paso{padding-top:26px;display:flex;flex-direction:column;gap:16px}
.paso[hidden]{display:none}

/* portada */
.hero{margin:0 calc(-1 * max(18px,env(safe-area-inset-left,0px))) 4px;background:var(--rosa);
  padding:max(14px,env(safe-area-inset-top,0px)) 14px 14px}
.hero img{margin:0 auto;border-radius:10px;max-height:360px;width:auto}
.hero.sinimg{display:none}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.datos-ev{display:flex;flex-direction:column;gap:12px;background:var(--sup);
  border:1px solid var(--line);border-radius:var(--r);padding:15px 16px}
.dato{display:flex;gap:13px;align-items:center}
.dato .ico{flex:0 0 auto;width:38px;height:38px;border-radius:50%;display:grid;place-items:center}
.dato .ico svg{width:19px;height:19px;display:block}
.ico-fecha{background:color-mix(in srgb,var(--celeste) 32%,var(--sup));color:var(--celeste-texto)}
.ico-lugar{background:color-mix(in srgb,var(--rosa) 14%,var(--sup));color:var(--rosa)}
.dato .txt{min-width:0}
.dato b{display:block;font-weight:600;line-height:1.3}
.dato .sub{display:block;color:var(--muted);font-size:13.5px;line-height:1.35}
.chip{background:var(--sup);border:1px solid var(--line);border-radius:999px;padding:7px 13px;font-size:14px;font-weight:500}
.chip b{font-weight:700}
.postrun{border:1.5px solid var(--celeste);border-radius:var(--r);padding:16px;
  background:color-mix(in srgb,var(--celeste) 14%,var(--sup));display:flex;flex-direction:column;gap:11px}
.postrun .et{color:var(--celeste-texto);margin:0}
.postrun .lista{display:flex;flex-wrap:wrap;gap:8px}
.postrun .lista span{background:var(--sup);border:1px solid var(--celeste);color:var(--celeste-texto);
  border-radius:999px;padding:7px 12px;font-size:13.5px;font-weight:600;line-height:1.2}
.postrun p{font-size:14.5px}
.bloque{border-top:1px solid var(--line);padding-top:14px}
.et{display:block;font:700 11px/1 var(--body);letter-spacing:.16em;text-transform:uppercase;color:var(--rosa);margin-bottom:8px}
.quienes{background:var(--sup);border:1px solid var(--line);border-radius:var(--r);
  padding:16px;display:flex;flex-direction:column;gap:15px}
.quienes .fila{display:flex;flex-direction:column;gap:9px}
.quienes .et{margin:0}
.org{font-weight:700;font-size:17px}
.sponsors{display:flex;flex-direction:column;gap:8px}
.spon{display:flex;align-items:center;gap:12px;padding:10px 12px;border:1px solid var(--line);
  border-radius:12px;background:var(--sup);text-decoration:none;color:var(--ink)}
a.spon:hover{border-color:var(--rosa);background:color-mix(in srgb,var(--rosa) 6%,var(--sup))}
a.spon:focus-visible{outline:3px solid color-mix(in srgb,var(--rosa) 35%,transparent);outline-offset:2px}
.spon .ig{flex:0 0 auto;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;
  background:color-mix(in srgb,var(--rosa) 13%,var(--sup));color:var(--rosa)}
.spon .ig svg{width:17px;height:17px;display:block}
.spon .txt{flex:1 1 auto;min-width:0}
.spon b{display:block;font-weight:600;line-height:1.25}
.spon .ar{display:block;font-size:13px;font-weight:600;color:var(--rosa)}
.spon .chev{flex:0 0 auto;width:16px;height:16px;color:var(--muted)}
.banda{margin:24px calc(-1 * max(18px,env(safe-area-inset-left,0px))) 0;
  background:var(--rosa);padding:22px 16px;text-align:center}
.banda p{font-family:var(--display);color:#fff;text-transform:uppercase;
  font-size:clamp(17px,5vw,23px);letter-spacing:.05em;line-height:1.2}
.spon.solo{color:var(--muted)}
.tag{font-family:var(--display);color:var(--rosa);font-size:18px;text-transform:uppercase;letter-spacing:.02em}

/* campos */
label.campo{display:block}
label.campo>span{display:block;font-weight:600;font-size:14px;margin-bottom:6px}
input[type=text],input[type=tel],input[type=email],input[type=password],textarea,select{
  width:100%;font:400 16px/1.4 var(--body);color:var(--ink);background:var(--sup);
  border:1.5px solid var(--line);border-radius:12px;padding:13px 14px}
textarea{min-height:76px;resize:vertical}
input:focus,textarea:focus,select:focus{outline:3px solid color-mix(in srgb,var(--rosa) 30%,transparent);
  outline-offset:0;border-color:var(--rosa)}
.dos{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media (max-width:380px){.dos{grid-template-columns:1fr}}

/* opciones tipo tarjeta */
.opt{display:flex;gap:12px;align-items:flex-start;background:var(--sup);border:1.5px solid var(--line);
  border-radius:var(--r);padding:16px;cursor:pointer}
.opt:has(input:checked){border-color:var(--rosa);background:color-mix(in srgb,var(--rosa) 7%,var(--sup))}
.opt input{margin:2px 0 0;width:20px;height:20px;accent-color:var(--rosa);flex:0 0 auto}
.opt b{display:block;font-weight:700}
.opt .sub{color:var(--muted);font-size:14px;margin-top:2px}

/* extras */
.extra{background:var(--sup);border:1.5px solid var(--line);border-radius:var(--r);overflow:hidden}
.extra:has(.sw input:checked){border-color:var(--rosa)}
.extra img{width:100%;aspect-ratio:1/1;object-fit:cover;background:var(--sup2)}
.extra .cuerpo{padding:16px;display:flex;flex-direction:column;gap:10px}
.extra h3{font-family:var(--display);font-size:17px}
.precio{font-family:var(--display);color:var(--rosa);font-size:20px}
.sw{display:flex;gap:12px;align-items:center;cursor:pointer;background:var(--sup2);
  border-radius:12px;padding:13px 14px;font-weight:600}
.sw input{width:22px;height:22px;accent-color:var(--rosa);margin:0;flex:0 0 auto}
.talles{display:flex;gap:8px;flex-wrap:wrap}
.talle{position:relative}
.talle input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.talle span{display:block;min-width:52px;text-align:center;padding:12px 10px;border:1.5px solid var(--line);
  border-radius:12px;font-weight:700;background:var(--sup)}
.talle input:checked+span{background:var(--rosa);border-color:var(--rosa);color:#fff}
.talle input:focus-visible+span{outline:3px solid color-mix(in srgb,var(--rosa) 35%,transparent)}
.agotado{background:var(--alerta-bg);color:var(--alerta);font-weight:600;font-size:13px;
  padding:8px 12px;border-radius:999px;align-self:flex-start}
.total{display:flex;justify-content:space-between;align-items:center;gap:12px;
  background:var(--ink);color:var(--bg);border-radius:var(--r);padding:16px 18px}
.total span{font-weight:600}
.total b{font-family:var(--display);font-size:26px}

/* pago */
.alias{display:flex;gap:10px;align-items:center;flex-wrap:wrap;
  background:var(--sup);border:1.5px dashed var(--rosa);border-radius:var(--r);padding:16px}
.alias code{font:700 20px/1 var(--body);color:var(--rosa);letter-spacing:.01em}
.archivo{border:1.5px dashed var(--line);border-radius:var(--r);padding:18px;background:var(--sup);text-align:center}
.archivo input{display:none}
.archivo .btn{display:inline-block;background:var(--rosa);color:#fff;font-weight:600;
  padding:12px 18px;border-radius:12px;cursor:pointer}
.archivo .nombre{margin-top:10px;font-size:14px;font-weight:600;color:var(--ok);word-break:break-all}

/* resumen */
.res{background:var(--sup);border:1.5px solid var(--line);border-radius:var(--r);padding:4px 16px}
.res div{display:flex;gap:12px;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--line)}
.res div:last-child{border-bottom:0}
.res .k{color:var(--muted);font-size:14px;flex:0 0 auto}
.res .v{font-weight:600;text-align:right;min-width:0;word-break:break-word}

/* avisos */
.aviso{border-radius:12px;padding:13px 15px;font-size:14px;font-weight:500}
.aviso.err{background:var(--alerta-bg);color:var(--alerta)}
.aviso.ok{background:var(--ok-bg);color:var(--ok)}

/* botones */
button{font:600 16px/1 var(--body);border-radius:12px;border:1.5px solid var(--line);
  background:var(--sup);color:var(--ink);padding:15px 18px;cursor:pointer}
button:focus-visible{outline:3px solid color-mix(in srgb,var(--rosa) 35%,transparent);outline-offset:2px}
.pri{background:var(--rosa);border-color:var(--rosa);color:#fff}
.pri:disabled{opacity:.55;cursor:not-allowed}
.chico{padding:9px 13px;font-size:14px;border-radius:10px}
.nav{position:fixed;left:0;right:0;bottom:0;background:color-mix(in srgb,var(--bg) 92%,transparent);
  backdrop-filter:blur(8px);border-top:1px solid var(--line);z-index:20;
  padding:12px max(18px,env(safe-area-inset-right,0px)) calc(12px + env(safe-area-inset-bottom,0px)) max(18px,env(safe-area-inset-left,0px))}
.nav .caja{max-width:520px;margin:0 auto;display:flex;gap:10px}
.nav button{flex:0 0 auto}
.nav .pri{flex:1 1 auto}

/* gracias */
.gracias{text-align:center;padding:40px 0 10px;display:flex;flex-direction:column;gap:16px;align-items:center}
.tick{width:76px;height:76px;border-radius:50%;background:var(--rosa);color:#fff;
  display:grid;place-items:center;font-size:38px;font-family:var(--display)}

/* admin */
.admin{max-width:900px}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:10px}
.stat{background:var(--sup);border:1px solid var(--line);border-radius:12px;padding:13px}
.stat b{display:block;font-family:var(--display);font-size:22px}
.stat span{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.filtros{display:flex;gap:7px;flex-wrap:wrap}
.filtros button[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.ins{background:var(--sup);border:1px solid var(--line);border-radius:12px;padding:14px;margin-top:10px}
.ins .top{display:flex;gap:10px;justify-content:space-between;align-items:baseline}
.ins .nom{font-weight:700;min-width:0}
.ins .mt{font-family:var(--display);white-space:nowrap}
.ins .meta{color:var(--muted);font-size:13.5px;margin-top:5px}
.badge{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;
  padding:4px 8px;border-radius:999px;margin-left:6px;vertical-align:1px}
.b-corre{background:var(--rosa);color:#fff}
.b-asiste{background:var(--celeste);color:#0C2B3F}
.b-pend{background:var(--alerta-bg);color:var(--alerta)}
.b-conf{background:var(--ok-bg);color:var(--ok)}
.b-rech{background:var(--sup2);color:var(--muted)}
.acc{display:flex;gap:7px;flex-wrap:wrap;margin-top:11px}
.prev img{margin-top:10px;border-radius:10px;border:1px solid var(--line)}
.campos{display:grid;gap:12px}
.login{max-width:380px;margin:52px auto 0;display:flex;flex-direction:column;gap:13px}
.login .et{margin:0}
.login h2{margin:-4px 0 0}
.login .volver{text-align:center;text-decoration:none;color:var(--muted);padding:6px}
.login .volver:hover{text-decoration:underline}
footer{margin-top:30px;padding-top:16px;border-top:1px solid var(--line);
  display:flex;justify-content:space-between;gap:12px;color:var(--muted);font-size:13px}
footer a{color:var(--muted);text-decoration:none}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
</head>
<body>

<div class="prog"><i id="prog-i"></i></div>

<div id="app">
<div class="wrap">

  <section class="paso" id="p-portada">
    <div class="hero" id="hero"><img id="hero-img" alt="Funny Run NEW WAVE" referrerpolicy="no-referrer"></div>
    <h1 id="ev-nombre">Funny Run</h1>
    <p class="muted" id="ev-bajada"></p>
    <div class="datos-ev">
      <div class="dato" id="d-fecha">
        <span class="ico ico-fecha"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 11h18"/></svg></span>
        <div class="txt"><b id="ev-fecha"></b></div>
      </div>
      <div class="dato" id="d-lugar">
        <span class="ico ico-lugar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
        <div class="txt"><b id="ev-lugar"></b><span class="sub" id="ev-dir"></span></div>
      </div>
    </div>
    <p id="ev-desc"></p>
    <div class="postrun" id="ev-post-box">
      <span class="et">Después del run</span>
      <div class="lista" id="ev-post-lista"></div>
      <p id="ev-post" hidden></p>
    </div>
    <div class="quienes">
      <div class="fila"><span class="et">Organiza</span><div class="org" id="ev-org"></div></div>
      <div class="fila" id="box-sponsors"><span class="et">Sponsors</span>
        <div class="sponsors" id="ev-sponsors"></div></div>
    </div>
    <div class="banda" id="box-tag"><p id="ev-tag"></p></div>
    <div class="aviso err" id="cerrado" hidden>Las inscripciones están cerradas.</div>
  </section>

  <section class="paso" id="p-datos" hidden>
    <h2>Tus datos</h2>
    <p class="tiny muted">Es una inscripción por persona. Si venís con alguien, cada quien completa la suya.</p>
    <div class="dos">
      <label class="campo"><span>Nombre</span>
        <input type="text" id="f-nombre" autocomplete="given-name" maxlength="40"></label>
      <label class="campo"><span>Apellido</span>
        <input type="text" id="f-apellido" autocomplete="family-name" maxlength="40"></label>
    </div>
    <label class="campo"><span>WhatsApp</span>
      <input type="tel" id="f-whatsapp" inputmode="tel" autocomplete="tel" maxlength="30" placeholder="11 2345 6789"></label>
    <label class="campo"><span>Email</span>
      <input type="email" id="f-email" inputmode="email" autocomplete="email" maxlength="120" placeholder="vos@ejemplo.com"></label>
  </section>

  <section class="paso" id="p-modalidad" hidden>
    <h2>¿Cómo vas a vivir el evento?</h2>
    <label class="opt"><input type="radio" name="modalidad" value="asiste">
      <span><b>Solo asisto</b><span class="sub">Voy al after: recovery, DJs, sorteos y stands.</span></span></label>
    <label class="opt"><input type="radio" name="modalidad" value="corre">
      <span><b>Voy a correr</b><span class="sub">Corro la Funny Run en duplas.</span></span></label>
  </section>

  <section class="paso" id="p-pareja" hidden>
    <h2>¿Tenés pareja para la dupla?</h2>
    <label class="opt"><input type="radio" name="pareja" value="no">
      <span><b>Todavía no</b><span class="sub">Me inscribo solo/a y me suman una pareja en el lugar.</span></span></label>
    <label class="opt"><input type="radio" name="pareja" value="si">
      <span><b>Sí, ya tengo pareja</b><span class="sub">Me anoto con alguien que ya conozco.</span></span></label>
    <div id="pareja-datos" hidden>
      <p class="tiny muted" style="margin-bottom:10px">Es solo para identificarla. Ambos tienen que completar su propio formulario.</p>
      <div class="dos">
        <label class="campo"><span>Nombre de tu pareja</span>
          <input type="text" id="f-pnombre" maxlength="40"></label>
        <label class="campo"><span>Apellido de tu pareja</span>
          <input type="text" id="f-papellido" maxlength="40"></label>
      </div>
    </div>
  </section>

  <section class="paso" id="p-extras" hidden>
    <h2>Extras opcionales</h2>
    <p class="muted">La inscripción es gratis. Sumá la remera y/o la promo BLEST si querés.</p>

    <div class="extra" id="ex-remera">
      <img id="img-remera" alt="Remera del evento" referrerpolicy="no-referrer">
      <div class="cuerpo">
        <h3>Remera exclusiva Funny Run</h3>
        <p class="tiny muted" id="txt-remera"></p>
        <div class="precio num" id="pr-remera"></div>
        <label class="sw"><input type="checkbox" id="c-remera"><span>Quiero la remera</span></label>
        <div id="talles-box" hidden>
          <p class="tiny" style="font-weight:600;margin-bottom:8px">Elegí tu talle</p>
          <div class="talles" id="talles"></div>
        </div>
      </div>
    </div>

    <div class="extra" id="ex-promo">
      <img id="img-promo" alt="Promo BLEST Runners" referrerpolicy="no-referrer">
      <div class="cuerpo">
        <h3>Promo BLEST Runners</h3>
        <p class="tiny muted" id="txt-promo"></p>
        <div class="precio num" id="pr-promo"></div>
        <div class="agotado" id="cupos-info" hidden></div>
        <label class="sw" id="sw-promo"><input type="checkbox" id="c-promo"><span>Quiero la promo</span></label>
      </div>
    </div>

    <div class="total"><span>Total a pagar</span><b class="num" id="total-n">$0</b></div>
    <p class="tiny muted" id="total-nota"></p>
  </section>

  <section class="paso" id="p-pago" hidden>
    <h2>Pagá tus extras</h2>
    <div class="total"><span>Total</span><b class="num" id="pago-total"></b></div>
    <div class="alias">
      <div style="flex:1 1 160px;min-width:0">
        <span class="et" style="margin-bottom:4px">Alias</span>
        <code id="pago-alias"></code>
        <div class="tiny muted" id="pago-titular" style="margin-top:6px"></div>
      </div>
      <button type="button" class="chico" id="btn-copiar">Copiar</button>
    </div>
    <label class="archivo">
      <span class="btn" id="lbl-archivo">Subir comprobante</span>
      <input type="file" id="f-archivo" accept="image/*,application/pdf">
      <div class="tiny muted" style="margin-top:10px">Imagen o PDF, hasta 10 MB. Sin el comprobante no podés seguir.</div>
      <div class="nombre" id="archivo-nombre" hidden></div>
    </label>
  </section>

  <section class="paso" id="p-tyc" hidden>
    <h2>Términos y condiciones</h2>
    <p class="tiny" id="tyc-texto" style="background:var(--sup);border:1px solid var(--line);border-radius:var(--r);padding:16px"></p>
    <a id="tyc-pdf" href="#" target="_blank" rel="noopener" hidden>Leer los términos completos (PDF)</a>
    <label class="opt"><input type="checkbox" id="c-tyc">
      <span><b>Acepto los Términos y Condiciones del evento</b></span></label>
  </section>

  <section class="paso" id="p-confirmar" hidden>
    <h2>Revisá antes de enviar</h2>
    <div class="res" id="resumen"></div>
    <div class="aviso err" id="envio-err" hidden></div>
  </section>

  <section class="paso" id="p-gracias" hidden>
    <div class="gracias">
      <div class="tick">✓</div>
      <h2 id="gracias-txt"></h2>
      <p class="tag" id="gracias-tag"></p>
      <button type="button" class="chico" id="btn-otra">Anotar a otra persona</button>
    </div>
  </section>

  <div class="aviso err" id="paso-err" hidden style="margin-top:14px"></div>

  <footer>
    <span id="foot-org"></span>
  </footer>
</div>
</div>

<nav class="nav" id="nav">
  <div class="caja">
    <button type="button" id="btn-atras">Atrás</button>
    <button type="button" class="pri" id="btn-seguir">Seguir</button>
  </div>
</nav>

<div id="admin-root" class="wrap admin" hidden></div>

<script>
(function(){
"use strict";
var SB="https://auelsliktxdtfjxrbodm.supabase.co";
var KEY="sb_publishable_0vH3IiKCUCkHJrm9pBGbcA_v8jCT40x";
var BUCKET="nw-comprobantes";
var ADMIN_URL="https://auelsliktxdtfjxrbodm.supabase.co/functions/v1/inscripcion/admin";
var TALLES=["S","M","L","XL","XXL"];

var CFG=null, SPON=[], CUPOS={cupos:0,vendidos:0,abierto:true};
var D=nuevo(), actual="portada", enviando=false;

function nuevo(){return{nombre:"",apellido:"",whatsapp:"",email:"",modalidad:"",
  tienePareja:null,pnombre:"",papellido:"",remera:false,talle:"",promo:false,acepto:false,file:null}}
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;")
  .replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}
var FMT=new Intl.NumberFormat("es-AR",{style:"currency",currency:"ARS",minimumFractionDigits:0,maximumFractionDigits:0});
function plata(n){return FMT.format(Number(n||0))}
function api(p,o){o=o||{};var h=o.headers||{};h.apikey=KEY;h.Authorization="Bearer "+KEY;o.headers=h;return fetch(SB+p,o)}
function get(p){return api(p).then(function(r){if(!r.ok)throw new Error("No se pudieron cargar los datos del evento");return r.json()})}
function admin(accion,datos){
  return fetch(ADMIN_URL,{method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({key:aKey,action:accion,payload:datos||{}})})
  .then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error||"Algo falló");return j})});
}
function mostrar(el,txt,clase){if(!txt){el.hidden=true;return}el.textContent=txt;el.className="aviso "+clase;el.hidden=false}

/* ===== pasos: la lista se recalcula sola, así los saltos nunca quedan colgados ===== */
function pasos(){
  var p=["portada","datos","modalidad"];
  if(D.modalidad==="corre")p.push("pareja");
  p.push("extras");
  if(total()>0)p.push("pago");
  p.push("tyc","confirmar");
  return p;
}
function total(){
  if(!CFG)return 0;
  return (D.remera?Number(CFG.precio_remera||0):0)+(D.promo?Number(CFG.precio_promo||0):0);
}
function ir(nombre){
  actual=nombre;
  var lista=pasos();
  ["portada","datos","modalidad","pareja","extras","pago","tyc","confirmar","gracias"].forEach(function(p){
    var el=$("p-"+p);if(el)el.hidden=(p!==actual);
  });
  mostrar($("paso-err"),"","err");
  if(actual==="confirmar")pintarResumen();
  var i=lista.indexOf(actual);
  $("prog-i").style.width=(actual==="gracias"?100:(i<0?0:Math.round(i/(lista.length-1)*100)))+"%";
  $("nav").hidden=(actual==="gracias");
  $("btn-atras").hidden=(i<=0);
  $("btn-seguir").textContent=actual==="portada"?"Quiero anotarme":(actual==="confirmar"?"Enviar inscripción":"Seguir");
  $("btn-seguir").disabled=(CUPOS.abierto===false);
  window.scrollTo({top:0,behavior:"smooth"});
}
function avanzar(){
  var e=validar(actual);
  if(e)return mostrar($("paso-err"),e,"err");
  if(actual==="confirmar")return enviar();
  var lista=pasos(),i=lista.indexOf(actual);
  ir(lista[Math.min(i+1,lista.length-1)]);
}
function volver(){
  var lista=pasos(),i=lista.indexOf(actual);
  if(i>0)ir(lista[i-1]);
}
function validar(p){
  if(p==="datos"){
    if(D.nombre.trim().length<2)return "Escribí tu nombre.";
    if(D.apellido.trim().length<2)return "Escribí tu apellido.";
    if(D.whatsapp.replace(/\D/g,"").length<8)return "Escribí un WhatsApp válido, con característica.";
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(D.email.trim()))return "Revisá el email: parece incompleto.";
  }
  if(p==="modalidad"&&!D.modalidad)return "Elegí cómo vas a vivir el evento.";
  if(p==="pareja"){
    if(D.tienePareja===null)return "Decinos si ya tenés pareja para la dupla.";
    if(D.tienePareja&&(D.pnombre.trim().length<2||D.papellido.trim().length<2))
      return "Completá el nombre y apellido de tu pareja.";
  }
  if(p==="extras"&&D.remera&&!D.talle)return "Elegí el talle de la remera.";
  if(p==="pago"&&!D.file)return "Subí el comprobante para poder seguir.";
  if(p==="tyc"&&!D.acepto)return "Para continuar tenés que aceptar los Términos y Condiciones.";
  return null;
}

/* ===== pintar datos del evento ===== */
function pintarEvento(){
  var c=CFG;
  document.title=c.evento||"Funny Run";
  $("ev-nombre").textContent=c.evento||"Funny Run";
  $("ev-bajada").textContent=c.bajada||"";
  $("ev-fecha").textContent=c.fecha_texto||"";
  $("d-fecha").hidden=!c.fecha_texto;
  $("ev-lugar").textContent=c.lugar||"";
  $("ev-dir").textContent=c.direccion||"";
  $("ev-dir").hidden=!c.direccion;
  $("d-lugar").hidden=!c.lugar;
  $("ev-desc").textContent=c.descripcion||"";
  pintarPostRun(c.post_run||"");
  $("ev-org").textContent=c.organiza||"";
  $("ev-tag").textContent=c.tagline||"";
  $("foot-org").textContent=c.organiza||"";
  $("gracias-txt").textContent=c.gracias||"¡Gracias por anotarte!";
  $("gracias-tag").textContent=c.tagline||"";
  imagen($("hero-img"),c.img_hero,$("hero"));
  imagen($("img-remera"),c.img_remera,null);
  imagen($("img-promo"),c.img_promo,null);
  $("txt-remera").textContent=c.texto_remera||"";
  $("txt-promo").textContent=c.texto_promo||"";
  $("pr-remera").textContent=plata(c.precio_remera);
  $("pr-promo").textContent=plata(c.precio_promo);
  $("pago-alias").textContent=c.alias_pago||"";
  $("pago-titular").textContent=c.titular?"Titular: "+c.titular:"";
  $("tyc-texto").textContent=c.tyc_texto||"";
  if(c.tyc_pdf_url){$("tyc-pdf").href=c.tyc_pdf_url;$("tyc-pdf").hidden=false}
  var ig="<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\">"+
    "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5.5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/>"+
    "<circle cx=\"17.4\" cy=\"6.6\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/></svg>";
  var chev="<svg class=\"chev\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" "+
    "stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 5l7 7-7 7\"/></svg>";
  var h="";
  SPON.forEach(function(s){
    if(s.instagram){
      h+="<a class=\"spon\" href=\""+esc(s.instagram)+"\" target=\"_blank\" rel=\"noopener\">"+
         "<span class=\"ig\">"+ig+"</span>"+
         "<span class=\"txt\"><b>"+esc(s.nombre)+"</b><span class=\"ar\">"+esc(arroba(s.instagram))+"</span></span>"+
         chev+"</a>";
    }else{
      h+="<span class=\"spon solo\"><span class=\"ig\">"+ig+"</span>"+
         "<span class=\"txt\"><b>"+esc(s.nombre)+"</b></span></span>";
    }
  });
  $("ev-sponsors").innerHTML=h;
  $("box-sponsors").hidden=!SPON.length;
  $("box-tag").hidden=!c.tagline;
  var t="";
  TALLES.forEach(function(x){
    t+="<label class=\"talle\"><input type=\"radio\" name=\"talle\" value=\""+x+"\"><span>"+x+"</span></label>";
  });
  $("talles").innerHTML=t;
  pintarCupos();
  $("cerrado").hidden=CUPOS.abierto!==false;
  if(CUPOS.abierto===false)$("btn-seguir").disabled=true;
}
function pintarPostRun(txt){
  var caja=$("ev-post-box");
  caja.hidden=!txt;
  if(!txt)return;
  var cuerpo=txt.indexOf(":")>-1?txt.slice(txt.indexOf(":")+1):txt;
  var partes=cuerpo.split(/,| y /).map(function(s){return s.trim().replace(/\.$/,"")})
                   .filter(function(s){return s.length>1});
  if(partes.length>=2){
    var h="";
    partes.forEach(function(p){h+="<span>"+esc(p.charAt(0).toUpperCase()+p.slice(1))+"</span>"});
    $("ev-post-lista").innerHTML=h;
    $("ev-post-lista").hidden=false;
    $("ev-post").hidden=true;
  }else{
    $("ev-post-lista").hidden=true;
    $("ev-post").textContent=txt;
    $("ev-post").hidden=false;
  }
}
function arroba(url){
  var p=String(url||"").split("?")[0].replace(/\/+$/,"").split("/");
  var u=p[p.length-1];
  return u?"@"+u:"Ver en Instagram";
}
function imagen(img,url,caja){
  if(!url){img.hidden=true;if(caja)caja.classList.add("sinimg");return}
  img.onerror=function(){img.hidden=true;if(caja)caja.classList.add("sinimg")};
  img.src=url;
}
function pintarCupos(){
  var box=$("cupos-info");
  if(!CUPOS.cupos||CUPOS.cupos<=0){box.hidden=true;return}
  var quedan=Math.max(0,CUPOS.cupos-CUPOS.vendidos);
  box.hidden=false;
  box.textContent=quedan>0?("Quedan "+quedan+" cupos"):"Promo agotada";
  if(quedan<=0){$("c-promo").checked=false;$("c-promo").disabled=true;D.promo=false}
}
function pintarTotal(){
  var t=total();
  $("total-n").textContent=plata(t);
  $("pago-total").textContent=plata(t);
  $("total-nota").textContent=t>0?"En el próximo paso vas a transferir este total y subir el comprobante."
                                 :"No elegiste extras: tu inscripción es gratis y no hace falta pagar nada.";
  if(t===0&&D.file){D.file=null;$("f-archivo").value="";$("archivo-nombre").hidden=true}
}
function pintarResumen(){
  var f=[];
  f.push(["Nombre",D.nombre+" "+D.apellido]);
  f.push(["WhatsApp",D.whatsapp]);
  f.push(["Email",D.email]);
  f.push(["Participación",D.modalidad==="corre"?"Voy a correr":"Solo asisto"]);
  if(D.modalidad==="corre")f.push(["Pareja",D.tienePareja?(D.pnombre+" "+D.papellido):"Me suman una en el lugar"]);
  f.push(["Remera",D.remera?("Sí · talle "+D.talle):"No"]);
  f.push(["Promo BLEST",D.promo?"Sí":"No"]);
  f.push(["Total",plata(total())]);
  if(D.file)f.push(["Comprobante",D.file.name]);
  var h="";
  f.forEach(function(x){h+="<div><span class=\"k\">"+esc(x[0])+"</span><span class=\"v\">"+esc(x[1])+"</span></div>"});
  $("resumen").innerHTML=h;
}

/* ===== enviar ===== */
function enviar(){
  if(enviando)return;
  enviando=true;
  var btn=$("btn-seguir");btn.disabled=true;btn.textContent="Enviando...";
  mostrar($("envio-err"),"","err");
  var ruta=null;
  Promise.resolve().then(function(){
    if(total()<=0||!D.file)return null;
    var ext=(D.file.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,5)||"jpg";
    ruta=(crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random().toString(16).slice(2))+"."+ext;
    return api("/storage/v1/object/"+BUCKET+"/"+ruta,{method:"POST",
      headers:{"Content-Type":D.file.type||"application/octet-stream","cache-control":"3600","x-upsert":"false"},
      body:D.file}).then(function(r){
        if(!r.ok)throw new Error("No se pudo subir el comprobante. Probá con una imagen más liviana.");
      });
  }).then(function(){
    return api("/rest/v1/nw_inscripciones",{method:"POST",
      headers:{"Content-Type":"application/json",Prefer:"return=minimal"},
      body:JSON.stringify({
        nombre:D.nombre.trim(),apellido:D.apellido.trim(),
        whatsapp:D.whatsapp.trim(),email:D.email.trim(),
        modalidad:D.modalidad,
        tiene_pareja:D.modalidad==="corre"?D.tienePareja:null,
        pareja_nombre:D.tienePareja?D.pnombre.trim():null,
        pareja_apellido:D.tienePareja?D.papellido.trim():null,
        remera:D.remera,remera_talle:D.remera?D.talle:null,
        promo:D.promo,comprobante_path:ruta,acepto_tyc:D.acepto
      })});
  }).then(function(r){
    if(r.ok)return;
    return r.json().then(function(j){throw new Error(j.message||j.error||"No se pudo guardar la inscripción")},
      function(){throw new Error("No se pudo guardar la inscripción")});
  }).then(function(){
    ir("gracias");
    return api("/rest/v1/rpc/nw_cupos",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"})
      .then(function(r){return r.json()}).then(function(j){CUPOS=j||CUPOS;pintarCupos()},function(){});
  }).catch(function(e){
    mostrar($("envio-err"),e.message||"Algo falló. Probá de nuevo.","err");
  }).then(function(){
    enviando=false;btn.disabled=false;btn.textContent="Enviar inscripción";
  });
}

/* ===== eventos ===== */
$("btn-seguir").addEventListener("click",avanzar);
$("btn-atras").addEventListener("click",volver);
[["f-nombre","nombre"],["f-apellido","apellido"],["f-whatsapp","whatsapp"],["f-email","email"],
 ["f-pnombre","pnombre"],["f-papellido","papellido"]].forEach(function(par){
  $(par[0]).addEventListener("input",function(){D[par[1]]=this.value});
});
document.querySelectorAll("input[name=modalidad]").forEach(function(r){
  r.addEventListener("change",function(){D.modalidad=this.value;
    if(this.value==="asiste"){D.tienePareja=null;D.pnombre="";D.papellido="";
      document.querySelectorAll("input[name=pareja]").forEach(function(x){x.checked=false});
      $("pareja-datos").hidden=true;$("f-pnombre").value="";$("f-papellido").value=""}
  });
});
document.querySelectorAll("input[name=pareja]").forEach(function(r){
  r.addEventListener("change",function(){D.tienePareja=this.value==="si";$("pareja-datos").hidden=!D.tienePareja});
});
$("c-remera").addEventListener("change",function(){
  D.remera=this.checked;$("talles-box").hidden=!this.checked;
  if(!this.checked){D.talle="";document.querySelectorAll("input[name=talle]").forEach(function(x){x.checked=false})}
  pintarTotal();
});
$("talles").addEventListener("change",function(e){if(e.target.name==="talle"){D.talle=e.target.value;mostrar($("paso-err"),"","err")}});
$("c-promo").addEventListener("change",function(){D.promo=this.checked;pintarTotal()});
$("c-tyc").addEventListener("change",function(){D.acepto=this.checked});
$("f-archivo").addEventListener("change",function(){
  var f=this.files[0];
  if(f&&f.size>10485760){mostrar($("paso-err"),"El archivo pesa más de 10 MB. Mandá una captura más liviana.","err");
    this.value="";D.file=null;$("archivo-nombre").hidden=true;return}
  D.file=f||null;
  $("archivo-nombre").hidden=!f;
  if(f)$("archivo-nombre").textContent="Listo: "+f.name;
  $("lbl-archivo").textContent=f?"Cambiar comprobante":"Subir comprobante";
  mostrar($("paso-err"),"","err");
});
$("btn-copiar").addEventListener("click",function(){
  var b=this,txt=(CFG&&CFG.alias_pago)||"";
  function ok(){b.textContent="Copiado";setTimeout(function(){b.textContent="Copiar"},1800)}
  try{navigator.clipboard.writeText(txt).then(ok,fallar)}catch(e){fallar()}
  function fallar(){var r=document.createRange();r.selectNodeContents($("pago-alias"));
    var s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent="Copialo a mano"}
});
$("btn-otra").addEventListener("click",function(){
  D=nuevo();
  document.querySelectorAll("input").forEach(function(i){
    if(i.type==="checkbox"||i.type==="radio")i.checked=false;else i.value="";
  });
  $("pareja-datos").hidden=true;$("talles-box").hidden=true;$("archivo-nombre").hidden=true;
  $("lbl-archivo").textContent="Subir comprobante";
  pintarTotal();ir("portada");
});

/* ===== panel ===== */
var aKey=null,aRol=null,INS=[],filtro="todas";
try{aKey=sessionStorage.getItem("nw_key")||null}catch(e){}
function esAdmin(){return location.hash==="#admin"}
function rutear(){
  var a=esAdmin();
  $("app").hidden=a;$("nav").hidden=a||actual==="gracias";$("admin-root").hidden=!a;
  $("prog-i").parentNode.hidden=a;
  if(a)pintarAdmin();
}
window.addEventListener("hashchange",rutear);

function pintarAdmin(){
  if(!aKey){
    $("admin-root").innerHTML=
      "<div class=\"login\">"+
      "<span class=\"et\">"+esc((CFG&&CFG.evento)||"NEW WAVE")+"</span>"+
      "<h2>Panel de inscripciones</h2>"+
      "<p class=\"tiny muted\">Acá ves quién se anotó, revisás los comprobantes y bajás la lista para Excel.</p>"+
      "<label class=\"campo\"><span>Clave</span><input type=\"password\" id=\"a-key\" autocomplete=\"off\" placeholder=\"Tu clave de organización\"></label>"+
      "<div class=\"aviso err\" id=\"a-err\" hidden></div>"+
      "<button type=\"button\" class=\"pri\" id=\"a-entrar\">Entrar</button>"+
      "<a href=\"#\" class=\"volver tiny\">Volver al formulario</a></div>";
    $("a-entrar").addEventListener("click",entrar);
    $("a-key").addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();entrar()}});
    return;
  }
  cargarIns();
}
function entrar(){
  var k=$("a-key").value.trim();aKey=k;
  admin("login").then(function(j){
    aRol=j.rol||"organiza";
    try{sessionStorage.setItem("nw_key",k)}catch(e){}
    pintarAdmin();
  }).catch(function(e){aKey=null;mostrar($("a-err"),e.message||"Clave incorrecta","err")});
}
function cargarIns(){
  $("admin-root").innerHTML="<div class=\"paso\"><p class=\"muted\">Cargando inscripciones...</p></div>";
  admin("listar").then(function(j){INS=j.filas||[];aRol=j.rol||aRol||"organiza";dibujarAdmin()})
    .catch(function(e){
      $("admin-root").innerHTML="<div class=\"paso\"><div class=\"aviso err\">"+esc(e.message)+"</div>"+
        "<button type=\"button\" id=\"a-salir\">Volver a entrar</button></div>";
      $("a-salir").addEventListener("click",function(){aKey=null;try{sessionStorage.removeItem("nw_key")}catch(e){}pintarAdmin()});
    });
}
function dibujarAdmin(){
  var vivas=INS.filter(function(x){return x.estado!=="rechazado"});
  var corren=vivas.filter(function(x){return x.modalidad==="corre"}).length;
  var remeras=vivas.filter(function(x){return x.remera});
  var promos=vivas.filter(function(x){return x.promo}).length;
  var conf=0,pend=0;
  INS.forEach(function(x){
    if(x.estado==="confirmado")conf+=Number(x.total||0);
    else if(x.estado==="pendiente")pend+=Number(x.total||0);
  });
  var porTalle={};TALLES.forEach(function(t){porTalle[t]=0});
  remeras.forEach(function(x){if(x.remera_talle)porTalle[x.remera_talle]++});
  var talleTxt=TALLES.filter(function(t){return porTalle[t]>0}).map(function(t){return t+": "+porTalle[t]}).join("  ");

  var h="<div class=\"paso\">";
  h+="<h2>Inscripciones</h2>";
  h+="<p class=\"tiny muted\">Entraste con la clave "+(aRol==="owner"?"maestra":"del equipo")+".</p>";
  h+="<div class=\"stats\">";
  h+="<div class=\"stat\"><b class=\"num\">"+vivas.length+"</b><span>Inscriptos</span></div>";
  h+="<div class=\"stat\"><b class=\"num\">"+corren+"</b><span>Corren</span></div>";
  h+="<div class=\"stat\"><b class=\"num\">"+(vivas.length-corren)+"</b><span>Solo asisten</span></div>";
  h+="<div class=\"stat\"><b class=\"num\">"+remeras.length+"</b><span>Remeras</span></div>";
  h+="<div class=\"stat\"><b class=\"num\">"+promos+"</b><span>Promos</span></div>";
  h+="<div class=\"stat\"><b class=\"num\">"+esc(plata(conf))+"</b><span>Cobrado</span></div>";
  h+="<div class=\"stat\"><b class=\"num\">"+esc(plata(pend))+"</b><span>Por revisar</span></div>";
  h+="</div>";
  if(talleTxt)h+="<p class=\"tiny muted\">Remeras por talle · "+esc(talleTxt)+"</p>";
  h+="<div class=\"filtros\">";
  [["todas","Todas"],["pendiente","Por revisar"],["corre","Corren"],["asiste","Asisten"],
   ["remera","Con remera"],["promo","Con promo"]].forEach(function(f){
    h+="<button type=\"button\" class=\"chico\" data-f=\""+f[0]+"\" aria-pressed=\""+(filtro===f[0])+"\">"+f[1]+"</button>";
  });
  h+="</div>";
  h+="<div class=\"acc\"><button type=\"button\" class=\"chico pri\" id=\"a-excel\">Descargar para Excel</button>"+
     "<button type=\"button\" class=\"chico\" id=\"a-refresh\">Actualizar</button>"+
     "<button type=\"button\" class=\"chico\" id=\"a-config\">Editar evento</button>"+
     "<a href=\"#\" class=\"chico\" style=\"text-decoration:none;padding:9px 13px\">Ver el formulario</a></div>";
  h+="<div class=\"aviso ok\" id=\"a-ok\" hidden></div>";
  h+="<div id=\"a-lista\"></div></div>";
  $("admin-root").innerHTML=h;

  $("a-excel").addEventListener("click",excel);
  $("a-refresh").addEventListener("click",cargarIns);
  $("a-config").addEventListener("click",pintarConfig);
  $("admin-root").querySelectorAll("[data-f]").forEach(function(b){
    b.addEventListener("click",function(){filtro=b.dataset.f;dibujarAdmin()});
  });
  lista();
}
function filtradas(){
  return INS.filter(function(x){
    if(filtro==="todas")return true;
    if(filtro==="pendiente")return x.estado==="pendiente"&&Number(x.total)>0;
    if(filtro==="corre")return x.modalidad==="corre";
    if(filtro==="asiste")return x.modalidad==="asiste";
    if(filtro==="remera")return x.remera;
    if(filtro==="promo")return x.promo;
    return true;
  });
}
function lista(){
  var f=filtradas();
  if(!f.length){$("a-lista").innerHTML="<p class=\"muted\" style=\"padding:20px 0\">No hay inscripciones en este filtro.</p>";return}
  var h="";
  f.forEach(function(x){
    h+="<div class=\"ins\" data-id=\""+esc(x.id)+"\"><div class=\"top\">";
    h+="<div class=\"nom\">"+esc(x.nombre+" "+x.apellido)+
      "<span class=\"badge "+(x.modalidad==="corre"?"b-corre\">Corre":"b-asiste\">Asiste")+"</span>";
    if(Number(x.total)>0)h+="<span class=\"badge "+(x.estado==="confirmado"?"b-conf\">Pago ok":
      x.estado==="rechazado"?"b-rech\">Rechazado":"b-pend\">Por revisar")+"</span>";
    h+="</div><div class=\"mt num\">"+esc(plata(x.total))+"</div></div>";
    var m=[];
    m.push(esc(x.whatsapp)+" · "+esc(x.email));
    if(x.modalidad==="corre")m.push("Dupla: "+(x.tiene_pareja?esc(x.pareja_nombre+" "+x.pareja_apellido):"le asignan una en el lugar"));
    var ex=[];
    if(x.remera)ex.push("Remera talle "+esc(x.remera_talle));
    if(x.promo)ex.push("Promo BLEST");
    m.push(ex.length?ex.join(" + "):"Sin extras");
    m.push(new Date(x.created_at).toLocaleString("es-AR"));
    h+="<div class=\"meta\">"+m.join("<br>")+"</div>";
    h+="<div class=\"acc\">";
    if(x.comprobante_path)h+="<button type=\"button\" class=\"chico\" data-a=\"ver\">Ver comprobante</button>";
    if(Number(x.total)>0&&x.estado!=="confirmado")h+="<button type=\"button\" class=\"chico pri\" data-a=\"conf\">Confirmar pago</button>";
    if(x.estado!=="rechazado")h+="<button type=\"button\" class=\"chico\" data-a=\"rech\">Rechazar</button>";
    if(x.estado==="rechazado")h+="<button type=\"button\" class=\"chico\" data-a=\"pend\">Reactivar</button>";
    h+="<button type=\"button\" class=\"chico\" data-a=\"del\">Borrar</button>";
    h+="</div><div class=\"prev\"></div></div>";
  });
  $("a-lista").innerHTML=h;
  $("a-lista").addEventListener("click",accion);
}
function accion(e){
  var b=e.target.closest("button[data-a]");if(!b)return;
  var caja=b.closest("[data-id]"),id=caja.dataset.id,a=b.dataset.a;
  if(a==="ver"){
    b.disabled=true;b.textContent="Abriendo...";
    return admin("comprobante_url",{id:id}).then(function(j){
      caja.querySelector(".prev").innerHTML=
        "<a href=\""+esc(j.url)+"\" target=\"_blank\" rel=\"noopener\">Abrir en pestaña nueva</a>"+
        (/\.pdf(\?|$)/i.test(j.url)?"":"<img src=\""+esc(j.url)+"\" alt=\"Comprobante\">");
      b.disabled=false;b.textContent="Ver comprobante";
    }).catch(function(err){b.disabled=false;b.textContent="Ver comprobante";mostrar($("a-ok"),err.message,"err")});
  }
  if(a==="del"&&!confirm("Borrar esta inscripción para siempre? No se puede deshacer."))return;
  var mapa={conf:["estado",{id:id,estado:"confirmado"}],rech:["estado",{id:id,estado:"rechazado"}],
            pend:["estado",{id:id,estado:"pendiente"}],del:["borrar",{id:id}]};
  var m=mapa[a];if(!m)return;
  b.disabled=true;
  admin(m[0],m[1]).then(cargarIns).catch(function(err){b.disabled=false;mostrar($("a-ok"),err.message,"err")});
}
function excel(){
  var cols=["Fecha","Nombre","Apellido","WhatsApp","Email","Participación","Tiene pareja","Pareja",
            "Remera","Talle","Promo BLEST","Total","Estado del pago","Comprobante"];
  var filas=filtradas().map(function(x){return[
    new Date(x.created_at).toLocaleString("es-AR"),x.nombre,x.apellido,x.whatsapp,x.email,
    x.modalidad==="corre"?"Corre":"Solo asiste",
    x.modalidad==="corre"?(x.tiene_pareja?"Sí":"No"):"",
    x.tiene_pareja?(x.pareja_nombre+" "+x.pareja_apellido):"",
    x.remera?"Sí":"No",x.remera_talle||"",x.promo?"Sí":"No",
    String(Number(x.total||0)).replace(".",","),
    Number(x.total)>0?x.estado:"sin cargo",
    x.comprobante_path?"Sí":"No"
  ]});
  function celda(v){return "\""+String(v==null?"":v).replace(/"/g,"\"\"")+"\""}
  var csv=[cols].concat(filas).map(function(f){return f.map(celda).join(";")}).join("\r\n");
  var blob=new Blob(["﻿"+csv],{type:"text/csv;charset=utf-8"});
  var a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download="inscripciones-funny-run.csv";
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href)},4000);
}
var CAMPOS=[["evento","Nombre del evento"],["bajada","Bajada"],["descripcion","Descripción"],
  ["post_run","Qué pasa después"],["fecha_texto","Fecha y hora"],["lugar","Lugar"],["direccion","Dirección"],
  ["organiza","Organiza"],["tagline","Tagline"],["alias_pago","Alias"],["titular","Titular"],
  ["precio_remera","Precio remera"],["precio_promo","Precio promo"],["cupos_promo","Cupos promo (0 = sin límite)"],
  ["img_hero","Imagen de portada (URL)"],["img_remera","Foto remera (URL)"],["img_promo","Foto promo (URL)"],
  ["texto_remera","Texto remera"],["texto_promo","Texto promo"],["tyc_texto","Términos (texto)"],
  ["tyc_pdf_url","Términos (PDF, URL)"],["gracias","Mensaje de gracias"]];
function pintarConfig(){
  var h="<div class=\"paso\"><h2>Editar evento</h2><div class=\"campos\">";
  CAMPOS.forEach(function(c){
    var v=CFG[c[0]];v=v==null?"":String(v);
    var largo=v.length>70||c[0]==="descripcion"||c[0].indexOf("texto")===0||c[0]==="texto_promo"||c[0]==="tyc_texto";
    h+="<label class=\"campo\"><span>"+esc(c[1])+"</span>"+
      (largo?"<textarea data-c=\""+c[0]+"\">"+esc(v)+"</textarea>"
            :"<input type=\"text\" data-c=\""+c[0]+"\" value=\""+esc(v)+"\">")+"</label>";
  });
  h+="<label class=\"opt\"><input type=\"checkbox\" id=\"cf-abierto\""+(CFG.abierto?" checked":"")+
     "><span><b>Inscripciones abiertas</b><span class=\"sub\">Si lo destildás, nadie más se puede anotar.</span></span></label>";
  h+="</div><div class=\"aviso ok\" id=\"cf-ok\" hidden></div>";
  h+="<div class=\"acc\"><button type=\"button\" class=\"pri chico\" id=\"cf-save\">Guardar</button>"+
     "<button type=\"button\" class=\"chico\" id=\"cf-volver\">Volver</button></div>";
  h+="<h2 style=\"margin-top:24px\">Sponsors</h2><div id=\"cf-spon\"></div>";
  h+="<h2 style=\"margin-top:24px\">Claves</h2>";
  h+="<label class=\"campo\"><span>Clave del equipo</span>"+
     "<input type=\"text\" id=\"cf-key\" autocomplete=\"off\" placeholder=\"Mínimo 6 caracteres\"></label>"+
     "<p class=\"tiny muted\">Es la que usan quienes organizan para entrar acá.</p>"+
     "<div class=\"acc\"><button type=\"button\" class=\"chico\" id=\"cf-key-save\">Cambiar la del equipo</button></div>";
  if(aRol==="owner"){
    h+="<label class=\"campo\" style=\"margin-top:20px\"><span>Clave maestra</span>"+
       "<input type=\"text\" id=\"cf-master\" autocomplete=\"off\" placeholder=\"Mínimo 8 caracteres\"></label>"+
       "<p class=\"tiny muted\">Entra siempre, aunque el equipo cambie la suya. Solo se puede cambiar desde acá, con la maestra.</p>"+
       "<div class=\"acc\"><button type=\"button\" class=\"chico\" id=\"cf-master-save\">Cambiar la maestra</button></div>";
  }
  h+="</div>";
  $("admin-root").innerHTML=h;
  $("cf-volver").addEventListener("click",dibujarAdmin);
  $("cf-save").addEventListener("click",function(){
    var d={};
    $("admin-root").querySelectorAll("[data-c]").forEach(function(i){d[i.dataset.c]=i.value});
    d.abierto=$("cf-abierto").checked;
    var b=this;b.disabled=true;
    admin("config_guardar",d).then(function(){
      return get("/rest/v1/nw_config?select=*&id=eq.1").then(function(r){CFG=r[0];pintarEvento();pintarTotal()});
    }).then(function(){mostrar($("cf-ok"),"Guardado.","ok")})
      .catch(function(e){mostrar($("cf-ok"),e.message,"err")})
      .then(function(){b.disabled=false});
  });
  $("cf-key-save").addEventListener("click",function(){
    var n=$("cf-key").value.trim();
    if(n.length<6)return mostrar($("cf-ok"),"La clave del equipo tiene que tener al menos 6 caracteres.","err");
    var b=this;b.disabled=true;
    admin("cambiar_clave",{nueva:n}).then(function(){
      if(aRol!=="owner"){aKey=n;try{sessionStorage.setItem("nw_key",n)}catch(e){}}
      $("cf-key").value="";
      mostrar($("cf-ok"),"Listo. Pasales la clave nueva a quienes organizan.","ok");
    }).catch(function(e){mostrar($("cf-ok"),e.message,"err")}).then(function(){b.disabled=false});
  });
  if($("cf-master-save"))$("cf-master-save").addEventListener("click",function(){
    var n=$("cf-master").value.trim();
    if(n.length<8)return mostrar($("cf-ok"),"La clave maestra tiene que tener al menos 8 caracteres.","err");
    var b=this;b.disabled=true;
    admin("cambiar_master",{nueva:n}).then(function(){
      aKey=n;try{sessionStorage.setItem("nw_key",n)}catch(e){}
      $("cf-master").value="";
      mostrar($("cf-ok"),"Clave maestra cambiada. Anotala en un lugar seguro.","ok");
    }).catch(function(e){mostrar($("cf-ok"),e.message,"err")}).then(function(){b.disabled=false});
  });
  spon();
}
function spon(){
  var h="";
  SPON.forEach(function(s){
    h+="<div class=\"ins\" data-s=\""+esc(s.id)+"\"><div class=\"campos\">"+
      "<input type=\"text\" data-k=\"nombre\" value=\""+esc(s.nombre)+"\" placeholder=\"Nombre\">"+
      "<input type=\"text\" data-k=\"instagram\" value=\""+esc(s.instagram||"")+"\" placeholder=\"https://instagram.com/...\">"+
      "</div><div class=\"acc\"><button type=\"button\" class=\"chico\" data-sa=\"save\">Guardar</button>"+
      "<button type=\"button\" class=\"chico\" data-sa=\"del\">Borrar</button></div></div>";
  });
  h+="<div class=\"ins\" data-s=\"\"><div class=\"campos\">"+
    "<input type=\"text\" data-k=\"nombre\" placeholder=\"Sponsor nuevo\">"+
    "<input type=\"text\" data-k=\"instagram\" placeholder=\"https://instagram.com/...\">"+
    "</div><div class=\"acc\"><button type=\"button\" class=\"chico\" data-sa=\"save\">Agregar</button></div></div>";
  $("cf-spon").innerHTML=h;
  $("cf-spon").addEventListener("click",function(e){
    var b=e.target.closest("button[data-sa]");if(!b)return;
    var caja=b.closest("[data-s]"),id=caja.dataset.s;
    if(b.dataset.sa==="del"){
      if(!confirm("Borrar este sponsor?"))return;
      b.disabled=true;
      return admin("sponsor_borrar",{id:id}).then(recargarSpon).catch(function(err){b.disabled=false;alert(err.message)});
    }
    var d={};caja.querySelectorAll("[data-k]").forEach(function(i){d[i.dataset.k]=i.value});
    if(!d.nombre.trim())return;
    if(id)d.id=id;
    b.disabled=true;
    admin("sponsor_guardar",d).then(recargarSpon).catch(function(err){b.disabled=false;alert(err.message)});
  });
}
function recargarSpon(){
  return get("/rest/v1/nw_sponsors?select=*&order=orden.asc").then(function(r){
    SPON=r;pintarEvento();spon();
  });
}

/* ===== arranque ===== */
Promise.all([
  get("/rest/v1/nw_config?select=*&id=eq.1"),
  get("/rest/v1/nw_sponsors?select=*&order=orden.asc"),
  api("/rest/v1/rpc/nw_cupos",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"})
    .then(function(r){return r.ok?r.json():null})
]).then(function(r){
  CFG=r[0][0];SPON=r[1];if(r[2])CUPOS=r[2];
  if(!CFG)throw new Error("Falta la configuración del evento");
  pintarEvento();pintarTotal();ir("portada");rutear();
}).catch(function(e){
  $("ev-nombre").textContent="No se pudo cargar";
  mostrar($("paso-err"),(e.message||"Error de conexión")+". Probá recargar la página.","err");
  $("nav").hidden=true;
});
})();
</script>
</body>
</html>`;
