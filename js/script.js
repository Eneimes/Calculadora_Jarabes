  // =======================================================
  // CATÁLOGO DE PRODUCTOS OFICIAL DE LA V9 CON COLORES FIJOS
  // =======================================================
  const catalogo = {
    "CC TRADICIONAL": {
      formats: ["237 (30)", "350 (30)", "400 (12)"],
      litersByFormat: {"237 (30)": 1.10, "350 (30)": 1.63, "400 (12)": 0.74},
      factors: { concentrado: 300, azucar: 203.2, kit: 8, codigo: "30104547" },
      color: "#d12421"
    },
    "CC EINSTEIN": {
      formats: ["1000 (12)", "1500 (12)", "1750 (12)", "2000 (9)", "2250 (8)", "3000 (6)"],
      litersByFormat: {"1000 (12)": 1.861432, "1500 (12)": 2.792147, "1750 (12)": 3.257505, "2000 (9)": 2.792147, "2250 (8)": 2.792147, "3000 (6)": 2.792147},
      factors: { concentrado: 300, azucar: 142.26, kit: 8, codigo: "30109751" },
      color: "#000000"
    },
    "CC ZERO": {
      formats: ["400 (12)", "1500 (12)", "1750 (12)"],
      litersByFormat: {"400 (12)": 0.74, "1500 (12)": 2.792147, "1750 (12)": 3.257505},
      factors: { concentrado: 304.7, azucar: 0, kit: 16, codigo: "30112305" },
      color: "#494949"
    },
    "QUATRO": {
      formats: ["237 (30)", "400(12)", "1000 (12)", "1500 (12)", "2000 (9)"],
      litersByFormat: {"237 (30)": 1.10, "400(12)": 0.76, "1000 (12)": 1.913875598, "1500 (12)": 2.86, "2000 (9)": 2.86},
      factors: { concentrado: 319.16, azucar: 98, kit: 10, codigo: "30116061" },
      color: "#E5C100"
    },
    "GINGER ALE": {
      formats: ["1500 (12)"],
      litersByFormat: {"1500 (12)": 3.57},
      factors: { concentrado: 400.1, azucar: 148, kit: 5, codigo: "30112281" },
      color: "#16a34a"
    },
    "SCHWEPPES": {
      formats: ["1500 (12)"],
      litersByFormat: {"1500 (12)": 3.31},
      factors: { concentrado: 370.4, azucar: 0, kit: 8, codigo: "30104607" },
      color: "#b0b3b8"
    },
    "BRISA MANZANA": {
      formats: ["280 (24)", "600 (6)", "1500 (12)"],
      litersByFormat: {"280 (24)": 1.244444444, "600 (6)": 0.666666667, "1500 (12)": 3.333333333},
      factors: { concentrado: 370.37, azucar: 0, kit: 12, codigo: "30117326" },
      color: "#dc2626"
    },
    "BRISA MARACUYA": {
      formats: ["280 (24)", "600 (6)", "1500 (12)"],
      litersByFormat: {"280 (24)": 1.244444444, "600 (6)": 0.666666667, "1500 (12)": 3.333333333},
      factors: { concentrado: 370.4, azucar: 0, kit: 12, codigo: "30117325" },
      color: "#f59e0b"
    },
    "BRISA LIMON": {
      formats: ["280 (24)", "600 (6)"],
      litersByFormat: {"280 (24)": 1.244444444, "600 (6)": 0.666666667},
      factors: { concentrado: 370.4, azucar: 0, kit: 4, codigo: "30112555" },
      color: "#22c55e"
    },
    "KOLA ROMAN": {
      formats: ["400 (12)", "1500 (12)"],
      litersByFormat: {"400 (12)": 0.90, "1500 (12)": 3.377110694},
      factors: { concentrado: 375, azucar: 165, kit: 4, codigo: "33101175" },
      color: "#b91c1c"
    },
    "CITRUS": {
      formats: ["400 (12)", "1500 (12)"],
      litersByFormat: {"400 (12)": 0.96, "1500 (12)": 3.6},
      factors: { concentrado: 368.06, azucar: 80, kit: 10, codigo: "30104459" },
      color: "#ea580c"
    },
    "SPRITE": {
      formats: ["400 (12)", "1500 (12)"],
      litersByFormat: {"400 (12)": 0.76, "1500 (12)": 2.85},
      factors: { concentrado: 312.6, azucar: 98, kit: 5, codigo: "30112934" },
      color: "#10b981"
    }
  };

  const TANQUES_CAPACIDAD = { "1": 19500, "3": 17000, "4": 17000, "5": 12000, "6": 12000, "7": 4500, "8": 4500, "9": 4500, "10": 33000, "11": 33000 };

  let registros = [];
  let asignacionesTanques = [];
  let idRegistroEnEdicion = null;

  // CORRECCIÓN CENTRAL: Se asegura que se ejecute la carga de productos al iniciar el DOM
  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById('fechaFiltro').value = new Date().toISOString().split('T')[0];
    inicializarSelectProductos();
    renderizarTodo();
  });

  function inicializarSelectProductos() {
    const select = document.getElementById("producto");
    select.innerHTML = '<option value="">-- Seleccionar --</option>'; // Limpiar opciones por defecto
    Object.keys(catalogo).forEach(p => {
      select.innerHTML += `<option value="${p}">${p}</option>`;
    });
  }

  function cargarFormatosDinamicos() {
    const prod = document.getElementById("producto").value;
    const selectTam = document.getElementById("tamano");
    if(!prod) {
      selectTam.innerHTML = '<option value="">-- Seleccionar Producto Primero --</option>';
      selectTam.disabled = true;
      return;
    }
    selectTam.innerHTML = '<option value="">-- Seleccionar --</option>';
    catalogo[prod].formats.forEach(f => {
      selectTam.innerHTML += `<option value="${f}">${f}</option>`;
    });
    selectTam.disabled = false;
  }

  function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-button').forEach(el => el.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    if(tabId === 'tab-calculos') document.getElementById('tab-btn-calculos').classList.add('active');
    if(tabId === 'tab-tanques') document.getElementById('tab-btn-tanques').classList.add('active');
  }

  function procesarFormulario() {
    if (idRegistroEnEdicion !== null) actualizarRegistro();
    else agregarRegistro();
  }

  // =======================================================
  // IMPLEMENTACIÓN DE LA LÓGICA DE CÁLCULO EXACTA DE LA V9
  // =======================================================
  function ejecutarCalculosBase(prod, format, cajas) {
    const item = catalogo[prod];
    const litrosJarabe = cajas * item.litersByFormat[format];
    const udc = litrosJarabe / item.factors.concentrado;
    const kits = udc / item.factors.kit;
    const kgAzucar = udc * item.factors.azucar;
    return { litrosJarabe, udc, kits, kgAzucar };
  }

  function agregarRegistro() {
    const prod = document.getElementById("producto").value;
    const tam = document.getElementById("tamano").value;
    const cajas = parseInt(document.getElementById("cajas").value);
    const lin = document.getElementById("linea").value;
    const errorEl = document.getElementById("error-msg");

    if(!prod || !tam || !cajas || !lin) {
      errorEl.style.display = "block";
      return;
    }
    errorEl.style.display = "none";

    const res = ejecutarCalculosBase(prod, tam, cajas);
    registros.push({
      id: Date.now() + Math.random(),
      linea: lin,
      producto: prod,
      tamano: tam,
      cajas,
      litrosJarabe: res.litrosJarabe,
      udc: res.udc,
      kits: res.kits,
      kgAzucar: res.kgAzucar
    });

    limpiarCamposFormulario();
    renderizarTodo();
  }

  function iniciarEdicion(id) {
    const r = registros.find(reg => reg.id === id);
    if (!r) return;
    idRegistroEnEdicion = id;

    document.getElementById("producto").value = r.producto;
    cargarFormatosDinamicos();
    document.getElementById("tamano").value = r.tamano;
    document.getElementById("cajas").value = r.cajas;
    document.getElementById("linea").value = r.linea;

    const btn = document.getElementById("btn-guardar-principal");
    btn.textContent = "💾 Actualizar Cálculo";
    btn.className = "btn-update";
    document.getElementById("btn-cancelar-edicion").style.display = "inline-flex";

    renderTabla();
  }

  function actualizarRegistro() {
    const prod = document.getElementById("producto").value;
    const tam = document.getElementById("tamano").value;
    const cajas = parseInt(document.getElementById("cajas").value);
    const lin = document.getElementById("linea").value;

    if(!prod || !tam || !cajas || !lin) {
      document.getElementById("error-msg").style.display = "block";
      return;
    }
    document.getElementById("error-msg").style.display = "none";

    const idx = registros.findIndex(r => r.id === idRegistroEnEdicion);
    if (idx !== -1) {
      const productoOriginal = registros[idx].producto;
      const res = ejecutarCalculosBase(prod, tam, cajas);
      
      registros[idx] = {
        id: idRegistroEnEdicion,
        linea: lin,
        producto: prod,
        tamano: tam,
        cajas,
        litrosJarabe: res.litrosJarabe,
        udc: res.udc,
        kits: res.kits,
        kgAzucar: res.kgAzucar
      };

      limpiarTanquesPorProducto(productoOriginal);
      if (productoOriginal !== prod) limpiarTanquesPorProducto(prod);
    }
    cancelarEdicion();
    renderizarTodo();
  }

  function cancelarEdicion() {
    idRegistroEnEdicion = null;
    limpiarCamposFormulario();
    const btn = document.getElementById("btn-guardar-principal");
    btn.textContent = "➕ Calcular";
    btn.className = "btn-primary";
    document.getElementById("btn-cancelar-edicion").style.display = "none";
    renderTabla();
  }

  function eliminarRegistro(id) {
    const r = registros.find(reg => reg.id === id);
    if (r) limpiarTanquesPorProducto(r.producto);
    if (idRegistroEnEdicion === id) cancelarEdicion();
    registros = registros.filter(reg => reg.id !== id);
    renderizarTodo();
  }

  function limpiarCamposFormulario() {
    document.getElementById("producto").value = "";
    document.getElementById("tamano").innerHTML = '<option value="">-- Seleccionar Producto Primero --</option>';
    document.getElementById("tamano").disabled = true;
    document.getElementById("cajas").value = "";
    document.getElementById("linea").value = "";
  }

  function limpiarTanquesPorProducto(prod) {
    asignacionesTanques = asignacionesTanques.filter(a => a.producto !== prod);
  }

  // =======================================================
  // LÓGICA DE SALDOS DINÁMICOS Y COINCIDENCIA DE PRODUCTOS
  // =======================================================
  function calcularTotalesPorProducto() {
    const resumen = {};
    Object.keys(catalogo).forEach(p => {
      resumen[p] = { requerido: 0, preparado: 0, saldo: 0, codigo: catalogo[p].factors.codigo };
    });
    registros.forEach(r => {
      if (resumen[r.producto]) resumen[r.producto].requerido += r.litrosJarabe;
    });
    asignacionesTanques.forEach(a => {
      if (resumen[a.producto]) resumen[a.producto].preparado += a.litros;
    });
    Object.keys(resumen).forEach(p => {
      resumen[p].saldo = resumen[p].requerido - resumen[p].preparado;
    });
    return resumen;
  }

  function actualizarSaldoDisponibleLabel() {
    const prod = document.getElementById("tanque-producto").value;
    const label = document.getElementById("label-tanque-litros");
    if (!prod) {
      label.innerHTML = "Litros a Cargar";
      return;
    }
    const resumen = calcularTotalesPorProducto();
    const saldo = resumen[prod].saldo;
    label.innerHTML = `Litros a Cargar <span style="color:var(--primary); font-weight:bold; font-size:11px;">(Pendiente: ${Math.max(0, saldo).toLocaleString('es-CO', {maximumFractionDigits:2})} L)</span>`;
  }

  function cargarMaxSaldoPendiente() {
    const prod = document.getElementById("tanque-producto").value;
    if (!prod) {
      alert("Por favor seleccione primero un producto disponible.");
      return;
    }
    const resumen = calcularTotalesPorProducto();
    const saldo = resumen[prod].saldo;
    document.getElementById("tanque-litros").value = saldo > 0 ? Math.round(saldo) : 0;
  }

  function actualizarSelectTanquesDisponibles() {
    const selectTanqueProd = document.getElementById("tanque-producto");
    const prodSeleccionadoActualmente = selectTanqueProd.value;
    selectTanqueProd.innerHTML = '<option value="">-- Seleccionar --</option>';

    const resumen = calcularTotalesPorProducto();
    let productosConDemanda = Object.keys(resumen).filter(p => resumen[p].requerido > 0 || resumen[p].preparado > 0);

    if (productosConDemanda.length === 0) {
      selectTanqueProd.innerHTML = '<option value="">-- No hay productos en cola --</option>';
      return;
    }

    productosConDemanda.forEach(p => {
      selectTanqueProd.innerHTML += `<option value="${p}">${p}</option>`;
    });

    if (productosConDemanda.includes(prodSeleccionadoActualmente)) {
      selectTanqueProd.value = prodSeleccionadoActualmente;
    }
    actualizarSaldoDisponibleLabel();
  }

  function asignarTanque() {
    const turno = document.getElementById("tanque-turno").value;
    const prod = document.getElementById("tanque-producto").value;
    const tankId = document.getElementById("tanque-seleccion").value;
    const litros = parseFloat(document.getElementById("tanque-litros").value);
    const errEl = document.getElementById("tanques-error-msg");

    if (!prod || !tankId || isNaN(litros)) {
      errEl.textContent = "Por favor complete todos los campos de asignación.";
      errEl.style.display = "block";
      return;
    }
    errEl.style.display = "none";

    const capMax = TANQUES_CAPACIDAD[tankId];
    if (litros > capMax) {
      errEl.textContent = `Error: El volumen ingresado supera la capacidad máxima del Tanque ${tankId} (${capMax.toLocaleString()} L).`;
      errEl.style.display = "block";
      return;
    }

    asignacionesTanques.push({
      id: Date.now(),
      turno,
      producto: prod,
      tanque: tankId,
      litros
    });

    document.getElementById("tanque-litros").value = "";
    renderizarTodo();
  }

  function eliminarAsignacionTanque(id) {
    asignacionesTanques = asignacionesTanques.filter(a => a.id !== id);
    renderizarTodo();
  }

  // =======================================================
  // RENDERS Y INTERFAZ DE USUARIO
  // =======================================================
  function renderizarTodo() {
    renderTabla();
    actualizarSelectTanquesDisponibles();
    renderResumenProductosYGlobal();
    renderTanquesPlanta();
  }

  function renderResumenProductosYGlobal() {
    const resumen = calcularTotalesPorProducto();
    const grid = document.getElementById("products-summary-grid");
    grid.innerHTML = "";

    let totalAzucarGlobal = 0;
    registros.forEach(r => totalAzucarGlobal += r.kgAzucar);
    document.getElementById("total-azucar-global").textContent = totalAzucarGlobal.toLocaleString('es-CO', {minimumFractionDigits:2, maximumFractionDigits:2}) + " Kg";

    Object.keys(resumen).forEach(p => {
      const data = resumen[p];
      if (data.requerido === 0 && data.preparado === 0) return;

      const card = document.createElement("div");
      card.className = "product-card";
      card.style.borderTop = `4px solid ${catalogo[p].color || 'var(--accent)'}`;

      card.innerHTML = `
        <h3>${p}</h3>
        <div class="stat"><span class="stat-label">Total Requerido:</span><span class="stat-value" style="color:var(--accent);">${data.requerido.toLocaleString('es-CO', {maximumFractionDigits:2})} L</span></div>
        <div class="stat"><span class="stat-label">Total Preparado:</span><span class="stat-value" style="color:var(--success);">${data.preparado.toLocaleString('es-CO', {maximumFractionDigits:2})} L</span></div>
        <div class="stat"><span class="stat-label">Saldo Pendiente:</span><span class="stat-value" style="color:${data.saldo > 0 ? 'var(--primary)' : 'var(--text-muted)'};">${data.saldo.toLocaleString('es-CO', {maximumFractionDigits:2})} L</span></div>
        <div class="codigo"><span>CÓDIGO SAP:</span><span>${data.codigo}</span></div>
      `;
      grid.appendChild(card);
    });
  }

  function renderTabla() {
    const tbody = document.getElementById("tabla-body");
    tbody.innerHTML = "";

    if (registros.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" class="empty-table"><span class="empty-icon">📦</span>No hay datos ingresados. Los cálculos aparecerán aquí.</td></tr>`;
      return;
    }

    const registrosPorLinea = { "1": [], "2": [], "3": [] };
    registros.forEach(r => { if(registrosPorLinea[r.linea]) registrosPorLinea[r.linea].push(r); });

    Object.keys(registrosPorLinea).forEach(lin => {
      const lista = registrosPorLinea[lin];
      if (lista.length === 0) return;

      const headerTr = document.createElement("tr");
      headerTr.className = `line-group-header linea-${lin}`;
      headerTr.innerHTML = `<td colspan="8">LÍNEA ${lin}</td>`;
      tbody.appendChild(headerTr);

      let subtotalCajas = 0, subtotalJarabe = 0, subtotalKits = 0, subtotalAzucar = 0;

      lista.forEach(r => {
        subtotalCajas += r.cajas;
        subtotalJarabe += r.litrosJarabe;
        subtotalKits += r.kits;
        subtotalAzucar += r.kgAzucar;

        const tr = document.createElement("tr");
        if (idRegistroEnEdicion === r.id) tr.className = "row-editing";

        tr.innerHTML = `
          <td></td>
          <td style="font-weight:700; color:${catalogo[r.producto].color || 'inherit'}">${r.producto}</td>
          <td>${r.tamano}</td>
          <td style="font-family:monospace; font-weight:600;">${r.cajas.toLocaleString()}</td>
          <td style="font-family:monospace;">${r.litrosJarabe.toLocaleString('es-CO', {maximumFractionDigits:2})} L</td>
          <td style="font-family:monospace;">${r.kits.toFixed(2)}</td>
          <td style="font-family:monospace;">${r.kgAzucar.toLocaleString('es-CO', {maximumFractionDigits:2})}</td>
          <td>
            <button class="btn-ghost" style="padding:4px 8px; font-size:11px;" onclick="iniciarEdicion(${r.id})">✏️</button>
            <button class="btn-ghost" style="padding:4px 8px; font-size:11px; color:var(--primary);" onclick="eliminarRegistro(${r.id})">🗑️</button>
          </td>
        `;
        tbody.appendChild(tr);
      });

      const subtotalTr = document.createElement("tr");
      subtotalTr.className = `line-subtotal linea-${lin}`;
      subtotalTr.innerHTML = `
        <td></td>
        <td colspan="2">Subtotal Línea ${lin}</td>
        <td style="font-family:monospace;">${subtotalCajas.toLocaleString()}</td>
        <td style="font-family:monospace;">${subtotalJarabe.toLocaleString('es-CO', {maximumFractionDigits:2})} L</td>
        <td style="font-family:monospace;">${subtotalKits.toFixed(2)}</td>
        <td style="font-family:monospace;">${subtotalAzucar.toLocaleString('es-CO', {maximumFractionDigits:2})}</td>
        <td></td>
      `;
      tbody.appendChild(subtotalTr);
    });
  }

  function renderTanquesPlanta() {
    const turnos = ["1", "2", "3"];
    turnos.forEach(tId => {
      const grid = document.getElementById(`grid-tanques-turno-${tId}`);
      grid.innerHTML = "";

      const asignacionesDelTurno = asignacionesTanques.filter(a => a.turno === tId);

      if (asignacionesDelTurno.length > 0) {
        asignacionesDelTurno.forEach(a => {
          const capMax = TANQUES_CAPACIDAD[a.tanque];
          const porcentaje = Math.min(100, Math.max(0, (a.litros / capMax) * 100));
          const tankColor = catalogo[a.producto]?.color || '#1a1a2e';

          const card = document.createElement("div");
          card.className = "tank-card-industrial";
          card.style.borderColor = tankColor;

          card.innerHTML = `
            <div class="tank-header">TANQUE ${a.tanque}</div>
            <div class="tank-body">
              <span class="tank-product-name" style="color:${tankColor};">${a.producto}</span>
              <span class="tank-volume-value" style="color:${tankColor};">${a.litros.toLocaleString('es-CO')} L</span>
              <div style="font-size:11px; color:var(--text-secondary); font-weight:600;">Ocupación: ${porcentaje.toFixed(1)}%</div>
              <div style="width:100%; background:#e9ecef; height:8px; border-radius:4px; overflow:hidden; margin-top:2px;">
                <div style="width:${porcentaje}%; background:${tankColor}; height:100%;"></div>
              </div>
              <button class="btn-ghost" style="padding:2px 8px; font-size:11px; margin-top:6px; color:var(--primary);" onclick="eliminarAsignacionTanque(${a.id})">🗑️ Retirar</button>
            </div>
          `;
          grid.appendChild(card);
        });
      } else {
        grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; color:var(--text-muted); font-size:12px; padding:10px;">No hay asignaciones para este turno.</div>`;
      }
    });
  }

  function exportarPDF() {
    document.getElementById('tab-calculos').style.display = 'block';
    document.getElementById('tab-tanques').style.display = 'block';

    html2canvas(document.getElementById("exportArea"), { scale: 2, backgroundColor: '#ffffff' }).then(canvas => {
      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const pdf = new jspdf.jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`Reporte_Plan_Produccion_${document.getElementById("fechaFiltro").value}.pdf`);

      const activeTabButton = document.querySelector('.tab-button.active');
      if (activeTabButton) {
        if (activeTabButton.id === 'tab-btn-calculos') switchTab('tab-calculos');
        else switchTab('tab-tanques');
      }
    });
  }

  function abrirModalLimpiar() { document.getElementById("confirmModal").classList.add("active"); }
  function cerrarModalLimpiar() { document.getElementById("confirmModal").classList.remove("active"); }

  function limpiarTodo() {
    registros = [];
    asignacionesTanques = [];
    idRegistroEnEdicion = null;
    cancelarEdicion();
    renderizarTodo();
    cerrarModalLimpiar();
  }
