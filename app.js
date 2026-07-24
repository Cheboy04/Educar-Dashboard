/* =========================================================================
   app.js — Renderiza el dashboard desde el objeto DATA (ver data.js).
   No contiene datos: solo lógica de render + navegación por pestañas.
   ========================================================================= */
(function () {
  "use strict";

  /* ---------- Helpers ---------- */
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /** Escapa texto para insertarlo como HTML de forma segura. */
  const esc = (v) =>
    String(v ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  const el = (tag, attrs = {}, html = "") => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === true) node.setAttribute(k, "");
      else if (v !== false && v != null) node.setAttribute(k, v);
    }
    if (html) node.innerHTML = html;
    return node;
  };

  const setText = (id, txt) => { const n = document.getElementById(id); if (n) n.textContent = txt; };

  const tbody = (tableId) => $(`#${tableId} tbody`);
  const addRow = (tb, cells, rowClass) => {
    const tr = el("tr", rowClass ? { class: rowClass } : {});
    tr.innerHTML = cells.map((c) => `<td>${c}</td>`).join("");
    tb.appendChild(tr);
    return tr;
  };

  /* =========================================================
     ENCABEZADO
     ========================================================= */
  function renderHeader() {
    const m = DATA.meta;
    setText("hdr-autor", `Reporte · ${m.autor}`);
    setText("hdr-titulo", m.titulo);
    setText("hdr-colegio", m.colegio);
    setText("hdr-periodo", m.periodo);
    setText("hdr-corte", m.corte);
    setText("footer-text", `Elaborado por ${m.autor} · corte ${m.corte}`);
    document.title = `Avance SEO · ${m.colegio}`;
  }

  /* =========================================================
     1.1 KPIs
     ========================================================= */
  function renderKpis() {
    const grid = $("#kpi-grid");
    DATA.kpis.forEach((k) => {
      const card = el("article", { class: "kpi" + (k.semaforo ? ` sem-${k.semaforo}` : "") });
      let html = `
        <div class="kpi-value">${esc(k.valor)}</div>
        <div class="kpi-label">${esc(k.etiqueta)}</div>
        <div class="kpi-sub">${esc(k.subtitulo)}</div>`;
      if (k.progreso) {
        const pct = Math.round((k.progreso.actual / k.progreso.total) * 100);
        html += `<div class="progress" role="progressbar"
                   aria-valuenow="${k.progreso.actual}" aria-valuemin="0" aria-valuemax="${k.progreso.total}"
                   aria-label="${esc(k.etiqueta)}">
                   <span style="width:${pct}%"></span></div>`;
      }
      card.innerHTML = html;
      grid.appendChild(card);
    });
  }

  /* =========================================================
     1.2 Hallazgos
     ========================================================= */
  function renderHallazgos() {
    const grid = $("#hallazgos");
    DATA.hallazgos.forEach((h, i) => {
      const card = el("article", { class: "finding" });
      card.innerHTML = `
        <h3><span class="finding-num">${i + 1}</span>${esc(h.titulo)}</h3>
        <p>${esc(h.texto)}</p>
        ${h.nota ? `<span class="inline-note">${esc(h.nota)}</span>` : ""}`;
      grid.appendChild(card);
    });
  }

  /* =========================================================
     1.3 Resueltos
     ========================================================= */
  function renderResueltos() {
    const ul = $("#resueltos");
    DATA.resueltos.forEach((r) => ul.appendChild(el("li", {}, esc(r))));
  }

  /* =========================================================
     1.4 Requerimientos (CTA)
     ========================================================= */
  function renderRequerimientos() {
    const r = DATA.requerimientos;
    r.bloqueantes.forEach((t) => $("#req-bloqueantes").appendChild(el("li", {}, esc(t))));
    r.ambar.forEach((t) => $("#req-ambar").appendChild(el("li", {}, esc(t))));
    r.confirmaciones.forEach((t) => $("#req-confirmaciones").appendChild(el("li", {}, esc(t))));
  }

  /* =========================================================
     1.5 Calendario
     ========================================================= */
  const ESTADO_TXT = { verde: "Verde", ambar: "Ámbar", rojo: "Rojo", gris: "Gris" };
  function statusPill(color, label) {
    return `<span class="status-pill ${color}"><span class="dot dot-${color}"></span>${esc(label)}</span>`;
  }
  function renderCalendario() {
    const tb = tbody("calendario-table");
    DATA.calendario.forEach((c) => {
      addRow(tb, [
        `<span class="cell-strong">${esc(c.etapa)}</span>`,
        esc(c.calendario),
        statusPill(c.color, `${ESTADO_TXT[c.color]} — ${c.estado}`),
        esc(c.observacion),
      ], `row-${c.color}`);
    });
  }

  /* =========================================================
     1.6 Antes / Después
     ========================================================= */
  function renderAntesDespues() {
    const tb = tbody("antes-despues-table");
    DATA.antesDespues.forEach((r) => {
      addRow(tb, [
        `<span class="cell-strong">${esc(r.indicador)}</span>`,
        esc(r.inicio),
        `<strong>${esc(r.actual)}</strong>`,
        esc(r.meta),
      ]);
    });
  }

  /* =========================================================
     2.1 PageSpeed
     ========================================================= */
  function renderPsiMobile() {
    setText("psi-mobile-context", DATA.psiMobile.contexto);
    const tb = tbody("psi-mobile-table");
    DATA.psiMobile.filas.forEach((f) => {
      const valor = esc(f.valor) + (f.simulado ? `<span class="tag-sim">simulado · peor estado</span>` : "");
      const real = f.estado === "verde" ? `<span class="real-good">${esc(f.real)}</span>` : esc(f.real);
      addRow(tb, [`<span class="cell-strong">${esc(f.metrica)}</span>`, valor, real, esc(f.meta)],
        f.estado ? `row-${f.estado}` : "");
    });
    setText("psi-nota", DATA.notaPsi);
  }
  function renderPsiDesktop() {
    setText("psi-desktop-context", DATA.psiDesktop.contexto);
    const tb = tbody("psi-desktop-table");
    DATA.psiDesktop.filas.forEach((f) => {
      addRow(tb, [`<span class="cell-strong">${esc(f.metrica)}</span>`, esc(f.valor), esc(f.real), esc(f.meta)],
        f.estado ? `row-${f.estado}` : "");
    });
  }

  /* =========================================================
     2.2 LCP breakdown
     ========================================================= */
  function renderLcp() {
    const tb = tbody("lcp-table");
    DATA.lcpBreakdown.filas.forEach((r) => {
      addRow(tb, [
        `<span class="cell-strong">${esc(r.corrida)}</span>`,
        esc(r.ttfb), esc(r.loadDelay), esc(r.loadDuration), esc(r.renderDelay),
        `<span class="real-good">${esc(r.totalReal)}</span>`,
        esc(r.reportado),
      ]);
    });
    setText("lcp-texto", DATA.lcpBreakdown.texto);
  }

  /* =========================================================
     2.3 Bimodal
     ========================================================= */
  function renderBimodal() {
    const tb = tbody("bimodal-table");
    DATA.bimodal.filas.forEach((r) => {
      addRow(tb, [
        `<span class="cell-strong">${esc(r.estado)}</span>`,
        esc(r.sirve), esc(r.perf), esc(r.peso), esc(r.frecuencia),
      ]);
    });
    setText("bimodal-nota", DATA.bimodal.nota);
  }

  /* =========================================================
     2.4 Causa raíz
     ========================================================= */
  function renderCausaRaiz() {
    const ul = $("#causa-puntos");
    DATA.causaRaiz.puntos.forEach((p) => ul.appendChild(el("li", {}, esc(p))));
    const tb = tbody("opciones-table");
    DATA.causaRaiz.opciones.forEach((o) => {
      const opCell = `<span class="cell-strong">${esc(o.opcion)}</span>${o.recomendada ? `<span class="badge-reco">Recomendada</span>` : ""}`;
      addRow(tb, [opCell, esc(o.que), esc(o.costo), esc(o.arregla)], o.recomendada ? "row-reco" : "");
    });
  }

  /* =========================================================
     2.5 Terceros
     ========================================================= */
  function renderTerceros() { setText("terceros", DATA.terceros); }

  /* =========================================================
     2.6 On-page
     ========================================================= */
  function statusCell(kind, txt) {
    const cls = kind === "ok" ? "status-ok" : "status-bad";
    return `<span class="${cls}">${esc(txt)}</span>`;
  }
  function renderOnPage() {
    setText("onpage-metodologia", DATA.onPageMetodologia);
    const tb = tbody("onpage-table");
    DATA.onPage.forEach((r) => {
      addRow(tb, [
        esc(r.url),
        statusCell(r.titulo, r.tituloTxt),
        `<span class="muted-txt">${esc(r.car)}</span>`,
        statusCell(r.meta, r.metaTxt),
        `<span class="muted-txt">${esc(r.canonica)}</span>`,
      ], r.titulo === "bad" && r.tituloTxt === "404" ? "row-rojo" : "");
    });
    setText("onpage-resumen", DATA.onPageResumen);
  }

  /* =========================================================
     2.7 / 2.8 / 2.9 Tablas simples
     ========================================================= */
  function renderCambios() {
    const tb = tbody("cambios-table");
    DATA.cambios.forEach((c) =>
      addRow(tb, [`<span class="cell-strong">${esc(c.fecha)}</span>`, esc(c.elemento), esc(c.que)]));
  }
  function renderPendientes() {
    const tb = tbody("pendientes-table");
    DATA.pendientes.forEach((p) =>
      addRow(tb, [`<span class="cell-strong">${esc(p.cambio)}</span>`, esc(p.metrica), esc(p.donde), esc(p.plazo)]));
  }
  function renderEntorno() {
    const tb = tbody("entorno-table");
    DATA.entorno.forEach((e) =>
      addRow(tb, [`<span class="cell-strong">${esc(e.elemento)}</span>`, esc(e.valor), esc(e.nota)]));
  }

  /* =========================================================
     2.10 Hipótesis
     ========================================================= */
  function renderHipotesis() {
    const ol = $("#hipotesis");
    DATA.hipotesis.forEach((h) => ol.appendChild(el("li", {}, esc(h))));
  }

  /* =========================================================
     NAVEGACIÓN POR PESTAÑAS (con hash + teclado)
     ========================================================= */
  const TABS = ["ejecutivo", "tecnico"];

  function activateTab(name, { focus = false, updateHash = true } = {}) {
    if (!TABS.includes(name)) name = "ejecutivo";
    TABS.forEach((t) => {
      const tab = document.getElementById(`tab-${t}`);
      const panel = document.getElementById(`panel-${t}`);
      const selected = t === name;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.tabIndex = selected ? 0 : -1;
      panel.hidden = !selected;
      if (selected) {
        panel.classList.remove("panel-enter");
        void panel.offsetWidth;           // reinicia la animación
        panel.classList.add("panel-enter");
      }
    });
    if (focus) document.getElementById(`tab-${name}`).focus();
    if (updateHash && location.hash !== `#${name}`) {
      history.replaceState(null, "", `#${name}`);
    }
  }

  function initTabs() {
    const tabs = $$(".tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => activateTab(tab.dataset.target));
      tab.addEventListener("keydown", (e) => {
        const idx = TABS.indexOf(tab.dataset.target);
        let next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (idx + 1) % TABS.length;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (idx - 1 + TABS.length) % TABS.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = TABS.length - 1;
        if (next !== null) { e.preventDefault(); activateTab(TABS[next], { focus: true }); }
      });
    });
    window.addEventListener("hashchange", () =>
      activateTab(location.hash.replace("#", ""), { updateHash: false }));

    const initial = location.hash.replace("#", "");
    activateTab(TABS.includes(initial) ? initial : "ejecutivo", { updateHash: false });
  }

  /* =========================================================
     BOOT
     ========================================================= */
  function init() {
    renderHeader();
    renderKpis();
    renderHallazgos();
    renderResueltos();
    renderRequerimientos();
    renderCalendario();
    renderAntesDespues();
    renderPsiMobile();
    renderPsiDesktop();
    renderLcp();
    renderBimodal();
    renderCausaRaiz();
    renderTerceros();
    renderOnPage();
    renderCambios();
    renderPendientes();
    renderEntorno();
    renderHipotesis();
    initTabs();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
