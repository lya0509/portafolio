/**
 * Micro-simuladores interactivos (datos 100% sintéticos) para los 4 Case Studies privados.
 * Sin librerías externas, CLS = 0, soporte ES/EN y navegación por teclado (trapFocus compatible).
 */
(function () {
  function lang() {
    return window.i18n && window.i18n.currentLang === "en" ? "en" : "es";
  }

  function txt(es, en) {
    return lang() === "en" ? en : es;
  }

  function renderDemoCondominio(container) {
    container.innerHTML = `
      <div class="cs-demo-badge">${txt("Demo interactiva (datos ficticios)", "Interactive demo (synthetic data)")}</div>
      <div class="cs-demo-row">
        <label class="cs-demo-field">
          <span>${txt("Gasto común ($)", "Common expense ($)")}</span>
          <input type="number" id="demoCondoTotal" class="cs-demo-input" value="1200" min="100" step="50" />
        </label>
        <label class="cs-demo-field">
          <span>${txt("Unidad (alícuota)", "Unit (share %)")}</span>
          <select id="demoCondoUnit" class="cs-demo-input">
            <option value="0.042">Apto 1-A · 4.2%</option>
            <option value="0.055">Apto 2-B · 5.5%</option>
            <option value="0.078">Local 01 · 7.8%</option>
          </select>
        </label>
      </div>
      <div class="cs-demo-output" id="demoCondoOut" aria-live="polite"></div>
    `;
    const totalEl = container.querySelector("#demoCondoTotal");
    const unitEl = container.querySelector("#demoCondoUnit");
    const outEl = container.querySelector("#demoCondoOut");
    function update() {
      const total = Math.max(0, Number(totalEl.value) || 0);
      const pct = Number(unitEl.value) || 0;
      const quota = (total * pct).toFixed(2);
      const unitLabel = unitEl.options[unitEl.selectedIndex].text.split("·")[0].trim();
      outEl.textContent = txt(
        `${unitLabel} → Cuota calculada: $${quota} USD · Estado: Pendiente de emisión PDF`,
        `${unitLabel} → Calculated fee: $${quota} USD · Status: Ready for PDF receipt`
      );
    }
    totalEl.addEventListener("input", update);
    unitEl.addEventListener("change", update);
    update();
  }

  function renderDemoYV(container) {
    container.innerHTML = `
      <div class="cs-demo-badge">${txt("Demo interactiva (datos ficticios)", "Interactive demo (synthetic data)")}</div>
      <div class="cs-demo-row">
        <label class="cs-demo-field">
          <span>${txt("Código proyecto mock", "Mock project code")}</span>
          <select id="demoYvProj" class="cs-demo-input">
            <option value="PRJ-DEMO-01">PRJ-DEMO-01</option>
            <option value="PRJ-DEMO-02">PRJ-DEMO-02</option>
          </select>
        </label>
        <label class="cs-demo-field">
          <span>${txt("Horas imputadas", "Logged hours")}</span>
          <input type="number" id="demoYvHours" class="cs-demo-input" value="8" min="1" max="12" step="0.5" />
        </label>
      </div>
      <pre class="cs-demo-code" id="demoYvOut" aria-live="polite"></pre>
    `;
    const projEl = container.querySelector("#demoYvProj");
    const hoursEl = container.querySelector("#demoYvHours");
    const outEl = container.querySelector("#demoYvOut");
    function update() {
      const hrs = Math.min(24, Math.max(0.5, Number(hoursEl.value) || 0));
      const payload = {
        gateway: "SAP-MOCK-V1",
        project_code: projEl.value,
        hours: hrs,
        status: "VALIDATED",
        dry_run: true
      };
      outEl.textContent = JSON.stringify(payload, null, 2);
    }
    projEl.addEventListener("change", update);
    hoursEl.addEventListener("input", update);
    update();
  }

  function renderDemoScoutPlan(container) {
    const sampleBranches = [
      { branch: "Manada", area: "Creatividad", count: 14200 },
      { branch: "Tropa", area: "Naturaleza", count: 19800 },
      { branch: "Clan", area: "Servicio", count: 11400 },
      { branch: "Caminantes", area: "Carácter", count: 9600 }
    ];
    container.innerHTML = `
      <div class="cs-demo-badge">${txt("Demo interactiva (datos ficticios)", "Interactive demo (synthetic data)")}</div>
      <div class="cs-demo-row">
        <label class="cs-demo-field">
          <span>${txt("Filtrar rama (muestra sintética)", "Filter branch (synthetic sample)")}</span>
          <select id="demoScoutBranch" class="cs-demo-input">
            <option value="ALL">${txt("Todas (55,000 simulados)", "All (55,000 simulated)")}</option>
            ${sampleBranches.map((b) => `<option value="${b.branch}">${b.branch} · ${b.area}</option>`).join("")}
          </select>
        </label>
      </div>
      <div class="cs-demo-output" id="demoScoutOut" aria-live="polite"></div>
    `;
    const selEl = container.querySelector("#demoScoutBranch");
    const outEl = container.querySelector("#demoScoutOut");
    function update() {
      const val = selEl.value;
      if (val === "ALL") {
        const sum = sampleBranches.reduce((a, b) => a + b.count, 0).toLocaleString("en-US");
        outEl.textContent = txt(
          `Resultado indexado: ${sum} registros · 4 ramas · Consulta simulada < 12ms`,
          `Indexed result: ${sum} records · 4 branches · Simulated query < 12ms`
        );
      } else {
        const found = sampleBranches.find((b) => b.branch === val);
        outEl.textContent = txt(
          `Rama ${found.branch} (${found.area}): ${found.count.toLocaleString("en-US")} registros simulados`,
          `Branch ${found.branch} (${found.area}): ${found.count.toLocaleString("en-US")} simulated records`
        );
      }
    }
    selEl.addEventListener("change", update);
    update();
  }

  function renderDemoRunner(container) {
    let checkedIn = 128;
    container.innerHTML = `
      <div class="cs-demo-badge">${txt("Demo interactiva (datos ficticios)", "Interactive demo (synthetic data)")}</div>
      <div class="cs-demo-row" style="align-items:center;">
        <button type="button" class="hud-btn hud-btn-outline cs-demo-btn" id="demoRunnerScanBtn">
          ${txt("Simular check-in QR", "Simulate QR check-in")}
        </button>
        <span class="cs-demo-pill" id="demoRunnerBadge">OK</span>
      </div>
      <div class="cs-demo-output" id="demoRunnerOut" aria-live="polite"></div>
    `;
    const btn = container.querySelector("#demoRunnerScanBtn");
    const outEl = container.querySelector("#demoRunnerOut");
    const badge = container.querySelector("#demoRunnerBadge");
    function render(lastCode) {
      outEl.textContent = txt(
        `Acreditados (simulados): ${checkedIn} · Último dorsal: ${lastCode}`,
        `Checked-in (simulated): ${checkedIn} · Last bib: ${lastCode}`
      );
    }
    btn.addEventListener("click", () => {
      checkedIn += 1;
      const code = `RUN-${String(checkedIn).padStart(4, "0")}`;
      badge.textContent = "SYNC";
      render(code);
    });
    render("RUN-0128");
  }

  window.renderCaseStudyDemo = function (projectId, container) {
    if (!container) return;
    if (projectId === "condominio-parcela28") {
      container.style.display = "block";
      renderDemoCondominio(container);
    } else if (projectId === "yv-control-horas") {
      container.style.display = "block";
      renderDemoYV(container);
    } else if (projectId === "plan-progresivo-scout") {
      container.style.display = "block";
      renderDemoScoutPlan(container);
    } else if (projectId === "runner-scout-2026") {
      container.style.display = "block";
      renderDemoRunner(container);
    } else {
      container.style.display = "none";
      container.innerHTML = "";
    }
  };
})();
