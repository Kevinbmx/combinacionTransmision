const ruedas = [
    {
        marca: "tioga",
        modelo: "powerblock",
        medida: "20 x 1,4",
        mm: 428,
        pulgadas: 16.85,
        peso: 295
    },
    {
        marca: "tioga",
        modelo: "powerblock",
        medida: "20 x 1,6",
        mm: 495,
        pulgadas: 19.45,
        peso: 240
    },
    {
        marca: "tioga",
        modelo: "fastr-x",
        medida: "20 x 1,6",
        mm: 494,
        pulgadas: 19.41,
        peso: 325
    },
    {
        marca: "tioga",
        modelo: "fastr react",
        medida: "20 x 1,6",
        mm: 494,
        pulgadas: 19.41,
        peso: 280
    },
    {
        marca: "alineation",
        modelo: "r1",
        medida: "20 x 1,6",
        mm: 498,
        pulgadas: 19.57,
        peso: 255
    },
    {
        marca: "tioga",
        modelo: "powerblock",
        medida: "os 20x1.6",
        mm: 534,
        pulgadas: 20.99,
        peso: 348
    },
    {
        marca: "vee rubber",
        modelo: "speedter",
        medida: "20 x 1,6",
        mm: 496,
        pulgadas: 19.49,
        peso: 430
    },
    {
        marca: "box",
        modelo: null,
        medida: "20 x 1.5",
        mm: 492,
        pulgadas: 19.34,
        peso: null
    },
    {
        marca: "tioga",
        modelo: "powerblock",
        medida: "20 x 1,75",
        mm: 506,
        pulgadas: 19.89,
        peso: 310
    },
    {
        marca: "tioga",
        modelo: "fastr-x",
        medida: "20 x 1,75",
        mm: 507,
        pulgadas: 19.93,
        peso: 335
    },
    {
        marca: "tioga",
        modelo: "fastr react",
        medida: "20 x 1,75",
        mm: 507,
        pulgadas: 19.93,
        peso: 300
    },
    {
        marca: "alineation",
        modelo: "r2",
        medida: "20 x 1,75",
        mm: 505,
        pulgadas: 19.85,
        peso: 340
    },
    {
        marca: "maxxis",
        modelo: "torch",
        medida: "20 x 1,75",
        mm: 491,
        pulgadas: 19.30,
        peso: 380
    },
    {
        marca: "intense",
        modelo: "mk2",
        medida: "20 x 1.75",
        mm: 490,
        pulgadas: 19.26,
        peso: 395
    },
    {
        marca: "box ",
        modelo: null,
        medida: "20 x 1,75",
        mm: 498,
        pulgadas: 19.57,
        peso: null
    },
    // {
    //     marca: "kenda",
    //     modelo: "kompact",
    //     medida: "20 x 1,75",
    //     mm: 491,
    //     pulgadas: 19.30,
    //     peso: null
    // },
    // {
    //     marca: "tioga",
    //     modelo: "powerblock",
    //     medida: "os 20 x 1.85",
    //     mm: 548,
    //     pulgadas: 21.54,
    //     peso: null
    // },
    {
        marca: "tioga",
        modelo: "powerblock",
        medida: "20 x 1,95",
        mm: 515,
        pulgadas: 20.24,
        peso: 380
    },
    // {
    //     marca: "tioga",
    //     modelo: "fastr-x",
    //     medida: "20 x 1,95",
    //     mm: 515,
    //     pulgadas: 20.24,
    //     peso: 385
    // },
    // {
    //     marca: "alineation",
    //     modelo: "f1",
    //     medida: "20 x 1,95",
    //     mm: 512,
    //     pulgadas: 20.12,
    //     peso: 350
    // },
    {
        marca: "kenda",
        modelo: "kompact",
        medida: "20 x 1,95",
        mm: 500,
        pulgadas: 19.65,
        peso: 455
    },
    // {
    //     marca: "box",
    //     modelo: null,
    //     medida: "20 x1.9",
    //     mm: 509,
    //     pulgadas: 20.00,
    //     "peso": null
    // },
    {
        marca: "Goodyear ",
        modelo: null,
        medida: "20 x 2.0",
        mm: 500,
        pulgadas: 19.65,
        peso: 650
    },
    {
        marca: "arisun",
        modelo: "xlr8",
        medida: "20 x 2.2",
        mm: 517,
        pulgadas: 20.32,
        peso: 470
    },
    {
        marca: "tioga",
        modelo: "powerblock",
        medida: "24 x 1.6",
        mm: 600,
        pulgadas: 23.58,
        peso: 470
    },
    {
        marca: "tioga",
        modelo: "powerblock",
        medida: "24 x 1.75",
        mm: 610,
        pulgadas: 23.97,
        peso: 470
    },
    {
        marca: "tioga",
        modelo: "powerblock",
        medida: "24 x 2.1",
        mm: 624,
        pulgadas: 24.52,
        peso: 470
    },
    {
        marca: "box",
        modelo: null,
        medida: "20 x 1-1/8",
        mm: 508,
        pulgadas: 19.96,
        peso: null
    },
    {
        marca: "tioga",
        modelo: "powerblock",
        medida: "20 x 1-1/8",
        mm: 518,
        pulgadas: 20.36,
        peso: 470
    },
    {
        marca: "box",
        modelo: null,
        medida: "20 x 1-3/8",
        mm: 508,
        pulgadas: 19.96,
        peso: null
    },
    {
        marca: "tioga",
        modelo: "powerblock",
        medida: "20 x 1-3/8",
        mm: 531,
        pulgadas: 20.87,
        peso: null
    },
    {
        marca: "kenda",
        modelo: "cosmo",
        medida: "20 x 1-3/8",
        mm: 520,
        pulgadas: 20.44,
        peso: null
    },
]

const platos = [31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51];
const cog = [13, 14, 15, 16, 17, 18, 19, 20];

// console.table(ruedas);
// console.table(platos);
// console.table(cog);

var platoActual = 0;
var cogActual = 0;
var ruedaActual = 0;
var subir = true;
var numeroDiente = 0;

let como16Actual = 0;
var listcomo16aux = [];
var diametroporPlatoDivPiñonActual = 0;
let listadesifuera16TransmisionPorMedidaRueda = [];


let numDientePensado = 0;
let combinacionPorRueda = [];
let combinacionActual = 0;

const ruedaSelect = document.getElementById('ruedaSelect');



function llenarCombobox() {
    // ruedas.sort((a, b) => a.pulgadas - b.pulgadas);
    ruedas.forEach((rueda, index) => {
        const option = document.createElement('option');
        option.value = index; // Usamos el índice como valor para poder identificar la rueda seleccionada
        option.textContent = `${rueda.marca} - ${rueda.modelo} - ${rueda.medida} - ${rueda.mm}mm - ${rueda.pulgadas}"`;
        ruedaSelect.appendChild(option);
    });

}
llenarCombobox();
resetear();
function calcularPlatoDivPiñonPorDiametro({ ruedaparams: rueda, platoparams: plato, cogParams: cog, isActual: isactual }) {
    let es16 = false
    let diametroporPlatoDivPiñon = 0;
    if (cog == 16) {
        es16 = true
    }
    diametroporPlatoDivPiñon = (plato / cog) * rueda;
    if (isactual) {
        diametroporPlatoDivPiñonActual = diametroporPlatoDivPiñon;
        return { es16, diametroporPlatoDivPiñonActual, plato, cog, subir, numeroDiente, isactual };
    }
    return { es16, diametroporPlatoDivPiñon, plato, cog, subir, numeroDiente, isactual };
}

// let combinacionActual = (calcularPlatoDivPiñonPorDiametro({ ruedaparams: ruedaActual, platoparams: platoActual, cogParams: cogActual, isActual: true }));
// console.log(combinacionActual);

function calcularComo16(varcombinacionActual, rueda) {
    let como16 = 0;
    if (varcombinacionActual.es16) {
        return varcombinacionActual.plato;
    } else {
        if (varcombinacionActual.isactual) {
            como16 = (varcombinacionActual.diametroporPlatoDivPiñonActual * 16) / rueda;
        } else {
            como16 = (varcombinacionActual.diametroporPlatoDivPiñon * 16) / rueda;
        }
        return como16.toFixed(2);
    }
}
// let como16Actual = (calcularComo16(combinacionActual, ruedaActual));
// console.log('equivale a ' + como16Actual + ' - 16');
// function calcular() {
//     document.getElementById('equivale').textContent = 'equivale a ' + como16Actual + ' - 16';
//     document.getElementById('numDientePensado').textContent = 'equivale a ' + como16Actual + ' - 16';
// }

function encontrarNombreLlantaPorMm(ruedaActual) {
    let nombreLlanta = [];
    ruedas.map(function (elem) {
        // console.log(elem.pulgadas)
        if (parseFloat(elem.pulgadas) == parseFloat(ruedaActual)) {
            nombreLlanta.push('llanta: ' + elem.marca + ' ' + elem.modelo + ' ' + elem.medida + ', ' + elem.mm + ' mm diametro exterior');
        }
    });
    return JSON.stringify(nombreLlanta);
}

function calcularTransmisionPensadas(subir, numdiente) {
    if (subir) {
        numDientePensado = parseFloat(como16Actual) + parseFloat(numdiente);
    } else {
        numDientePensado = parseFloat(como16Actual) - parseFloat(numdiente)
    }
    console.log('numemro de Diente Pensado ' + numDientePensado);
    console.log(encontrarNombreLlantaPorMm(ruedaActual));
    for (let index = 0; index < platos.length; index++) {
        for (let indexCog = 0; indexCog < cog.length; indexCog++) {
            let diametroplatolaux = (calcularPlatoDivPiñonPorDiametro({ ruedaparams: ruedaActual, platoparams: platos[index], cogParams: cog[indexCog], isActual: false }));
            let como16aux = (calcularComo16(diametroplatolaux, ruedaActual));
            // console.log('como16aux ' + como16aux)
            if (como16aux >= como16Actual && como16aux <= numDientePensado) {
                // console.table(como16aux);
                listcomo16aux.push({ plato: platos[index], cog: cog[indexCog], como16: como16aux, diferencia: (como16aux - como16Actual).toFixed(2) });
                // console.log(platos[index] + ' - ' + cog[indexCog] + ' - equivale a ' + como16aux + ' - 16 ');
            }
            if (como16aux <= como16Actual && como16aux >= numDientePensado) {
                listcomo16aux.push({ plato: platos[index], cog: cog[indexCog], como16: como16aux, diferencia: (como16aux - como16Actual).toFixed(2) });
                // console.log(platos[index] + ' - ' + cog[indexCog] + ' - equivale a ' + como16aux + ' - 16 ');
            }
        }
    }
    listcomo16aux.sort((a, b) => a.como16 - b.como16);
    console.log(listcomo16aux);
}
// calcularTransmisionPensadas(subir, numeroDiente);

function calcularTransmisionPorMedidaDeRuedas() {
    let engranajePorPulgada = 0;
    let resultadoEngranajePorPulgada = 0;
    let resultadoSiFuera16 = 0;
    ruedas.map(function (elem) {
        engranajePorPulgada = calcularPlatoDivPiñonPorDiametro({ platoparams: platoActual, cogParams: cogActual, ruedaparams: elem.pulgadas, isActual: false });
        resultadoEngranajePorPulgada = engranajePorPulgada.diametroporPlatoDivPiñon - diametroporPlatoDivPiñonActual;
        resultadoSiFuera16 = (parseFloat(como16Actual) * (resultadoEngranajePorPulgada / 100)) + parseFloat(como16Actual);
        if (resultadoSiFuera16 >= como16Actual && resultadoSiFuera16 <= numDientePensado) {
            listadesifuera16TransmisionPorMedidaRueda.push({ sies16: resultadoSiFuera16.toFixed(2), aumenta: (resultadoSiFuera16 - como16Actual).toFixed(2), marca: elem.marca, modelo: elem.modelo, medida: elem.medida, mm: elem.mm, pulgada: elem.pulgadas, peso: elem.peso });
        }
        if (resultadoSiFuera16 <= como16Actual && resultadoSiFuera16 >= numDientePensado) {
            listadesifuera16TransmisionPorMedidaRueda.push({ sies16: resultadoSiFuera16.toFixed(2), aumenta: (resultadoSiFuera16 - como16Actual).toFixed(2), marca: elem.marca, modelo: elem.modelo, medida: elem.medida, mm: elem.mm, pulgada: elem.pulgadas, peso: elem.peso });
            // listadesifuera16TransmisionPorMedidaRueda.push({ sies16: resultadoSiFuera16.toFixed(2), resultado: 'equivale con llanta ' + elem.marca + ' ' + elem.modelo + ' ' + elem.medida + ' diametro exterior ** ' + elem.pulgadas + ' ** pulgada, diametro exterior de ' + elem.mm + 'mm esto aumenta: ' + (resultadoSiFuera16 - como16Actual).toFixed(2) + ' dientes' });
        }
    });
    listadesifuera16TransmisionPorMedidaRueda.sort((a, b) => a.sies16 - b.sies16);
    console.log(listadesifuera16TransmisionPorMedidaRueda);
}
// calcularTransmisionPorMedidaDeRuedas()

function resetear() {
    platoActual = 0;
    cogActual = 0;
    ruedaActual = 0;
    subir = true;
    numeroDiente = 0;

    como16Actual = 0;
    listcomo16aux = [];
    diametroporPlatoDivPiñonActual = 0;
    listadesifuera16TransmisionPorMedidaRueda = [];


    numDientePensado = 0;
    combinacionPorRueda = [];
    combinacionActual = 0;
    const combinacionPorPlato = document.getElementById('combinacionPorPlato').getElementsByTagName('tbody')[0];
    combinacionPorPlato.innerHTML = ""; // Limpia todas las filas
    const combinacionPorLlanta = document.getElementById('combinacionPorLlanta').getElementsByTagName('tbody')[0];
    combinacionPorLlanta.innerHTML = ""; // Limpia todas las filas
}

function calcular() {
    resetear();
    const selectedIndex = ruedaSelect.value; // Índice del objeto seleccionado
    platoActual = parseFloat(document.getElementById('platoActual').value);
    cogActual = parseFloat(document.getElementById('cogActual').value);
    ruedaActual = ruedas[selectedIndex].pulgadas;;
    subir = document.getElementById('subir').checked;
    numeroDiente = parseFloat(document.getElementById('numeroDiente').value);

    combinacionActual = (calcularPlatoDivPiñonPorDiametro({ ruedaparams: ruedaActual, platoparams: platoActual, cogParams: cogActual, isActual: true }));
    console.log(combinacionActual);

    como16Actual = (calcularComo16(combinacionActual, ruedaActual));
    document.getElementById('equivale').textContent = 'equivale a ' + como16Actual + ' - 16'

    // console.log('equivale a ' + como16Actual + ' - 16');

    calcularTransmisionPensadas(subir, numeroDiente);
    calcularTransmisionPorMedidaDeRuedas()
    llenartablacombinacionPorPlato();
    llenartablacombinacionPorLlanta();
}
function llenartablacombinacionPorPlato() {
    const combinacionPorPlato = document.getElementById('combinacionPorPlato').getElementsByTagName('tbody')[0];
    listcomo16aux.forEach(listcomo16 => {
        const row = combinacionPorPlato.insertRow(); // Crear una nueva fila

        // Crear celdas para cada propiedad de la rueda
        const cellMedida = row.insertCell();
        cellMedida.textContent = listcomo16.como16;

        const celldiferencia = row.insertCell();
        celldiferencia.textContent = listcomo16.diferencia;

        const cellMarca = row.insertCell();
        cellMarca.textContent = listcomo16.plato;

        const cellModelo = row.insertCell();
        cellModelo.textContent = listcomo16.cog;

    });
}
function llenartablacombinacionPorLlanta() {
    const combinacionPorLlanta = document.getElementById('combinacionPorLlanta').getElementsByTagName('tbody')[0];
    listadesifuera16TransmisionPorMedidaRueda.forEach(rueda => {
        const row = combinacionPorLlanta.insertRow(); // Crear una nueva fila

        // Crear celdas para cada propiedad de la rueda
        const cellSies16 = row.insertCell();
        cellSies16.textContent = rueda.sies16;

        const cellAumenta = row.insertCell();
        cellAumenta.textContent = rueda.aumenta;

        const cellmarca = row.insertCell();
        cellmarca.textContent = rueda.marca;

        const cellModelo = row.insertCell();
        cellModelo.textContent = rueda.modelo;

        const cellmedida = row.insertCell();
        cellmedida.textContent = rueda.medida;

        const cellmm = row.insertCell();
        cellmm.textContent = rueda.mm;

        const cellpulgadas = row.insertCell();
        cellpulgadas.textContent = rueda.pulgada;

        const cellpeso = row.insertCell();
        cellpeso.textContent = rueda.peso;

    });
}
