/**
 * =============================================================
 *  combinacion.js — Lógica de cálculo de transmisión BMX
 * =============================================================
 *  La base de datos de llantas está en ruedas.js
 * =============================================================
 */

const platos = [31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51];
const cog = [13, 14, 15, 16, 17, 18, 19, 20];

// ─────────────────────────────────────────────────────────────
//  FUNCIÓN PRO: Métricas internacionales de telemetría BMX
// ─────────────────────────────────────────────────────────────
function motorCalculoBMXPro(plato, pinon, mm_llanta, peso_gramos, mm_biela) {
    const como16 = (plato / pinon) * 16;
    const diametroPulgadas = mm_llanta / 25.4;
    const radioRuedaMm = mm_llanta / 2;
    const gearInches    = (plato / pinon) * diametroPulgadas;
    const rolloutMetros = (gearInches * 0.0254) * Math.PI;
    const gainRatio     = (plato / pinon) * (radioRuedaMm / mm_biela);

    let colorAlerta   = "verde";
    let mensajeDureza = "";
    if (gearInches >= 54.0 && gearInches <= 55.6) {
        colorAlerta   = "verde";
        mensajeDureza = "¡Configuración de Campeonato! Tienes el balance perfecto de los Pro: el pisotón inicial será sumamente reactivo para asegurar el holeshot y mantendrás un empuje firme en las rectas sin que se te muera el pedaleo.";
    } else if (gearInches < 54.0) {
        colorAlerta   = "amarillo";
        mensajeDureza = "Marcha muy corta/blanda. Tus primeros dos pedalazos serán ligeros, pero la transmisión se morirá muy rápido. Corres el riesgo de quedarte haciendo spinning en el aire y que te adelanten en la recta.";
    } else {
        colorAlerta   = "rojo";
        mensajeDureza = "Marcha muy larga/dura. Te va a costar empujar la bicicleta en los milisegundos críticos cuando caiga la valla. Si te falta fuerza explosiva, te quedarás encajonado en el grupo.";
    }

    const alertaPeso = (peso_gramos !== null && peso_gramos >= 420)
        ? "¡CRÍTICO! El peso de esta llanta actúa como un ancla en la rueda trasera. Te quitará centésimas vitales en el arranque."
        : "Óptimo. Rueda trasera ligera para aceleración instantánea.";
    
    const pesoColor = (peso_gramos !== null && peso_gramos >= 420) ? "rojo" : "verde";

    return { como16, gearInches, rolloutMetros, gainRatio, colorAlerta, mensajeDureza, alertaPeso, pesoColor };
}

// ─────────────────────────────────────────────────────────────
//  Variables globales y DOM
// ─────────────────────────────────────────────────────────────
let platoActual = 0;
let cogActual = 0;
let ruedaActualPulgadas = 0;
let ruedaActualMm = 0;
let subir = true;
let numeroDiente = 0;

let como16Actual = 0;
let listcomo16aux = [];
let diametroporPlatoDivPiñonActual = 0;
let listadesifuera16TransmisionPorMedidaRueda = [];
let numDientePensado = 0;
let llantasFiltradas = []; // Para guardar el índice original respecto a `ruedas`

const ruedaSelect = document.getElementById('ruedaSelect');
const tipoRuedaSelect = document.getElementById('tipoRueda');

// ─────────────────────────────────────────────────────────────
//  Llenar combobox en 2 pasos
// ─────────────────────────────────────────────────────────────
function filtrarLlantas() {
    ruedaSelect.innerHTML = "";
    llantasFiltradas = [];
    const isoSeleccionado = tipoRuedaSelect.value; // "406", "451", "cruiser"

    // Filtramos las llantas que coinciden con el ISO
    const ruedasValidas = ruedas.map((rueda, index) => ({ rueda, index }))
        .filter(item => String(item.rueda.iso) === isoSeleccionado);

    // Obtenemos marcas únicas y las ordenamos alfabéticamente
    const marcasUnicas = [...new Set(ruedasValidas.map(item => item.rueda.marca.toLowerCase()))].sort();

    // Creamos un grupo (optgroup) por cada marca
    marcasUnicas.forEach(marca => {
        const optGroup = document.createElement('optgroup');
        optGroup.label = marca.charAt(0).toUpperCase() + marca.slice(1);

        // Agregamos las llantas de esta marca al grupo
        const llantasDeMarca = ruedasValidas.filter(item => item.rueda.marca.toLowerCase() === marca);
        
        llantasDeMarca.forEach(item => {
            llantasFiltradas.push(item.index);
            const option = document.createElement('option');
            option.value = item.index;
            const pesoText = item.rueda.peso ? `${item.rueda.peso}g` : 'Peso ¿?';
            const modeloStr = item.rueda.modelo ? `${item.rueda.modelo} ` : '';
            // Se omite el nombre de la marca en el item porque ya está en el grupo
            option.textContent = `${modeloStr}- ${item.rueda.medida} (${item.rueda.mm}mm) | ${pesoText}`;
            optGroup.appendChild(option);
        });

        ruedaSelect.appendChild(optGroup);
    });
}
// Inicializar
filtrarLlantas();

// ─────────────────────────────────────────────────────────────
//  Funciones de cálculo originales
// ─────────────────────────────────────────────────────────────
function calcularPlatoDivPiñonPorDiametro({ ruedaparams: rueda, platoparams: plato, cogParams: cog, isActual: isactual }) {
    let es16 = false;
    let diametroporPlatoDivPiñon = (plato / cog) * rueda;
    if (cog == 16) { es16 = true; }
    if (isactual) { diametroporPlatoDivPiñonActual = diametroporPlatoDivPiñon; }
    return { es16, diametroporPlatoDivPiñon, diametroporPlatoDivPiñonActual, plato, cog, subir, numeroDiente, isactual };
}

function calcularComo16(varcombinacionActual, rueda) {
    if (varcombinacionActual.es16) return varcombinacionActual.plato;
    let baseVal = varcombinacionActual.isactual ? varcombinacionActual.diametroporPlatoDivPiñonActual : varcombinacionActual.diametroporPlatoDivPiñon;
    return (baseVal * 16) / rueda;
}

function calcularTransmisionPensadas(subir, numdiente) {
    numDientePensado = subir ? (parseFloat(como16Actual) + parseFloat(numdiente)) : (parseFloat(como16Actual) - parseFloat(numdiente));
    
    for (let index = 0; index < platos.length; index++) {
        for (let indexCog = 0; indexCog < cog.length; indexCog++) {
            let diametroplatolaux = calcularPlatoDivPiñonPorDiametro({ ruedaparams: ruedaActualPulgadas, platoparams: platos[index], cogParams: cog[indexCog], isActual: false });
            let como16aux = calcularComo16(diametroplatolaux, ruedaActualPulgadas);
            
            if ((como16aux >= como16Actual && como16aux <= numDientePensado) || (como16aux <= como16Actual && como16aux >= numDientePensado)) {
                listcomo16aux.push({ plato: platos[index], cog: cog[indexCog], como16: parseFloat(como16aux).toFixed(2), diferencia: (como16aux - como16Actual).toFixed(2) });
            }
        }
    }
    listcomo16aux.sort((a, b) => a.como16 - b.como16);
}

function calcularTransmisionPorMedidaDeRuedas() {
    ruedas.forEach(function (elem) {
        let engranajePorPulgada = calcularPlatoDivPiñonPorDiametro({ platoparams: platoActual, cogParams: cogActual, ruedaparams: elem.pulgadas, isActual: false });
        let resultadoEngranajePorPulgada = engranajePorPulgada.diametroporPlatoDivPiñon - diametroporPlatoDivPiñonActual;
        let resultadoSiFuera16 = (parseFloat(como16Actual) * (resultadoEngranajePorPulgada / 100)) + parseFloat(como16Actual);
        
        if ((resultadoSiFuera16 >= como16Actual && resultadoSiFuera16 <= numDientePensado) || (resultadoSiFuera16 <= como16Actual && resultadoSiFuera16 >= numDientePensado)) {
            listadesifuera16TransmisionPorMedidaRueda.push({ sies16: resultadoSiFuera16.toFixed(2), aumenta: (resultadoSiFuera16 - como16Actual).toFixed(2), marca: elem.marca, modelo: elem.modelo, medida: elem.medida, mm: elem.mm, pulgada: elem.pulgadas, peso: elem.peso });
        }
    });
    listadesifuera16TransmisionPorMedidaRueda.sort((a, b) => a.sies16 - b.sies16);
}

// ─────────────────────────────────────────────────────────────
//  Reset
// ─────────────────────────────────────────────────────────────
function resetear() {
    listcomo16aux = [];
    listadesifuera16TransmisionPorMedidaRueda = [];
    document.getElementById('combinacionPorPlato').getElementsByTagName('tbody')[0].innerHTML = "";
    document.getElementById('combinacionPorLlanta').getElementsByTagName('tbody')[0].innerHTML = "";
}

// ─────────────────────────────────────────────────────────────
//  Motor principal
// ─────────────────────────────────────────────────────────────
function calcular() {
    resetear();
    
    // Obtener valores de UI
    const indexRueda = ruedaSelect.value;
    if (indexRueda === "") {
        alert("Selecciona una llanta");
        return;
    }
    const llantaSeleccionada = ruedas[indexRueda];
    
    platoActual = parseFloat(document.getElementById('platoActual').value);
    cogActual = parseFloat(document.getElementById('cogActual').value);
    const mmBiela = parseFloat(document.getElementById('mmBiela').value);
    
    ruedaActualPulgadas = llantaSeleccionada.pulgadas;
    ruedaActualMm = llantaSeleccionada.mm;
    subir = document.getElementById('subir').checked;
    numeroDiente = parseFloat(document.getElementById('numeroDiente').value);

    // 1. Cálculos Base 16 para compatibilidad hacia atrás
    let combinacionActual = calcularPlatoDivPiñonPorDiametro({ ruedaparams: ruedaActualPulgadas, platoparams: platoActual, cogParams: cogActual, isActual: true });
    como16Actual = calcularComo16(combinacionActual, ruedaActualPulgadas);
    
    // 2. Cálculos PRO
    const proData = motorCalculoBMXPro(platoActual, cogActual, ruedaActualMm, llantaSeleccionada.peso, mmBiela);
    
    // Render Bloque 2: Tu Mente
    document.getElementById('displayBase16').textContent = parseFloat(proData.como16).toFixed(2);
    
    // Render Bloque 3: Telemetría
    document.getElementById('displayGI').textContent = proData.gearInches.toFixed(2);
    document.getElementById('displayRollout').textContent = proData.rolloutMetros.toFixed(2) + " m";
    document.getElementById('displayGain').textContent = proData.gainRatio.toFixed(2);
    
    // Render Bloque 4: Entrenador Inteligente
    const coachCard = document.getElementById('coachCard');
    coachCard.className = "card coach-card " + "coach-status-" + proData.colorAlerta;
    document.getElementById('coachMessage').textContent = proData.mensajeDureza;
    
    const weightAlert = document.getElementById('weightAlert');
    weightAlert.textContent = proData.alertaPeso;
    weightAlert.className = "weight-alert " + proData.pesoColor;

    // Calcular y mostrar tablas adicionales
    document.getElementById('tablasSection').classList.remove('hidden');
    calcularTransmisionPensadas(subir, numeroDiente);
    calcularTransmisionPorMedidaDeRuedas();
    llenartablacombinacionPorPlato();
    llenartablacombinacionPorLlanta();
}

// ─────────────────────────────────────────────────────────────
//  Funciones de renderizado de tablas
// ─────────────────────────────────────────────────────────────
function llenartablacombinacionPorPlato() {
    const tbody = document.getElementById('combinacionPorPlato').getElementsByTagName('tbody')[0];
    listcomo16aux.forEach(item => {
        const row = tbody.insertRow();
        row.insertCell().textContent = item.como16;
        row.insertCell().textContent = item.diferencia;
        row.insertCell().textContent = item.plato;
        row.insertCell().textContent = item.cog;
    });
}

function llenartablacombinacionPorLlanta() {
    const tbody = document.getElementById('combinacionPorLlanta').getElementsByTagName('tbody')[0];
    listadesifuera16TransmisionPorMedidaRueda.forEach(item => {
        const row = tbody.insertRow();
        row.insertCell().textContent = item.sies16;
        row.insertCell().textContent = item.aumenta;
        row.insertCell().textContent = item.marca;
        row.insertCell().textContent = item.modelo || '-';
        row.insertCell().textContent = item.medida;
        row.insertCell().textContent = item.mm;
        row.insertCell().textContent = item.pulgada;
        row.insertCell().textContent = item.peso || '-';
    });
}
