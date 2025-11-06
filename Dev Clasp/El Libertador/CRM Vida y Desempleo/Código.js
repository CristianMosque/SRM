function doGet(e) {
  let template = HtmlService.createTemplateFromFile("index").evaluate().setTitle("CRM El Libertador Vida, Desempleo").setFaviconUrl("https://www.ellibertador.co/favicon.ico").addMetaTag('viewport', 'width=device-width, initial-scale=1');
  return template;
}


function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

let id_Poliza = PropertiesService.getScriptProperties().getProperty('idPolizas')
let id_Procesamiento = PropertiesService.getScriptProperties().getProperty('idProcesamiento')
let id_DataWereHouse = PropertiesService.getScriptProperties().getProperty('idWareHouse')


const SPREADSHEET_ID = '1uQO1x5npOpVBwV8IJw3s-J2hrQ38RdY4QU6BDB6xfY4';

const idVida = "11F6X0syGZorMvVdLQQMdmPxbk-_CeApu-_pd8qpaAww"

const idProteccionGastos = "1j95i2Nr27bHlq3LK9MvmOvpeW2yV0p09pOtwanxfDww"




const sheetNameVida = 'Base Ventas Vida';
const sheetNameDesempleo = 'Base de ventas protección gastos';

const Polizas = SpreadsheetApp.openById(id_Poliza).getSheetByName("Active_Users");
const Procesamiento = SpreadsheetApp.openById(id_Procesamiento);
const DataWereHouse = SpreadsheetApp.openById(id_DataWereHouse);
const DataCruda = Procesamiento.getSheetByName("DataCruda");
const NewData = Procesamiento.getSheetByName("Filter");
const Leads = DataWereHouse.getSheetByName("Leads");
const DataGestion = DataWereHouse.getSheetByName("Gestion");
const segurosSheet = DataWereHouse.getSheetByName("Seguros");
const formulariosSheet = DataWereHouse.getSheetByName("formularios");

const chunkPolizas = Procesamiento.getSheetByName("Polizas")
const Response1 = Procesamiento.getSheetByName("Response1")
const Response2 = Procesamiento.getSheetByName("Response2")
const Response3 = Procesamiento.getSheetByName("Response3")
const Response4 = Procesamiento.getSheetByName("Response4")
const Response5 = Procesamiento.getSheetByName("Response5")
const filter = Procesamiento.getSheetByName("Filter")
const SheetAplazadas = Procesamiento.getSheetByName("Aplazadas");



function extraerDataCombine1() {
  const columnas = ['A', 'B'];
  const hojasDestino = [Response1, Response2];
  const lastRow = chunkPolizas.getLastRow();
  if (lastRow < 2) {
    console.log("chunkPolizas vacío o sin datos.");
    return;
  }

  const existingSet = new Set();

  hojasDestino.forEach(hoja => {
    const lastRowDestino = hoja.getLastRow();
    if (lastRowDestino >= 2) {
      const existingVals = hoja.getRange(2, 2, lastRowDestino - 1, 1).getDisplayValues().flat();
      existingVals.forEach(v => {
        const s = (v || '').toString().trim();
        if (s) existingSet.add(s);
      });
    }
    console.log("Pólizas existentes en", hoja.getName(), ":", existingSet.size);
  });

  for (let ci = 0; ci < columnas.length; ci++) {
    const col = columnas[ci];
    const hojaDestino = hojasDestino[ci];

    const cells = chunkPolizas.getRange(`${col}2:${col}${lastRow}`).getDisplayValues().flat();
    let allItems = [];
    cells.forEach(cell => {
      const text = (cell || '').toString().trim();
      if (text !== '') {
        const parts = text.split(',').map(p => p.trim()).filter(Boolean);
        if (parts.length) allItems = allItems.concat(parts);
      }
    });

    const uniqueItems = [...new Set(allItems)];
    const toProcess = uniqueItems.filter(p => !existingSet.has(p));
    console.log(`Col ${col}: celdas=${cells.length} items=${allItems.length} unicos=${uniqueItems.length} nuevos=${toProcess.length}`);

    if (toProcess.length > 0) {
      extraerData(toProcess, hojaDestino);
    } else {
      console.log(`Col ${col}: no hay pólizas nuevas - se salta.`);
    }
  }

  console.log("Extraccion de datos para 1250 polizas terminado.");
  validarAsignacionPro()
}

function extraerDataCombine2() {
  const columnas = ['C', 'D', 'E'];
  const hojasDestino = [Response3, Response4, Response5];
  const lastRow = chunkPolizas.getLastRow();
  if (lastRow < 2) {
    console.log("chunkPolizas vacío o sin datos.");
    return;
  }

  const existingSet = new Set();

  hojasDestino.forEach(hoja => {
    const lastRowDestino = hoja.getLastRow();
    if (lastRowDestino >= 2) {
      const existingVals = hoja.getRange(2, 2, lastRowDestino - 1, 1).getDisplayValues().flat();
      existingVals.forEach(v => {
        const s = (v || '').toString().trim();
        if (s) existingSet.add(s);
      });
    }
    console.log("Pólizas existentes en", hoja.getName(), ":", existingSet.size);
  });

  for (let ci = 0; ci < columnas.length; ci++) {
    const col = columnas[ci];
    const hojaDestino = hojasDestino[ci];

    const cells = chunkPolizas.getRange(`${col}2:${col}${lastRow}`).getDisplayValues().flat();
    let allItems = [];
    cells.forEach(cell => {
      const text = (cell || '').toString().trim();
      if (text !== '') {
        const parts = text.split(',').map(p => p.trim()).filter(Boolean);
        if (parts.length) allItems = allItems.concat(parts);
      }
    });

    const uniqueItems = [...new Set(allItems)];
    const toProcess = uniqueItems.filter(p => !existingSet.has(p));
    console.log(`Col ${col}: celdas=${cells.length} items=${allItems.length} unicos=${uniqueItems.length} nuevos=${toProcess.length}`);

    if (toProcess.length > 0) {
      extraerData(toProcess, hojaDestino);
    } else {
      console.log(`Col ${col}: no hay pólizas nuevas - se salta.`);
    }
  }

  console.log("Extraccion de datos terminado: terminado.");
  validarAsignacionPro()
}

function extraerData(polizas, hojaDestino) {
  let arrayPolizas = polizas;
  console.log("Cantidad de polizas a procesar: ", arrayPolizas.length);

  let bloques = chunkArray(arrayPolizas, 100);
  let solicitudes = [];

  const fechaIncionBase = new Date();
  for (let i = 0; i <= 2; i++) {
    const fechaFin = new Date(fechaIncionBase);
    fechaFin.setDate(fechaFin.getDate() - (i * 15));
    const fechaInicio = new Date(fechaFin);
    fechaInicio.setDate(fechaInicio.getDate() - 14);

    const fechaInicioStr = Utilities.formatDate(fechaInicio, "GMT-5", "ddMMyyyy");
    const fechaFinStr = Utilities.formatDate(fechaFin, "GMT-5", "ddMMyyyy");
    console.log("Entre las fechas: ", fechaInicioStr, " y ", fechaFinStr);
    bloques.forEach(function (bloque) {
      let resultados = consultarSolicitudes(bloque, fechaInicioStr, fechaFinStr);
      const data = resultados.flat();
      solicitudes.push(data);
      Utilities.sleep(400);
    });
  }

  let solicitudesUnicas = new Map();
  solicitudes.flat().forEach(row => {
    if (row && row.solicitud) {
      solicitudesUnicas.set(row.solicitud, row);
    }
  });

  const solicitudesSinDuplicados = Array.from(solicitudesUnicas.values());
  console.log("El numero total de solicitudes unicas es", solicitudesSinDuplicados.length);

  let filasParaInsertar = [];
  solicitudesSinDuplicados.forEach(function (row) {
    let NumeroSolicitud = row.solicitud || "";
    let NumeroPoliza = row.poliza || "";
    let NombreInquilino = row.nombreInquilino || "";
    let Identificacion = row.identificacionInquilino || "";
    let Telefono = row.telefonoInquilino || "";
    let Correo = row.correoInquilino || "";
    let Ciudad = row.ciudadInmueble || "";
    let Direccion = row.direccionInmueble || "";
    let TipoInmueble = row.destinoInmueble || "";
    let Canon = row.canon || "";
    let FechaRadicacion = row.fechaRadicacion || "";
    let FechaResultado = row.fechaResultado || "";
    let Estado = row.estadoGeneral || "";
    let TipoDocumento = row.tipoIdentificacion || "";
    let Cuota = row.cuota || "";

    filasParaInsertar.push([
      new Date(), NumeroPoliza, NumeroSolicitud, NombreInquilino, Identificacion, Telefono, Correo,
      Ciudad, Direccion, TipoInmueble, Canon, FechaRadicacion, FechaResultado, Estado, TipoDocumento, Cuota
    ]);
  });

  if (filasParaInsertar.length > 0) {
    const chunkSize = 1000;
    const total = filasParaInsertar.length;
    let insertadas = 0;

    for (let i = 0; i < total; i += chunkSize) {
      const bloque = filasParaInsertar.slice(i, i + chunkSize);
      try {
        let ultimaFila = hojaDestino.getLastRow();
        hojaDestino.getRange(ultimaFila + 1, 1, bloque.length, bloque[0].length)
          .setValues(bloque);
        insertadas += bloque.length;
        console.log(`✅ Se insertaron ${bloque.length} filas en ${hojaDestino.getName()} (total hasta ahora: ${insertadas}/${total}).`);
        Utilities.sleep(500);
      } catch (error) {
        console.error(`❌ Error al insertar bloque ${i / chunkSize + 1} en ${hojaDestino.getName()}:`, error);
      }
    }

    console.log(`✅ Proceso en ${hojaDestino.getName()} completado. Total insertadas: ${insertadas}/${total}.`);
  } else {
    console.log(`No se encontraron nuevas solicitudes para insertar en ${hojaDestino.getName()}.`);
  }
}

function consultarSolicitudes(arrayPolizas, fechaInicio, fechaFin) {
  let urlEndpointSaiProd = PropertiesService.getScriptProperties().getProperty('endpointSaiProd')
  let keyEndpointSaiProd = PropertiesService.getScriptProperties().getProperty('keyEndpointSaiProd')
  const API_BASE_URL = urlEndpointSaiProd;
  const API_KEY = keyEndpointSaiProd;
  const MAX_REINTENTOS = 3;
  const ESTADOS_VALIDOS = ["APROBADA", "APLAZADA", "APLAZADO-NUBE"];


  let resultados = [];
  let polizasPendientes = [...arrayPolizas];
  let intentos = 0;

  while (polizasPendientes.length > 0 && intentos < MAX_REINTENTOS) {
    intentos++;
    Logger.log(`Intento ${intentos}: Procesando ${polizasPendientes.length} pólizas`);

    const requests = polizasPendientes.map(poliza => ({
      url: `${API_BASE_URL}/${poliza}/${fechaInicio}/${fechaFin}`,
      method: "GET",
      headers: { "x-api-key": API_KEY },
      muteHttpExceptions: true
    }));

    try {
      const responses = UrlFetchApp.fetchAll(requests);
      const polizasFallidas = [];

      responses.forEach((response, index) => {
        const poliza = polizasPendientes[index];
        const responseCode = response.getResponseCode();

        if (responseCode === 200) {
          try {
            const data = JSON.parse(response.getContentText());
            if (Array.isArray(data)) {
              resultados.push(...data);
            } else {
              Logger.log(`Póliza ${poliza}: Datos no son array`);
            }
          } catch (error) {
            Logger.log(`Error parsing JSON para póliza ${poliza}: ${error.message}`);
            polizasFallidas.push(poliza);
          }
        } else {
          polizasFallidas.push(poliza);
          Logger.log(`Póliza ${poliza} falló - Código: ${responseCode}`);
        }
      });

      polizasPendientes = polizasFallidas;
      if (polizasPendientes.length === 0) {
        break;
      }
      if (polizasPendientes.length > 0 && intentos < MAX_REINTENTOS) {
        Utilities.sleep(1000);
      }

    } catch (error) {
      Logger.log(`Error en fetchAll - Intento ${intentos}: ${error.message}`);
      break;
    }
  }
  if (polizasPendientes.length > 0) {
    Logger.log(`${polizasPendientes.length} pólizas no se pudieron procesar después de ${MAX_REINTENTOS} intentos:`);
    polizasPendientes.forEach(poliza => Logger.log(`- ${poliza}`));
  }
  const resultadosFiltrados = resultados.filter(row =>
    row && row.estadoGeneral && ESTADOS_VALIDOS.includes(row.estadoGeneral) && row.tipoIdentificacion !== "NT"
  );

  Logger.log(`Procesadas: ${arrayPolizas.length} pólizas, Resultados válidos: ${resultadosFiltrados.length}`);
  return resultadosFiltrados;
}

function chunkArray(array, size) {
  const result = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

function requestsApiSai() {
  extraerDataCombine1();
  extraerDataCombine2();
  validarAsignacionPro()
}

function validarAsignacionPro() {
  const DataGestionPS = Procesamiento.getSheetByName("DataGestion");
  const hojasResponse = [
    Procesamiento.getSheetByName("Response1"),
    Procesamiento.getSheetByName("Response2"),
    Procesamiento.getSheetByName("Response3"),
    Procesamiento.getSheetByName("Response4"),
    Procesamiento.getSheetByName("Response5")
  ];
  SpreadsheetApp.flush();

  const dataGestion = DataGestionPS.getDataRange().getValues();
  const dataGestionMapeadaCRM = {};
  const dataGestionMapeadaAgencia = {};

  dataGestion.forEach(fila => {
    const solicitudCRM = fila[1];
    if (solicitudCRM) {
      dataGestionMapeadaCRM[solicitudCRM] = {
        estadoGestionCRM: fila[2]
      };
    }

    const solicitudAgencia = fila[6];
    if (solicitudAgencia) {
      dataGestionMapeadaAgencia[solicitudAgencia] = {
        estadoGestionAgencia: fila[11],
        fechaRadicacionAgencia: fila[8]
      };
    }
  });

  hojasResponse.forEach(hoja => {
    if (!hoja) {
      console.log("Error: No se encontró una de las hojas de respuesta.");
      return;
    }

    const lastRow = hoja.getLastRow();
    if (lastRow < 2) {
      console.log(`La hoja ${hoja.getName()} no tiene datos para procesar.`);
      return;
    }

    const valoresC = hoja.getRange(2, 3, lastRow - 1, 1).getValues(); // Columna C
    const valoresM = hoja.getRange(2, 13, lastRow - 1, 1).getValues(); // Columna M
    const valoresN = hoja.getRange(2, 14, lastRow - 1, 1).getValues(); // Columna N

    const resultadosQ = [];
    const resultadosR = [];
    const resultadosS = [];
    const resultadosT = [];

    for (let i = 0; i < valoresC.length; i++) {
      const solicitud = valoresC[i][0];
      const valorM = valoresM[i][0];
      const valorN = valoresN[i][0];

      const datosCruceCRM = dataGestionMapeadaCRM[solicitud] || {};
      const datosCruceAgencia = dataGestionMapeadaAgencia[solicitud] || {};

      const valorQ = datosCruceCRM.estadoGestionCRM || "";
      const valorR = datosCruceAgencia.estadoGestionAgencia || "";
      const valorS = datosCruceAgencia.fechaRadicacionAgencia || "";

      resultadosQ.push([valorQ]);
      resultadosR.push([valorR]);
      resultadosS.push([valorS]);

      let valorEnT = "";

      if (valorQ || valorR) {
        valorEnT = "Gestionado";
      }
      else if ((!valorQ && !valorR) && (valorN === "APLAZADA" || valorN === "APROBADA")) {
        const fechaM = valorM instanceof Date ? valorM : new Date(valorM);
        const fechaS = valorS instanceof Date ? valorS : new Date(valorS);

        if (!isNaN(fechaM.getTime()) && !isNaN(fechaS.getTime())) {
          if (fechaM.getDate() !== fechaS.getDate()) {
            valorEnT = "Gestionado Antes";
          }
        }
      }
      resultadosT.push([valorEnT]);
    }

    hoja.getRange(2, 17, lastRow - 1, 1).setValues(resultadosQ);
    hoja.getRange(2, 18, lastRow - 1, 1).setValues(resultadosR);
    hoja.getRange(2, 19, lastRow - 1, 1).setValues(resultadosS);
    hoja.getRange(2, 20, lastRow - 1, 1).setValues(resultadosT);

    console.log(`Procesamiento de la hoja ${hoja.getName()} completado.`);
  });
}


function filtrarYConsolidarhotHoras() {
  const hojasResponse = [
    Procesamiento.getSheetByName("Response1"),
    Procesamiento.getSheetByName("Response2"),
    Procesamiento.getSheetByName("Response3"),
    Procesamiento.getSheetByName("Response4"),
    Procesamiento.getSheetByName("Response5")
  ];

  if (!NewData || !Polizas) {
    console.error("No se encontró una de las hojas requeridas.");
    return;
  }

  const polizasMapeadas = {};
  const dataPolizas = Polizas.getDataRange().getValues();
  dataPolizas.forEach(fila => {
    const numeroPoliza = fila[0];
    const nombreInmobiliaria = fila[1];
    if (numeroPoliza) {
      polizasMapeadas[numeroPoliza] = nombreInmobiliaria;
    }
  });

  const solicitudesExistentes = new Set();
  const filterLastRow = NewData.getLastRow();
  if (filterLastRow > 1) {
    const solicitudesEnFilter = NewData.getRange(2, 3, filterLastRow - 1, 1).getValues();
    solicitudesEnFilter.forEach(fila => {
      if (fila[0]) {
        solicitudesExistentes.add(fila[0]);
      }
    });
  }
  const registrosAplazados = [];
  const nuevosRegistros = [];
  const hoy = new Date();

  const ayer = new Date(hoy);
  ayer.setDate(hoy.getDate() - 1);

  // Función para corregir el formato de 12 horas a 24 horas
  function corregirHora(fecha) {
    const hora = fecha.getHours();
    if (hora >= 1 && hora <= 6) { // Si la hora es de 1 PM a 6 PM
      fecha.setHours(hora + 12);
    }
    return fecha;
  }

  hojasResponse.forEach(hoja => {
    if (!hoja) return;

    const lastRow = hoja.getLastRow();
    if (lastRow < 2) {
      console.log(`La hoja ${hoja.getName()} no tiene datos para procesar.`);
      return;
    }

    const data = hoja.getRange(2, 1, lastRow - 1, hoja.getLastColumn()).getValues();

    data.forEach(fila => {
      const valorL = fila[11]; // Fecha Radicacion
      const valorM = fila[12]; // Fecha Aprobacion
      const valorN = fila[13]; // Estado
      const valorT = fila[19]; // Columna T (Etiqueta de gestión)
      const solicitud = fila[2];
      const poliza = fila[1]; // Columna B
      const telefono = fila[5];

      const tieneTelefonoValido = !!telefono && telefono.toString().length > 0;
      const solicitudNoEmpiezaCon7 = !solicitud.toString().startsWith('7');
      const estaAprobada = valorN === "APROBADA";
      const estaVaciaT = !valorT;

      const fechaRadicacionDate = valorL instanceof Date ? valorL : new Date(valorL);
      const fechaAprobacionDate = valorM instanceof Date ? valorM : new Date(valorM);

      const esFechaValida = fechaAprobacionDate >= new Date(new Date().setHours(0, 0, 0, 0)) &&
        fechaAprobacionDate < new Date(new Date().setHours(23, 59, 59, 999));

      if (solicitud && esFechaValida && estaAprobada && estaVaciaT && tieneTelefonoValido && solicitudNoEmpiezaCon7 && !solicitudesExistentes.has(solicitud)) {
        const nombreInmobiliaria = polizasMapeadas[poliza] || "";
        fila[16] = nombreInmobiliaria;
        const fechaAprobacionCorregida = corregirHora(new Date(fechaAprobacionDate));
        const fechaRadicacionCorregida = corregirHora(new Date(fechaRadicacionDate));
        const diffRadicacionAprobacionMs = fechaAprobacionCorregida.getTime() - fechaRadicacionCorregida.getTime();
        const diffRadicacionAprobacionHoras = diffRadicacionAprobacionMs / (1000 * 60 * 60);

        const diffAprobacionActualMs = hoy.getTime() - fechaAprobacionCorregida.getTime();
        const diffAprobacionActualHoras = diffAprobacionActualMs / (1000 * 60 * 60);

        let esClienteHot = false;
        if (diffAprobacionActualHoras < 3 && diffRadicacionAprobacionHoras < 12) {
          esClienteHot = true;
        }

        fila.splice(17, 0, esClienteHot ? "HOT LEAD" : "", diffRadicacionAprobacionHoras.toFixed(2), diffAprobacionActualHoras.toFixed(2));

        nuevosRegistros.push(fila);
        solicitudesExistentes.add(solicitud);
      }
      if (valorN === "APLAZADA") {
        registrosAplazados.push(fila)
      }
    });
  });

  if (registrosAplazados.length > 0) {
    const solicitudesExistentes = new Set();
    const ultimaFilaAplazadas = SheetAplazadas.getLastRow();

    if (ultimaFilaAplazadas > 1) {
      const rangoExistente = SheetAplazadas.getRange(2, 3, ultimaFilaAplazadas - 1, 1).getValues();
      rangoExistente.forEach(fila => solicitudesExistentes.add(fila[0]));
    }

    const registrosSinDuplicados = registrosAplazados.filter(registro => {
      const numeroSolicitud = registro[2];
      return !solicitudesExistentes.has(numeroSolicitud);
    });

    if (registrosSinDuplicados.length > 0) {
      const ultimaFilaParaInsertar = SheetAplazadas.getLastRow();
      const numFilas = registrosSinDuplicados.length;
      const numColumnas = registrosSinDuplicados[0].length;
      SheetAplazadas.getRange(ultimaFilaParaInsertar + 1, 1, numFilas, numColumnas).setValues(registrosSinDuplicados);

      console.log(`Se han movido ${numFilas} registros aplazados a la hoja 'Aplazadas'.`);
    } else {
      console.log("No se encontraron nuevos registros aplazados sin duplicados.");
    }
  }


  if (nuevosRegistros.length === 0) {
    console.log("No se encontraron nuevos leads validos.");
    hojasResponse.forEach(hoja => {
      if (hoja) {
        console.log("Se borran todos los registros guardados")
        hoja.getRange(2, 1, hoja.getLastRow(), hoja.getLastColumn()).clearContent();
      }
    });
  } else {
    const startRow = NewData.getLastRow() + 1;
    NewData.getRange(startRow, 1, nuevosRegistros.length, nuevosRegistros[0].length).setValues(nuevosRegistros);
    console.log(`Se han agregado ${nuevosRegistros.length} nuevos registros a la hoja 'Filter'.`);
  }
  LeadhotRDA()
}

function LeadhotRDA() {
  const ultimaFila = SheetAplazadas.getLastRow();
  if (ultimaFila <= 1) {
    console.log("No hay datos en la hoja 'Aplazadas' para procesar.");
    return;
  }
  const registrosAplazados = SheetAplazadas.getRange(2, 1, ultimaFila - 1, 22).getValues();

  const solicitudesEnFilter = NewData.getLastRow() > 1 ? NewData.getRange(2, 3, NewData.getLastRow() - 1, 1).getValues() : [];
  const solicitudesExistentes = new Set(solicitudesEnFilter.flat());

  const Polizas = SpreadsheetApp.openById(id_Poliza).getSheetByName("Active_Users");

  const polizasMapeadas = Polizas.getDataRange().getValues().reduce((mapa, fila) => {
    const numeroPoliza = fila[0];
    const nombreInmobiliaria = fila[1];
    if (numeroPoliza) {
      mapa[numeroPoliza] = nombreInmobiliaria;
    }
    return mapa;
  }, {});

  const hotToAssign = registrosAplazados.filter(fila => {
    const numeroSolicitud = fila[2];
    return (fila[13] === "APROBADA" && !solicitudesExistentes.has(numeroSolicitud));
  });

  if (hotToAssign.length === 0) {
    console.log("No se encontraron leads APROBADOS o nuevos para pasar a la hoja 'Filter'.");
    return;
  }

  const datosParaNewData = hotToAssign.map(fila => {
    const filaDestino = [];

    for (let i = 0; i < 16; i++) {
      filaDestino.push(fila[i]);
    }

    const nombreInmobiliaria = polizasMapeadas[fila[1]] || "";
    filaDestino.push(nombreInmobiliaria); // Poner la inmobiliaria en la posición 16

    // AGREGADO: Agrega la etiqueta "HOT LEAD RDA"
    filaDestino.push("HOT LEAD RDA"); // Poner la etiqueta en la posición 17

    // AGREGADO: Ahora las columnas U y V (índices 20 y 21) se corresponden a los índices 18 y 19
    filaDestino.push(fila[20]);
    filaDestino.push(fila[21]);

    return filaDestino;
  });

  const ultimaFilaDestino = NewData.getLastRow();
  const rangoDestino = NewData.getRange(ultimaFilaDestino + 1, 1, datosParaNewData.length, datosParaNewData[0].length);
  rangoDestino.setValues(datosParaNewData);

  console.log(`Se han movido y marcado ${datosParaNewData.length} registros como "HOT LEAD RDA" en la hoja 'Filter'.`);

  // Bucle para eliminar los registros ya procesados de la hoja de aplazados
  for (let i = registrosAplazados.length - 1; i >= 0; i--) {
    const fila = registrosAplazados[i];
    const numeroSolicitud = fila[2];
    if (fila[13] === "APROBADA" && solicitudesExistentes.has(numeroSolicitud)) {
      // Elimina solo si el registro es APROBADO y ya existía en la hoja de destino.
      // Así se evita un posible bucle infinito al re-procesar registros que no se movieron por duplicados.
      SheetAplazadas.deleteRow(i + 2);
    }
  }
  console.log("Registros APROBADOS y ya existentes en la hoja de destino, eliminados de 'Aplazadas'.");
}

function formatName(fullName) {
  if (!fullName) return "";
  const parts = fullName.split(/\s+/).filter(Boolean);
  if (parts.length < 2) {
    return fullName.toUpperCase();
  }
  const lastPart = parts[parts.length - 1];
  const secondLastPart = parts[parts.length - 2];

  if (lastPart === secondLastPart) {
    parts.pop();
  }
  const firstName = parts[parts.length - 2];
  const secondName = parts[parts.length - 1];
  const firstLastName = parts[0];
  const secondLastName = parts[1];
  const formattedName = `${firstName} ${secondName} ${firstLastName} ${secondLastName}`;
  return formattedName.toUpperCase();
}

function UpdateDataLead() {
  let dataToAssign = NewData.getRange("A2:T" + NewData.getLastRow()).getDisplayValues();
  let rangoBusqueda = Leads.getRange("B2:B" + Leads.getLastRow()).getValues();
  let solicitudesExistentes = new Set(rangoBusqueda.flat().map(s => (s || '').toString().trim()));

  let capacidadTotal = DataGestion.getRange("D2:H" + DataGestion.getLastRow()).getValues();

  let capacidadFiltrada = capacidadTotal.filter(function (row) {
    return (row[0] === "Seguro de Vida" || row[0] === "Seguro de Desempleo") && row[1] === ""
  })

  let capacidad = capacidadFiltrada.reduce(function (acc, row) {
    let capacidadFila = Number(row[2]) || 0;
    let pendienGestion = Number(row[3]) || 0;
    return acc + (capacidadFila - pendienGestion);
  }, 0);

  const lastRow = NewData.getLastRow();
  if (lastRow < 2) {
    console.log("No hay datos nuevos para asignar.");
    filtrarYConsolidar();
    return;
  }

  console.log("La capacidad ", capacidad);
  console.log("Para Asignar", dataToAssign.length);

  dataToAssign.sort((a, b) => {
    const tipoA = a[17];
    const tipoB = b[17];
    const esRdaA = tipoA === "HOT LEAD RDA";
    const esRdaB = tipoB === "HOT LEAD RDA";
    const esHotA = tipoA === "HOT LEAD";
    const esHotB = tipoB === "HOT LEAD";
    if (esRdaA && !esRdaB) return -1;
    if (!esRdaA && esRdaB) return 1;
    if (esHotA && !esHotB) return -1;
    if (!esHotA && esHotB) return 1;
    const tiempoA = parseFloat(a[19]);
    const tiempoB = parseFloat(b[19]);
    return tiempoA - tiempoB;
  });

  const solicitudesAsignadas = [];

  for (let i = 0; i < capacidad && i < dataToAssign.length; i++) {
    let asignacion = AssignLead("Sales");
    let fila = dataToAssign[i];

    let NumeroSolicitud = fila[2];

    if (NumeroSolicitud === "Numero Solicitud" || solicitudesExistentes.has(NumeroSolicitud) || !NumeroSolicitud) {
      continue;
    }
    solicitudesExistentes.add(NumeroSolicitud);
    solicitudesAsignadas.push(NumeroSolicitud);

    let NumeroPoliza = fila[1];
    let NombreInquilino = fila[3];
    let Identificacion = fila[4];
    let Telefono = fila[5];
    let Correo = fila[6];
    let Ciudad = fila[7];
    let Direccion = fila[8];
    let TipoInmueble = fila[9];
    let CanonString = String(fila[10]).replace(/[$.]/g, '');
    let Canon = Number(CanonString) || 0;
    let FechaRadicacion = fila[11];
    let FechaResultado = fila[12];
    let Estado = fila[13];
    let EtapaFunel = "Contacto Inicial y Datos";
    let EstadoGestion = fila[17] === "HOT LEAD" || fila[17] === "HOT LEAD RDA" ? "HOT Lead" : "Pendiente Gestion";

    let AsesorAsignado = asignacion.email;
    let Producto = asignacion.productoAsignado;
    let TipoDocumento = fila[14];
    let Cuota = fila[15];
    let NombreInmobiliaria = fila[16];
    let TiempoProceso = fila[18];
    let TiempoDesdeAprobacion = fila[19];

    let leadData = {
      poliza: NumeroPoliza,
      nombre: NombreInquilino,
      id: Identificacion,
      telefono: Telefono,
      correo: Correo,
      ciudad: Ciudad,
      direccion: Direccion,
      tipoInmueble: TipoInmueble,
      canon: Canon,
      fechaRadicacion: FechaRadicacion,
      fechaAprobacion: FechaResultado,
      estado: Estado,
      tipoDocumento: TipoDocumento,
      cuota: Cuota,
      nombreInmobiliaria: NombreInmobiliaria,
      hot: fila[17],
      tiempoProceso: TiempoProceso,
      tiempoDesdeAprobacion: TiempoDesdeAprobacion
    };
    let infoLead = JSON.stringify(leadData);

    console.log(EstadoGestion)

    Leads.appendRow([
      new Date(), NumeroSolicitud, infoLead, AsesorAsignado, EtapaFunel, EstadoGestion, Producto
    ]);
  }

  if (solicitudesAsignadas.length > 0) {
    solicitudesAsignadas.sort((a, b) => b - a);

    const rangoBusqueda = NewData.getRange(2, 3, NewData.getLastRow() - 1, 1);

    solicitudesAsignadas.forEach(solicitud => {
      const finder = rangoBusqueda.createTextFinder(solicitud).matchEntireCell(true).findNext();
      if (finder) {
        const fila = finder.getRow();
        NewData.deleteRow(fila);
      }
    });
    validarAsignacionPro();
  }
}


const asignacionesEnEjecucion = {};


function AssignLead(deal) {

  let userDataleads = DataGestion.getRange("A1:K" + DataGestion.getLastRow()).getDisplayValues();

  if (deal === "Renovations") {
    userData = userDataleads.filter(function (row) {
      return row[3] === "Renovations";
    })
  } else if (deal === "Sales") {
    userData = userDataleads.filter(function (row) {
      return row[3] === "Seguro de Vida" || row[3] === "Seguro de Desempleo";
    })
  }
  let bestAgent = null;
  let highestEffectiveness = -1;
  let bestSortingKey = Number.POSITIVE_INFINITY;
  let equity = 0.5;

  for (let i = 0; i < userData.length; i++) {
    let id = userData[i][0];
    let agentName = userData[i][1];
    let email = userData[i][2];
    let novelty = userData[i][4];
    let productoAsignado = userData[i][3];
    let totalCapacity = Number(userData[i][5]);
    let totalInProcess = Number(userData[i][6]);
    let effectivenessStr = userData[i][10] ? userData[i][10].toString().replace("%", "").trim() : "0";
    let effectiveness = Number(effectivenessStr);


    let availability = totalCapacity - totalInProcess;

    if ((!novelty || novelty.toString().trim() === "") && availability > 0) {

      console.log(availability)
      let sortingKey = (-(1 - equity) * totalCapacity) + (equity * totalInProcess);

      if (sortingKey < bestSortingKey || (sortingKey === bestSortingKey && effectiveness > highestEffectiveness)) {
        bestSortingKey = sortingKey;
        highestEffectiveness = effectiveness;

        bestAgent = {
          name: agentName,
          email: email,
          productoAsignado: productoAsignado
        };
      }
    }
  }
  if (bestAgent !== null) {
    console.log("The most available agent is: " + bestAgent.name);
    console.log("Product Asigned: " + bestAgent.productoAsignado)
    return bestAgent;
  } else {
    Logger.log("No agents available.");
    return null;
  }
}

// function getDatauser() {
//   let correoActivo = Session.getActiveUser().getEmail();
//   let validarUsuario = DataGestion.getRange("C2:C").createTextFinder(correoActivo).matchEntireCell(true).ignoreDiacritics(true).findNext();

//   if (validarUsuario) {
//     let dataSetPlano = Leads.getRange("A1:O" + Leads.getLastRow()).getDisplayValues();
//     dataSetPlano = dataSetPlano.filter(function (row) {
//       return row[3] && row[3].toString().trim().toLowerCase() === correoActivo.trim().toLowerCase();
//     });

//     let dataSet = dataSetPlano.map(row => {
//       let fechaIngreso = row[0];
//       let numeroSolicitud = row[1];
//       let infoTexto = row[2];
//       let asesorAsignado = row[3];
//       let etapaFunel = row[4];
//       let estadoGestion = row[5];
//       let productoAsignado = row[6];
//       let historiaGestiones = row[7];
//       let fechaUltimaGestion = row[8];
//       let gestionSeguroVida = row[9];
//       let gestionSeguroDesempleo = row[10];

//       let leadDataGralString = (infoTexto && String(infoTexto).trim() !== "") ? String(infoTexto).trim() : "{}";
//       if (leadDataGralString.startsWith(")]}',")) {
//         leadDataGralString = leadDataGralString.substring(5);
//       }
//       let leadData = JSON.parse(leadDataGralString);

//       let gestiones = [];
//       if (historiaGestiones && String(historiaGestiones).trim() !== "") {
//         let cleanHistoryString = String(historiaGestiones).trim();
//         if (cleanHistoryString.startsWith(")]}',")) {
//           cleanHistoryString = cleanHistoryString.substring(5);
//         }
//         try {
//           gestiones = JSON.parse(cleanHistoryString);
//           gestiones = Array.isArray(gestiones) ? gestiones : [gestiones]; // Asegurar que sea un array
//         } catch (e) {
//           Logger.log("Error parseando historial de gestiones: " + e.message + " Contenido: " + cleanHistoryString);
//           gestiones = [];
//         }
//       }

//       let datosVidaString = (gestionSeguroVida && String(gestionSeguroVida).trim() !== "") ? String(gestionSeguroVida).trim() : "{}";
//       if (datosVidaString.startsWith(")]}',")) {
//         datosVidaString = datosVidaString.substring(5);
//       }
//       let datosDesempleoString = (gestionSeguroDesempleo && String(gestionSeguroDesempleo).trim() !== "") ? String(gestionSeguroDesempleo).trim() : "{}";
//       if (datosDesempleoString.startsWith(")]}',")) {
//         datosDesempleoString = datosDesempleoString.substring(5);
//       }


//       return [
//         fechaIngreso,
//         leadData.poliza || "",
//         numeroSolicitud,
//         leadData.nombre || "",
//         leadData.id || "",
//         leadData.telefono || "",
//         leadData.correo || "",
//         leadData.ciudad || "",
//         leadData.direccion || "",
//         leadData.tipoInmueble || "",
//         leadData.canon || "",
//         leadData.fechaRadicacion || "",
//         leadData.fechaAprobacion || "",
//         leadData.estado || "",
//         asesorAsignado,
//         etapaFunel,
//         estadoGestion,
//         productoAsignado,
//         JSON.stringify(gestiones),
//         datosVidaString,
//         datosDesempleoString,
//         leadData.tipoDocumento,
//         leadData.cuota,
//         leadData.nombreInmobiliaria
//       ];
//     });

//     let estado = "Autenticado";

//     let filaUsuario = validarUsuario.getRow()

//     let dataGestion = DataGestion.getRange("A2:K" + validarUsuario.getRow()).getDisplayValues();
//     let nombreAnalista = DataGestion.getRange(filaUsuario, 2).getDisplayValue();
//     let novedad = DataGestion.getRange(filaUsuario, 5).getDisplayValue();
//     let productoFinal = DataGestion.getRange(filaUsuario, 4).getDisplayValue();
//     let dataFront = dataSet.filter(row => row[16] !== "VENTA" && row[16] !== "DESISTIDO");
//     let totalSolicitudes = DataGestion.getRange(filaUsuario, 9).getDisplayValue();
//     let totalGestionadas = DataGestion.getRange(filaUsuario, 12).getDisplayValue();
//     let totalVentas = DataGestion.getRange(filaUsuario, 10).getDisplayValue();
//     let totalConversion = DataGestion.getRange(filaUsuario, 11).getDisplayValue();
//     let contactabilida = 10; // Este valor parece fijo, asegúrate de que sea lo deseado


//     return [estado, dataFront, null, correoActivo, productoFinal, nombreAnalista, novedad, null, null, totalGestionadas, totalVentas, totalSolicitudes, totalConversion, contactabilida];

//   } else {
//     let estado = "No Autenticado";
//     return [estado];
//   }
// }

function getDatauserPro() {
  const correoActivo = Session.getActiveUser().getEmail();
  const validarUsuario = DataGestion.getRange("C2:C").createTextFinder(correoActivo).matchEntireCell(true).ignoreDiacritics(true).findNext();

  if (!validarUsuario) {
    return { estado: "No Autenticado" };
  }

  const filaUsuario = validarUsuario.getRow();
  const expertise = DataGestion.getRange(filaUsuario, 4).getDisplayValue();
  const nombreAnalista = DataGestion.getRange(filaUsuario, 2).getDisplayValue();
  const novedad = DataGestion.getRange(filaUsuario, 5).getDisplayValue();
  const totalSolicitudes = DataGestion.getRange(filaUsuario, 9).getDisplayValue();
  const totalGestionadas = DataGestion.getRange(filaUsuario, 12).getDisplayValue();
  const totalVentas = DataGestion.getRange(filaUsuario, 10).getDisplayValue();
  const totalConversion = DataGestion.getRange(filaUsuario, 11).getDisplayValue();
  const contactabilidad = 10;



  let dataFront = [];
  let dataGestionada = [];

  if (expertise === "Seguro de Vida" || expertise === "Seguro de Desempleo") {

    let dataSetPlano = Leads.getRange("A1:O" + Leads.getLastRow()).getDisplayValues();
    let leadsDelAsesor = dataSetPlano.filter(row => row[3] && row[3].toString().trim().toLowerCase() === correoActivo.trim().toLowerCase());

    dataFront = leadsDelAsesor.filter(row => row[5] !== "VENTA" && row[5] !== "DESISTIDO");
    dataGestionada = leadsDelAsesor.filter(row => row[5] === "VENTA" || row[5] === "DESISTIDO");

    dataFront = dataFront.map(row => {

      const infoTexto = row[2];
      const historiaGestiones = row[7];
      const gestionSeguroVida = row[9];
      const gestionSeguroDesempleo = row[10];
      const leadData = JSON.parse(infoTexto);

      let gestiones = [];
      if (historiaGestiones && String(historiaGestiones).trim() !== "") {
        let cleanHistoryString = String(historiaGestiones).trim();
        if (cleanHistoryString.startsWith(")]}',")) {
          cleanHistoryString = cleanHistoryString.substring(5);
        }
        try {
          gestiones = JSON.parse(cleanHistoryString);
          gestiones = Array.isArray(gestiones) ? gestiones : [gestiones]; // Asegurar que sea un array
        } catch (e) {
          Logger.log("Error parseando historial de gestiones: " + e.message + " Contenido: " + cleanHistoryString);
          gestiones = [];
        }
      }

      const datosVida = JSON.parse(gestionSeguroVida || "{}");
      const datosDesempleo = JSON.parse(gestionSeguroDesempleo || "{}");

      return {
        fechaIngreso: row[0],
        poliza: leadData.poliza || "",
        numeroSolicitud: row[1],
        nombre: leadData.nombre || "",
        id: leadData.id || "",
        telefono: leadData.telefono || "",
        correo: leadData.correo || "",
        ciudad: leadData.ciudad || "",
        direccion: leadData.direccion || "",
        tipoInmueble: leadData.tipoInmueble || "",
        canon: leadData.canon || "",
        fechaRadicacion: leadData.fechaRadicacion || "",
        fechaAprobacion: leadData.fechaAprobacion || "",
        estado: leadData.estado || "",
        asesorAsignado: row[3],
        etapaFunel: row[4],
        estadoGestion: row[5],
        productoAsignado: row[6],
        historiaGestiones: gestiones,
        datosVida: datosVida,
        datosDesempleo: datosDesempleo,
        tipoDocumento: leadData.tipoDocumento,
        cuota: leadData.cuota,
        nombreInmobiliaria: leadData.nombreInmobiliaria
      };
    });

    dataGestionada = dataGestionada.map(row => {
      const infoTexto = row[2];
      const historiaGestiones = row[7];
      const gestionSeguroVida = row[9];
      const gestionSeguroDesempleo = row[10];

      let leadDataGralString = (infoTexto && String(infoTexto).trim() !== "") ? String(infoTexto).trim() : "{}";
      if (leadDataGralString.startsWith(")]}',")) {
        leadDataGralString = leadDataGralString.substring(5);
      }
      let leadData = JSON.parse(leadDataGralString);

      let gestiones = [];
      if (historiaGestiones && String(historiaGestiones).trim() !== "") {
        let cleanHistoryString = String(historiaGestiones).trim();
        if (cleanHistoryString.startsWith(")]}',")) {
          cleanHistoryString = cleanHistoryString.substring(5);
        }
        try {
          gestiones = JSON.parse(cleanHistoryString);
          gestiones = Array.isArray(gestiones) ? gestiones : [gestiones]; // Asegurar que sea un array
        } catch (e) {
          Logger.log("Error parseando historial de gestiones: " + e.message + " Contenido: " + cleanHistoryString);
          gestiones = [];
        }
      }

      const datosVida = JSON.parse(gestionSeguroVida || "{}");
      const datosDesempleo = JSON.parse(gestionSeguroDesempleo || "{}");

      return {
        fechaIngreso: row[0],
        poliza: leadData.poliza || "",
        numeroSolicitud: row[1],
        nombre: leadData.nombre || "",
        id: leadData.id || "",
        telefono: leadData.telefono || "",
        correo: leadData.correo || "",
        ciudad: leadData.ciudad || "",
        direccion: leadData.direccion || "",
        tipoInmueble: leadData.tipoInmueble || "",
        canon: leadData.canon || "",
        fechaRadicacion: leadData.fechaRadicacion || "",
        fechaAprobacion: leadData.fechaAprobacion || "",
        estado: leadData.estado || "",
        asesorAsignado: row[3],
        etapaFunel: row[4],
        estadoGestion: row[5],
        productoAsignado: row[6],
        historiaGestiones: gestiones,
        datosVida: datosVida,
        datosDesempleo: datosDesempleo,
        tipoDocumento: leadData.tipoDocumento,
        cuota: leadData.cuota,
        nombreInmobiliaria: leadData.nombreInmobiliaria
      };
    });

  } else if (expertise === "Renovations") {
    const dataSetPlano = WareHouseRenovations.getRange("A1:F" + WareHouseRenovations.getLastRow()).getDisplayValues();

    dataFront = dataSetPlano
      .filter(row => row[2] && row[2].toString().trim().toLowerCase() === correoActivo.trim().toLowerCase())
      .map(row => {
        const registro = row[1];
        const historiaGestiones = row[5];

        let gestiones = [];
        if (historiaGestiones && String(historiaGestiones).trim() !== "") {
          let cleanHistoryString = String(historiaGestiones).trim();
          if (cleanHistoryString.startsWith(")]}',")) {
            cleanHistoryString = cleanHistoryString.substring(5);
          }
          try {
            gestiones = JSON.parse(cleanHistoryString);
            gestiones = Array.isArray(gestiones) ? gestiones : [gestiones]; // Asegurar que sea un array
          } catch (e) {
            Logger.log("Error parseando historial de gestiones: " + e.message + " Contenido: " + cleanHistoryString);
            gestiones = [];
          }
        }

        let historialGestion = [];
        let leadData;
        try {
          leadData = typeof registro === 'string' ? JSON.parse(registro) : registro;
        } catch (e) {
          Logger.log("Error parseando registro: " + e.message + " Contenido: " + registro);
          leadData = {};
        }
        if (historiaGestiones !== "") {
          historialGestion = gestiones || [];
        }

        // Calcular días restantes hasta vencimiento
        let diasRestantes = 0;
        if (leadData.vencimiento) {
          const vencimientoDate = new Date(leadData.vencimiento);
          const today = new Date();
          const diffTime = vencimientoDate - today;
          diasRestantes = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        }

        return {
          fechaIngreso: row[0],
          leadData: leadData,
          nombreAgente: row[2],
          etapaFunel: row[3],
          estadoGestion: row[4],
          historialGestiones: historialGestion,
          diasRestantes: diasRestantes
        };
      });

    console.log(dataFront)
  }


  return {
    estado: "Autenticado",
    dataFront: dataFront,
    dataGestionada: dataGestionada,
    correoActivo: correoActivo,
    expertise: expertise,
    nombreAnalista: nombreAnalista,
    novedad: novedad,
    totalGestionadas: totalGestionadas,
    totalVentas: totalVentas,
    totalSolicitudes: totalSolicitudes,
    totalConversion: totalConversion,
    contactabilidad: contactabilidad
  };
}


function saveData(dataFromFrontend) {
  let finderResult = Leads.getRange("B:B").createTextFinder(dataFromFrontend.solicitud).matchEntireCell(true).ignoreDiacritics(true).findNext();
  Logger.log("Data recibida en saveData: " + JSON.stringify(dataFromFrontend));

  if (finderResult) {
    let rowNum = finderResult.getRow();

    Leads.getRange(rowNum, 5).setValue(dataFromFrontend.leadEtapaActual);
    Leads.getRange(rowNum, 6).setValue(dataFromFrontend.accionRealizada);
    Leads.getRange(rowNum, 7).setValue(dataFromFrontend.productosGestion);
    Leads.getRange(rowNum, 9).setValue(dataFromFrontend.fecha);


    Leads.getRange(rowNum, 8).setValue(dataFromFrontend.observacionesGestion);

    let currentVidaDataInSheet = Leads.getRange(rowNum, 10).getValue();
    let currentDesempleoDataInSheet = Leads.getRange(rowNum, 11).getValue();

    if (dataFromFrontend.datosCompletosVida) {
      Leads.getRange(rowNum, 10).setValue(dataFromFrontend.datosCompletosVida);
    } else if (currentVidaDataInSheet) {
      Leads.getRange(rowNum, 10).setValue(currentVidaDataInSheet);
    } else {
      Leads.getRange(rowNum, 10).setValue(null);
    }

    if (dataFromFrontend.datosCompletosDesempleo) {
      Leads.getRange(rowNum, 11).setValue(dataFromFrontend.datosCompletosDesempleo);
    } else if (currentDesempleoDataInSheet) {
      Leads.getRange(rowNum, 11).setValue(currentDesempleoDataInSheet);
    } else {
      Leads.getRange(rowNum, 11).setValue(null);
    }

    const accion = (String(dataFromFrontend.accionRealizada || ""));

    console.log(dataFromFrontend.datosLeadGeneral)

    Utilities.sleep(400);
    if (accion === "DESISTIDO" || accion === "VENTA" || accion.includes("VENTA") || accion.includes("Confirmacion de venta") || accion === "COMPLETE_LEAD" || accion === "COMPLETE") {

      console.log("entro")
      try {
        appendLeadDataToSheet(dataFromFrontend, dataFromFrontend.productosGestion || "");
        Logger.log("saveData: appendLeadDataToSheet llamado para solicitud " + dataFromFrontend.solicitud + " con accion " + accion);
      } catch (e) {
        Logger.log("saveData: Error llamando appendLeadDataToSheet para solicitud " + dataFromFrontend.solicitud + ": " + e.message);
      }
    } else {
      console.log("es la accion strinsificada")
    }


    Logger.log("Solicitud " + dataFromFrontend.solicitud + " guardada exitosamente en fila " + rowNum);
    return "Gestión guardada exitosamente.";
  } else {
    Logger.log("Error: No se encontró la solicitud: " + dataFromFrontend.solicitud);
    return "Error: No se encontró la solicitud para guardar.";
  }
}

function appendLeadDataToSheet(leadGestionData, productType) {
  const ssVida = SpreadsheetApp.openById(idVida);
  const ssDesempleo = SpreadsheetApp.openById(idProteccionGastos);
  let sheet;

  if (productType === "Seguro de Vida") {
    sheet = ssVida.getSheetByName(sheetNameVida);
  } else if (productType === "Seguro de Desempleo") {
    sheet = ssDesempleo.getSheetByName(sheetNameDesempleo);
  } else {
    Logger.log("Producto no reconocido: " + productType);
    return;
  }
  if (!sheet) {
    Logger.log("Error: La hoja '" + (productType === "Seguro de Vida" ? sheetNameVida : sheetNameDesempleo) + "' no fue encontrada.");
    return;
  }
  const esVenta = leadGestionData.accionRealizada === "VENTA";
  const esDesistimiento = leadGestionData.accionRealizada === "DESISTIDO";

  let rowData = Array(81).fill("");

  if (productType === "Seguro de Vida") {
    if (esDesistimiento) {

      rowData[6] = new Date()
      rowData[7] = leadGestionData.datosLeadGeneral[6] || ""; // Nombre agente
      rowData[8] = "NO"
      rowData[9] = "NO"
      rowData[76] = "Desistir gestión de Venta.";
      rowData[80] = leadGestionData.solicitud || "";
    } else if (esVenta) {

      const vidaData = JSON.parse(leadGestionData.datosCompletosVida || "{}");
      const datosContacto = vidaData["Contacto Inicial y Datos"] || {};
      const datosEmision = vidaData["Emisión de Póliza"] || {};
      const datosCoti = vidaData["Cotización y Pre-Asegurabilidad"] || {};
      const datosDeclaracion = vidaData["Declaración de Asegurabilidad"] || {};
      const datosAutorizacion = vidaData["Autorización de Descuento Débito"] || {};
      const datosBeneficiarios = vidaData["Beneficiarios y Autorizaciones"] || {};
      const leadDataGral = leadGestionData.datosLeadGeneral;

      rowData = [
        "",
        "",
        "",
        "",
        "",
        "",
        new Date(),
        datosContacto.emailCte || leadDataGral[6] || "",
        "Si",
        "Si",
        datosDeclaracion.actividadesLicita ? 'Si' : 'NO',
        datosDeclaracion.procesoPenal ? 'Si' : 'NO',
        datosDeclaracion.frecuenciaDeportesAltoRiesgo || "",
        datosDeclaracion.peso || "",
        datosDeclaracion.estatura || "",
        datosDeclaracion.imcCalculado || "",
        datosDeclaracion.observacionImc || "",
        datosDeclaracion.estadoAsegurabilidad || "",
        datosDeclaracion.hipertensionArterial ? 'Si' : 'NO',
        datosDeclaracion.colesterolTrigliceridosElevados ? 'Si' : 'NO',
        datosDeclaracion.diabetes ? 'Si' : 'NO',
        datosDeclaracion.enfermedadCoronariaInfarto ? 'Si' : 'NO',
        datosDeclaracion.insuficienciaRenal ? 'Si' : 'NO',
        datosDeclaracion.cancerTumores ? 'Si' : 'NO',
        datosDeclaracion.derrameTrombosisCerebral ? 'Si' : 'NO',
        datosDeclaracion.enfermedadesPsicologicasPsiquiatricas ? 'Si' : 'NO',
        datosDeclaracion.sidaVih ? 'Si' : 'NO',
        datosDeclaracion.pruebaVihPositiva ? 'Si' : 'NO',
        datosDeclaracion.secuelasEnfermedadAccidente === true ? 'Si' : (datosDeclaracion.secuelasEnfermedadAccidente === false ? 'NO' : datosDeclaracion.secuelasEnfermedadAccidente || ''),
        datosDeclaracion.diagnosticoEnfermedadFracturas === true ? 'Si' : (datosDeclaracion.diagnosticoEnfermedadFracturas === false ? 'NO' : datosDeclaracion.diagnosticoEnfermedadFracturas || ''),
        datosDeclaracion.tratamientoAlcoholAlucinogenos ? 'Si' : 'No',
        datosDeclaracion.cirugiaProgramada ? 'Si' : 'No',
        (
          datosDeclaracion.secuelasEnfermedadAccidente === true ||
          (typeof datosDeclaracion.secuelasEnfermedadAccidente === 'string' && datosDeclaracion.secuelasEnfermedadAccidente.trim() !== '') ||
          datosDeclaracion.diagnosticoEnfermedadFracturas === true ||
          (typeof datosDeclaracion.diagnosticoEnfermedadFracturas === 'string' && datosDeclaracion.diagnosticoEnfermedadFracturas.trim() !== '')
        ) ? "Consulta Médica" : datosDeclaracion.autorizacionInformacionMedica ? 'Si' : 'No',
        datosAutorizacion.canalDescuento || "",
        datosAutorizacion.canalDescuento === "Cuenta Ahorros" || datosAutorizacion.canalDescuento === "Cuenta Corriente" ? "Débito" : (datosAutorizacion.canalDescuento === "Tarjeta Credito" ? datosAutorizacion.franquiciaDescuento : ""),
        datosAutorizacion.fechaVencimientoTC || "",
        "1",
        datosAutorizacion.entidadBancaria || "",
        datosAutorizacion.numeroCuentaDebito || "",
        datosAutorizacion.valorPrima || "",
        datosAutorizacion.autorizaDescuentoAutomatico ? 'Si' : 'No',
        datosAutorizacion.entiendeMoraPrima ? 'Si' : 'No',
        datosEmision.fechaVigenciaPoliza || "",
        datosEmision.tipoDocumentoCliente || datosContacto.tipoDocumento || leadDataGral[4] || "",
        datosEmision.numeroDocumentoCliente || leadDataGral[4] || "",
        "5010015245601",
        datosCoti.periosidad || "",
        "1010229278",
        "75272",
        "AUTOMÁTICO",
        datosEmision.primerNombreCliente || (leadDataGral[3] || '').split(' ')[2] || '',
        datosEmision.segundoNombreCliente || (leadDataGral[3] || '').split(' ')[3] || '',
        datosEmision.primerApellidoCliente || (leadDataGral[3] || '').split(' ')[0] || '',
        datosEmision.segundoApellidoCliente || (leadDataGral[3] || '').split(' ')[1] || '',
        datosContacto.genero || "", // Sexo (Columna 55)
        datosEmision.fechaNacimientoCliente || datosContacto.fechaNacimiento || "",
        datosEmision.direccionCliente || leadDataGral[8] || "",
        datosEmision.telefonoCliente || leadDataGral[5] || "",
        datosEmision.celularCliente || leadDataGral[5] || "",
        datosEmision.ciudadCorrespondenciaCliente || leadDataGral[7] || "",
        "",
        "VIDA/ITP",
        datosBeneficiarios.apellidoBeneficiario1 || "",
        datosBeneficiarios.nombreBeneficiario1 || "",
        datosBeneficiarios.designacionBeneficiario1 || "",
        datosBeneficiarios.parentescoBeneficiario1 || "",
        datosBeneficiarios.apellidoBeneficiario2 || "",
        datosBeneficiarios.nombreBeneficiario2 || "",
        "CONOCIMIENTO",
        "CONOCIMIENTO",
        datosBeneficiarios.designacionBeneficiario2 || "",
        datosBeneficiarios.parentescoBeneficiario2 || "",
        datosBeneficiarios.apellidoBeneficiario3 || "",
        datosBeneficiarios.nombreBeneficiario3 || "",
        datosBeneficiarios.designacionBeneficiario3 || "",
        datosBeneficiarios.parentescoBeneficiario3 || "",
        "", // Columna 77 (vacía)
        datosEmision.numeroDocumentoCliente || leadDataGral[4] || "",
        esVenta ? "Expedición" : "",
        datosContacto.nomAgt || "",
        leadGestionData.solicitud || ""
      ];
    }
  } else if (productType === "Seguro de Desempleo") {
    if (esDesistimiento) {
      rowData[5] = new Date();
      rowData[6] = leadGestionData.datosLeadGeneral[6] || "";
      rowData[11] = "Desistir gestión de Venta.";
      rowData[62] = "No";
      rowData[67] = "No";
      rowData[70] = "No";
      rowData[71] = leadGestionData.solicitud || "";
    } else if (esVenta || leadGestionData.accionRealizada === "Confirmacion de venta") {
      const desempleoData = JSON.parse(leadGestionData.datosCompletosDesempleo || "{}");
      const datosContacto = desempleoData["Contacto Inicial y Datos"] || {};
      const datosEmision = desempleoData["Emisión de Póliza"] || {};
      const datosAutorizacion = desempleoData["Autorización de Descuento Débito"] || {};
      const datosCotizacion = desempleoData["Cotización y Pre-Asegurabilidad"] || {};
      const leadDataGral = leadGestionData.datosLeadGeneral;

      const continuarVentaIndependiente = (datosContacto.tipoVinculacion === "Independiente" && (datosContacto.continuarVentaIndependiente === true || datosContacto.continuarVentaIndependiente === 'Si')) ? 'Continuar Ind.' : '';

      let continuarVentaEmpleado = 'No';
      let continuarVentaContrato12 = '';
      let continuarVentaContrato3 = '';
      let continuarVentaContrato4 = '';
      let continuarVentaContrato5 = '';
      let continuarVentaContrato6 = '';

      if (datosContacto.tipoVinculacion === "Empleado") {
        switch (datosContacto.tipoContratoLaboral) {
          case 'Termino Indefinido':
          case 'Carrera Administrativa':
            if (datosContacto.continuarVentaContrato12 === true || datosContacto.continuarVentaContrato12 === 'Si') {
              continuarVentaEmpleado = 'Continuar emp.';
              continuarVentaContrato12 = 'Si';
            }
            break;
          case 'Fijo':
            if (datosContacto.continuarVentaContrato3 === true || datosContacto.continuarVentaContrato3 === 'Si') {
              continuarVentaEmpleado = 'Continuar emp.';
              continuarVentaContrato3 = 'Si';
            }
            break;
          case 'Obra o Labor':
            if (datosContacto.continuarVentaContrato4 === true || datosContacto.continuarVentaContrato4 === 'Si') {
              continuarVentaContrato4 = 'Si';
              continuarVentaEmpleado = 'Continuar emp.';
            }
            break;
          case 'Libre Nombramiento':
            if (datosContacto.continuarVentaContrato5 === true || datosContacto.continuarVentaContrato5 === 'Si') {
              continuarVentaEmpleado = 'Continuar emp.';
              continuarVentaContrato5 = 'Si';
            }
            break;
          case 'Provisionalidad':
            if (datosContacto.continuarVentaContrato6 === true || datosContacto.continuarVentaContrato6 === 'Si') {
              continuarVentaContrato6 = 'Si';
              continuarVentaEmpleado = 'Continuar emp.';
            }
            break;
        }
      }

      const nombreParts = (leadDataGral[3] || '').split(/\s+/).filter(Boolean);
      const primerNombre = datosEmision.primerNombreCliente || nombreParts[0] || '';
      const segundoNombre = datosEmision.segundoNombreCliente || nombreParts[1] || '';
      const primerApellido = datosEmision.primerApellidoCliente || nombreParts[2] || '';
      const segundoApellido = datosEmision.segundoApellidoCliente || nombreParts[3] || '';

      rowData = [
        "", "", "", "", "",
        new Date(),
        datosContacto.emailCte || leadDataGral[6] || "",
        datosContacto.emailCte || leadDataGral[6] || "",
        datosContacto.tipoVinculacion || "",
        datosContacto.tipoContratoLaboral || "",
        datosContacto.nombreEmpleador || "",
        "",
        continuarVentaContrato12,
        continuarVentaContrato3,
        continuarVentaContrato4,
        continuarVentaContrato5,
        continuarVentaContrato6,
        continuarVentaIndependiente,
        (datosContacto.autorizaDatosPersonales === true || datosContacto.autorizaDatosPersonales === 'Si') ? 'Si' : 'No',
        "", "",
        (datosCotizacion.ocupacionLicitaInd === true || datosCotizacion.ocupacionLicitaInd === 'Si') ? 'Si' : 'No',
        "", "",
        'Si',
        (datosCotizacion.autorizaDatosInd === true || datosCotizacion.autorizaDatosInd === 'Si') ? 'Si' : 'No',
        "",
        datosCotizacion.otraOcupacionIndText || (datosCotizacion.otraOcupacionInd === 'Si' ? 'Si' : 'No'),
        "", "", "", "",
        datosAutorizacion.canalDescuento || "",
        datosAutorizacion.fechaVencimientoTC || "",
        datosAutorizacion.numeroCuotasTC || "",
        datosAutorizacion.numeroCuentaDebito || "",
        datosAutorizacion.entidadBancaria || "",
        datosAutorizacion.valorPrima || "",
        (datosAutorizacion.autorizaDescuentoAutomatico === true || datosAutorizacion.autorizaDescuentoAutomatico === 'Si') ? 'Si' : 'No',
        (datosAutorizacion.entiendeMoraPrima === true || datosAutorizacion.entiendeMoraPrima === 'Si') ? 'Si' : 'No',
        "33", "506", "5010001000101", "NT", "900957271", "PE", "1", "DB",
        "1/1/0001", "1/1/0001", "75272", "1", "S", "1",
        leadGestionData.solicitud || "",
        "1/1/0001", "12", "1020749992", "506",
        primerNombre, "0",
        (datosContacto.tipoDocumento || leadDataGral[21] || ""),
        (datosContacto.numeroDocumentoCliente || leadDataGral[4] || ""),
        segundoNombre, primerApellido, segundoApellido,
        datosContacto.genero || "",
        datosContacto.fechaNacimiento || "",
        datosContacto.direccionCliente || leadDataGral[8] || "",
        datosContacto.ciudadCorrespondenciaCliente || leadDataGral[7] || "",
        datosContacto.telefonoCliente || leadDataGral[5] || "",
        datosContacto.celularCliente || leadDataGral[5] || "",
        datosContacto.ciudadResidenciaCliente || leadDataGral[7] || "",
        datosContacto.departamentoCliente || "",
        "1",
        datosContacto.tipoContratoLaboral || "",
        "TP 43",
        continuarVentaEmpleado,
        "1", "4",
        leadDataGral[3],
        (datosContacto.tipoDocumento || leadDataGral[21] || ""),
        (datosContacto.numeroDocumentoCliente || leadDataGral[4] || ""),
        "-30",
        "Expedición",
        "OBSERVACION", "OBSERVACION",
        continuarVentaIndependiente,
      ];
    }
  }

  sheet.appendRow(rowData);
  Logger.log("Datos agregados a " + sheet.getName());
}


function sendInformeVP() {
  let Label = GmailApp.getUserLabelByName("Informe CRM Vida Desempleo VP").getThreads();

}

let destinatarios = {
  datosGerente1: {
    nombre: "cristian Mosquera",
    telefono: "3192650209"
  },
}

const message = `¡Hola ${destinatarios.datosGerente1.nombre} ! 👋\n\nAquí tienes el informe del CRM El Libertador.\n\n¡Que tengas un excelente día! ☀️`

function sendWhatsappVPInteractive() {
  const myHeaders = {
    "Content-Type": "application/json",
    "Authorization": "Basic THVpc2FfU2FudG9zX01rdDpCb2xpMjAyMnZhci4="
  }

  const raw = JSON.stringify({
    "from": "573144352014",
    "to": "573192650209",
    "messageId": "a28dd97c-1ffb-4fcf-99f1-0b557ed381da",
    "content": {
      "body": {
        "text": "¡Hola Cristian! 👋\n\nAquí tienes el informe del CRM El Libertador.\n\n¡Que tengas un excelente día! ☀️"
      },
      "action": {
        "displayText": "Ver Tablero",
        "url": "https://lookerstudio.google.com/reporting/06ff7e20-ce33-4917-b021-216742d32bbd"
      }
    },
    "callbackData": "Callback data",
    "notifyUrl": "https://www.example.com/whatsapp"
  });

  const requestOptions = {
    method: "POST",
    headers: myHeaders,
    payload: raw,
    redirect: "follow"
  };

  let response = UrlFetchApp.fetch("https://qgmx9r.api.infobip.com/whatsapp/1/message/interactive/url-button", requestOptions)
  Logger.log(response)
}



const Renovations = SpreadsheetApp.openById("1wxqoUCggSYXE0vOUHdgLnwDYfBnlATeyfTZ8CgQQEY4");
const DataRenovations = Renovations.getSheetByName("Propietarios");
const WareHouseRenovations = Renovations.getSheetByName("Renovations");
const GestionRenovaciones = Renovations.getSheetByName("JSON");
const LogsEnvios = Renovations.getSheetByName("LogEnvios");
const LogErrores = Renovations.getSheetByName("LogErrores");


function updateRenovations() {

  let data = DataRenovations.getRange("A2:AO" + DataRenovations.getLastRow()).getValues()

  for (let i = 0; i < data.length; i++) {
    let Segmento = data[i][18];
    let EstadoGestion = "Pendiente Renovacion";

    let asignacion = AssignLead("Renovations");
    let asesor = asignacion.email
    let AsesorAsignado = asesor;
    const dataGestion = {
      id: data[i][0],
      mesVencimientoPoliza: data[i][1],
      poliza: data[i][2],
      asegurado: data[i][3],
      tipoDocumento: data[i][4],
      documento: data[i][5],
      vigencia: data[i][6],
      vencimiento: data[i][7],
      canon: data[i][8],
      admon: data[i][9],
      valorAsegSep: data[i][10],
      valorAsegDyf: data[i][11],
      direccionRiesgo: data[i][12],
      solicitud: data[i][13],
      telefono1: data[i][14],
      celular: data[i][15],
      email: data[i][16],
      destinoInmueble: data[i][17],
      segmento: data[i][18],
      nuevoCanon: data[i][19],
      nuevoValorAsegurado: data[i][20],
      vigenciaNPoliza: data[i][21],
      vencimientoNPoliza: data[i][22],
      motivoNoRenovacion: data[i][23],
      PolizaRenovacion: data[i][24],
      sarlaft: data[i][25],
      fechaUltimoSarlaft: data[i][26],
      renovarSarlaft: data[i][27],
      costo: data[i][28],
      valorPagado: data[i][29],
      fechaDePago: data[i][30],
      observacionPagos: data[i][31],
      EmailBrIn: data[i][32],
      NombreBrIn: data[i][33],
      IdBrIn: data[i][34],
      NumBrIn: data[i][35]
    };

    let dataRenovation = JSON.stringify(dataGestion);

    WareHouseRenovations.appendRow([
      new Date(), dataRenovation, AsesorAsignado, Segmento, EstadoGestion]);
  }

}

function requestSarlaftOriginal() {
  let urlEndpointSarlaft = PropertiesService.getScriptProperties().getProperty('endPonitSarlaft')
  const requestOptions = {
    url: urlEndpointSarlaft,
    method: "GET",
    headers: {
      "pAgenciaUsr": "4000",
      "pSistemaOrigen": "100",
      "pPais": "1",
      "pDireccionIp": "100.12.3.4",
      "pInfo": "N",
      "pIpProceso": "240",
      "pIpSubProceso": "1",
      "pCodCia": "2",
      "pCodProducto": "90",
      "pSubProducto": "1",
      "pCodSecc": "34",
      "pCodUsr": "USRSARLAFT",
      "x-api-key": keySarlaft,
    },
    muteHttpExceptions: true
  };

  let response = UrlFetchApp.fetch(requestOptions.url, requestOptions)
  let data = JSON.parse(response.getContentText());
  console.log(data)
}

function UpdateSarlaft() {
  const sheet = DataRenovations;
  const data = sheet.getRange("A2:AJ" + sheet.getLastRow()).getValues();
  const now = new Date();

  console.log("==== INICIO EJECUCIÓN VERFICACION MASIVA SARLAFT ====");
  console.log("Fecha y hora de ejecución: " + now.toISOString());
  console.log("Total registros a procesar: " + data.length);
  let totalActualizados = 0;
  let totalVencidos = 0;
  data.forEach((row, i) => {
    try {
      let typeDoc = row[4];
      let numDoc = row[5];
      let response = requestSarlaft(typeDoc, numDoc);
      let lastUpdate = new Date(response.ultimaFechaActualizacion);
      let diffYears = (now - lastUpdate) / (1000 * 60 * 60 * 24 * 365);

      let estado, vencidoFlag;

      if (diffYears < 3) {
        estado = "ACTUALIZADO";
        vencidoFlag = "NO";
        totalActualizados++;
      } else {
        estado = "VENCIDO";
        vencidoFlag = "SI";
        totalVencidos++;
      }
      row[25] = estado;
      row[26] = lastUpdate;
      row[27] = vencidoFlag;

      sheet.getRange(i + 2, 26, 1, 3).setValues([[estado, lastUpdate, vencidoFlag]]);
      console.log(
        `Fila ${i + 2} | Doc: ${typeDoc}-${numDoc} | Estado: ${estado} | Última actualización: ${lastUpdate.toISOString()} | Años transcurridos: ${diffYears.toFixed(2)}`
      );

    } catch (err) {
      console.error(`Error en fila ${i + 2}: ${err.message}`);
    }
  });

  console.log("==== RESUMEN ====");
  console.log("Total procesados: " + data.length);
  console.log("Actualizados: " + totalActualizados);
  console.log("Vencidos: " + totalVencidos);
  console.log("==== FIN EJECUCIÓN SARLAFT ====");
}

function requestSarlaft(tipoDocumento, numeroDocumento) {
  let urlEndpointSarlaft = PropertiesService.getScriptProperties().getProperty('endPonitSarlaft');
  let keySarlaft = PropertiesService.getScriptProperties().getProperty('keySarlaft');
  const baseUrl = urlEndpointSarlaft;
  const url = `${baseUrl}?pNumeroDocumto=${numeroDocumento}&pTipoDocumto=${tipoDocumento}&pMcaVlrminAseg=S&pMcaVlrminPrima=S`;

  const requestOptions = {
    method: "GET",
    headers: {
      "pAgenciaUsr": "4000",
      "pSistemaOrigen": "100",
      "pPais": "1",
      "pDireccionIp": "100.12.3.4",
      "pInfo": "N",
      "pIpProceso": "240",
      "pIpSubProceso": "1",
      "pCodCia": "2",
      "pCodProducto": "90",
      "pSubProducto": "1",
      "pCodSecc": "34",
      "pCodUsr": "USRSARLAFT",
      "x-api-key": keySarlaft,
    },
    muteHttpExceptions: true
  };

  let response = UrlFetchApp.fetch(url, requestOptions);
  let data = JSON.parse(response.getContentText());
  return data;
}

function RenovaSendWppVencida() {
  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  myHeaders.append("Authorization", "Basic THVpc2FfU2FudG9zX01rdDpCb2xpMjAyMnZhci4=");

  const raw = JSON.stringify({
    "messages": [
      {
        "from": "573144352014",
        "to": "573222340943",
        "messageId": "a28dd97c-1ffb-4fcf-99f1-0b557ed381da",
        "content": {
          "templateName": "poliza_vencida_propietario_v2",
          "templateData": {
            "body": {
              "placeholders": [
                "Nikol Rodriguez",
                "3123123",
                "Calle 100c sur 7 45"
              ]
            },
            "header": {
              "type": "IMAGE",
              "mediaUrl": "https://res.cloudinary.com/dsr4y9xyl/image/upload/v1760451940/unnamed_1_jrfjkb.jpg"
            }
          },
          "language": "es_MX"
        },
        "callbackData": "Callback data"
      }
    ]
  });

  const requestOptions = {
    method: "POST",
    headers: myHeaders,
    body: raw,
    redirect: "follow"
  };

  fetch("https://qgmx9r.api.infobip.com/whatsapp/1/message/template", requestOptions)
    .then((response) => response.text())
    .then((result) => console.log(result))
    .catch((error) => console.error(error));
}

function RenovaSendWppProxVen() {
  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  myHeaders.append("Authorization", "Basic THVpc2FfU2FudG9zX01rdDpCb2xpMjAyMnZhci4=");

  const raw = JSON.stringify({
    "messages": [
      {
        "from": "573144352014",
        "to": "573222340943",
        "messageId": "a28dd97c-1ffb-4fcf-99f1-0b557ed381da",
        "content": {
          "templateName": "poliza_proxima_vencer_propietario",
          "templateData": {
            "body": {
              "placeholders": [
                "Nikol Rodriguez",
                "3123123",
                "Calle 100c sur 7 45"
              ]
            },
            "header": {
              "type": "IMAGE",
              "mediaUrl": "https://res.cloudinary.com/dsr4y9xyl/image/upload/v1760451940/unnamed_1_jrfjkb.jpg"
            }
          },
          "language": "es_MX"
        },
        "callbackData": "Callback data"
      }
    ]
  });

  const requestOptions = {
    method: "POST",
    headers: myHeaders,
    body: raw,
    redirect: "follow"
  };

  fetch("https://qgmx9r.api.infobip.com/whatsapp/1/message/template", requestOptions)
    .then((response) => response.text())
    .then((result) => console.log(result))
    .catch((error) => console.error(error));
}

function guardarGestionRenovacion(datosRenovaciones, observaciones) {
  try {
    const lastRow = WareHouseRenovations.getLastRow();
    if (lastRow < 2) {
      Logger.log("Error: No hay datos en la hoja de renovaciones.");
      return "Error: No hay datos en la hoja de renovaciones.";
    } 
    const columnBData = WareHouseRenovations.getRange(2, 2, lastRow - 1, 1).getValues();
    let targetRowNum = -1;
    for (let i = 0; i < columnBData.length; i++) {
      try {
        const jsonData = JSON.parse(columnBData[i][0]);
        if (jsonData.poliza == datosRenovaciones.poliza) {
          targetRowNum = i + 2; // +2 porque empezamos desde fila 2
          break;
        }
      } catch (parseError) {
        Logger.log("Error parseando JSON en fila " + (i + 2) + ": " + parseError.message);
        continue;
      }
    }

    if (targetRowNum !== -1) {
      let = estadoGestion = observaciones.estadoGestion.trim()
      WareHouseRenovations.getRange(targetRowNum, 5).setValue(estadoGestion);
      WareHouseRenovations.getRange(targetRowNum, 6).setValue(JSON.stringify(datosRenovaciones));
      WareHouseRenovations.getRange(targetRowNum, 7).setValue(JSON.stringify(observaciones));

      Logger.log("Datos de renovación guardados exitosamente en fila " + targetRowNum + " para póliza " + datosRenovaciones.poliza);
      return "Gestión de renovación guardada exitosamente.";
    } else {
      Logger.log("Error: No se encontró la póliza: " + datosRenovaciones.poliza + " en la hoja de renovaciones.");
      return "Error: No se encontró la póliza para guardar la gestión de renovación.";
    }
  } catch (error) {
    Logger.log("Error al guardar la gestión de renovación: " + error.message);
    return "Error al guardar la gestión de renovación: " + error.message;
  }
}

function sendMailInmbiliariaBrocker() {
  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  myHeaders.append("Authorization", "Basic THVpc2FfU2FudG9zX01rdDpCb2xpMjAyMnZhci4=");

  const raw = JSON.stringify({
    "messages": [
      {
        "sender": "Ellibertador@correo.ellibertador.co",
        "destinations": [
          {
            "to": [
              {
                "destination": "cristian.mosquera@segurosbolivar.com",
                "placeholders": "{\"NombreBrIn\":\"INMOBILIARIA SALVATIERRA LTDA\",\"CANTIDAD_POLIZAS\":\"1\",\"ENLACE_AUTOGESTION\":\"https://libertador.com.co/cotizaciones/\",\"ENLACE_UNSUBSCRIBE\":\"https://libertador.com.co/cotizaciones/\"}"
              }
            ]
          }
        ],
        "content": {
          "subject": "Gestione sus Renovaciones en un Solo Click - El Libertador",
          "html": "<!DOCTYPE html>\n<html lang=\"es\">\n\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>Gestione sus Renovaciones en un Solo Click - El Libertador</title>\n    <style>\n        body, table, td, a {\n            -webkit-text-size-adjust: 100%;\n            -ms-text-size-adjust: 100%;\n            font-family: Arial, sans-serif;\n        }\n        table, td {\n            mso-table-lspace: 0pt;\n            mso-table-rspace: 0pt;\n        }\n        img {\n            -ms-interpolation-mode: bicubic;\n            border: 0;\n            height: auto;\n            line-height: 100%;\n            outline: none;\n            text-decoration: none;\n        }\n        a[x-apple-data-detectors] {\n            color: inherit !important;\n            text-decoration: none !important;\n            font-size: inherit !important;\n            font-family: inherit !important;\n            font-weight: inherit !important;\n            line-height: inherit !important;\n        }\n        body {\n            margin: 0;\n            padding: 0;\n            background-color: #f4f4f4;\n        }\n        .main-container {\n            background-color: #ffffff;\n            border-radius: 8px;\n            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);\n            max-width: 600px;\n            width: 100%;\n        }\n        .data-box {\n            background-color: #e8f5e9;\n            border-radius: 6px;\n            padding: 20px;\n        }\n        @media screen and (max-width: 600px) {\n            .main-container { width: 100% !important; border-radius: 0; }\n            .responsive-img { width: 100% !important; height: auto !important; }\n            .content-padding { padding: 20px !important; }\n            h1 { font-size: 20px !important; }\n        }\n    </style>\n</head>\n\n<body style=\"margin: 0; padding: 0; background-color: #f4f4f4;\">\n    <table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" style=\"table-layout: fixed; background-color: #f4f4f4;\">\n        <tr>\n            <td align=\"center\" style=\"padding: 20px 0;\">\n                <table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" class=\"main-container\">\n                    <tr>\n                        <td align=\"center\">\n                            <img src=\"https://res.cloudinary.com/dsr4y9xyl/image/upload/v1760451940/unnamed_1_jrfjkb.jpg\" alt=\"Renovación de Pólizas - El Libertador\" width=\"600\" class=\"responsive-img\" style=\"display: block; border-top-left-radius: 8px; border-top-right-radius: 8px;\">\n                        </td>\n                    </tr>\n                    <tr>\n                        <td class=\"content-padding\" style=\"padding: 30px 40px 10px 40px; color: #333333; font-size: 16px; line-height: 1.6;\">\n                            <p>Estimado(a) <strong>{{NombreBrIn}}</strong>,</p>\n                            <p>En <strong>El Libertador</strong> seguimos innovando para facilitar la gestión de sus pólizas.\n                            Ahora puede <strong>renovar, revisar y confirmar</strong> todas sus pólizas de arrendamiento desde una sola plataforma, con un solo clic.</p>\n                            <p>Controle sus renovaciones con total visibilidad, agilidad y respaldo. Hemos preparado el siguiente resumen con la información clave de su gestión actual.</p>\n                        </td>\n                    </tr>\n                    <tr>\n                        <td align=\"center\" style=\"padding: 10px 40px 25px 40px;\">\n                            <table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" class=\"data-box\">\n                                <tr>\n                                    <td align=\"center\" style=\"padding-bottom: 15px; font-size: 18px; color: #1e7e34; font-weight: bold; border-bottom: 2px solid #c8e6c9;\">\n                                        Resumen de Renovaciones Pendientes\n                                    </td>\n                                </tr>\n                                <tr>\n                                    <td style=\"padding: 15px 0 5px 0; font-size: 15px; color: #333333;\">\n                                        <strong>Pólizas a renovar (total):</strong>\n                                        <span style=\"float: right; font-size: 20px; font-weight: bold;\">{{CANTIDAD_POLIZAS}}</span>\n                                    </td>\n                                </tr>\n                                <tr>\n                                    <td style=\"padding: 5px 0; font-size: 15px; color: #333333;\">\n                                        <strong>Ajuste (IPC 2025):</strong>\n                                        <span style=\"float: right; font-size: 20px; color: #d32f2f; font-weight: bold;\">5,2%</span>\n                                    </td>\n                                </tr>\n                            </table>\n                        </td>\n                    </tr>\n                    <tr>\n                        <td align=\"center\" style=\"padding: 0 40px 30px 40px;\">\n                            <table border=\"0\" cellspacing=\"0\" cellpadding=\"0\" width=\"100%\" style=\"background-color: #1e7e34; border-radius: 6px; padding: 25px 20px;\">\n                                <tr>\n                                    <td align=\"center\">\n                                        <h1 style=\"margin: 0; font-size: 22px; color: #ffffff; font-weight: bold;\">¡Renueve todas sus pólizas en línea!</h1>\n                                        <p style=\"margin: 10px 0 20px; font-size: 14px; color: #c8e6c9;\">Desde nuestro portal podrá revisar y renovar fácilmente todas sus pólizas vigentes y próximas a vencer. En el adjunto encontrará el detalle completo de sus pólizas para que las renueve oportunamente.</p>\n                                        <table border=\"0\" cellspacing=\"0\" cellpadding=\"0\">\n                                            <tr>\n                                                <td align=\"center\" style=\"border-radius: 4px; background-color: #ffffff;\">\n                                                    <a href=\"{{ENLACE_AUTOGESTION}}\" target=\"_blank\" style=\"display: block; padding: 12px 25px; font-size: 16px; font-weight: bold; color: #1e7e34; text-decoration: none;\">✅ RENOVAR MIS PÓLIZAS</a>\n                                                </td>\n                                            </tr>\n                                        </table>\n                                        <hr style=\"border: 0; border-top: 1px solid #c8e6c9; width: 80%; margin: 20px auto;\">\n                                    </td>\n                                </tr>\n                            </table>\n                        </td>\n                    </tr>\n                    <tr>\n                        <td align=\"center\">\n                            <img src=\"https://res.cloudinary.com/dsr4y9xyl/image/upload/v1760451940/unnamed_dfrmuc.jpg\" alt=\"Protección y confianza - El Libertador\" width=\"600\" class=\"responsive-img\" style=\"display: block; border-bottom-left-radius: 8px; border-bottom-right-radius: 8px;\">\n                        </td>\n                    </tr>\n                    <tr>\n                        <td align=\"center\" style=\"padding: 20px 40px; font-size: 11px; line-height: 1.5; color: #888888; background-color: #ffffff;\">\n                            Copyright © 2024 <strong>INVESTIGACIONES Y COBRANZAS EL LIBERTADOR S.A.</strong><br>\n                            Dirección: CR 13 #26-45 Piso 16, Bogotá, Colombia 110111.<br>\n                            Si desea modificar cómo recibe estos correos, haga clic en:\n                            <a href=\"{{ENLACE_UNSUBSCRIBE}}\" target=\"_blank\" style=\"color: #1e7e34; text-decoration: underline; font-weight: bold;\">Cancelar suscripción</a>.\n                        </td>\n                    </tr>\n                </table>\n            </td>\n        </tr>\n    </table>\n</body>\n</html>",
          "defaultPlaceholders": "{\"NombreBrIn\":\"Default Broker\",\"CANTIDAD_POLIZAS\":\"0\",\"ENLACE_AUTOGESTION\":\"https://libertador.com.co/cotizaciones/\",\"ENLACE_UNSUBSCRIBE\":\"https://libertador.com.co/cotizaciones/\"}"
        }
      }
    ]
  });

  const requestOptions = {
    method: "POST",
    headers: myHeaders,
    body: raw,
    redirect: "follow"
  };

  fetch("https://qgmx9r.api.infobip.com/email/4/messages", requestOptions)
    .then((response) => response.text())
    .then((result) => console.log(result))
    .catch((error) => console.error(error));
}

function sendWhatsAppSarlaft() {
  // Obtener datos del cliente desde el modal
  const clienteNombre = document.getElementById('db_ASEGURADO').textContent.trim();
  const clienteCelular = document.getElementById('db_CELULAR').textContent.trim();

  if (!clienteCelular) {
    alert('No se encontró el número de celular del cliente.');
    return;
  }

  // Mensaje personalizado para actualización SARLAFT
  const mensaje = `Hola ${clienteNombre}, su SARLAFT está vencido (más de 3 años). Para continuar con la renovación de su póliza, necesitamos que actualice sus datos. Por favor, haga clic en el siguiente enlace para completar la actualización: [ENLACE_DE_ACTUALIZACION]`;

  // Configurar headers para WhatsApp API
  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  myHeaders.append("Authorization", "Basic THVpc2FfU2FudG9zX01rdDpCb2xpMjAyMnZhci4=");

  const raw = JSON.stringify({
    "from": "573144352014",
    "to": clienteCelular.replace(/\D/g, ''), // Limpiar el número
    "messageId": "sarlaft-update-" + Date.now(),
    "content": {
      "text": mensaje
    },
    "callbackData": "SARLAFT Update Request"
  });

  const requestOptions = {
    method: "POST",
    headers: myHeaders,
    body: raw,
    redirect: "follow"
  };

  // Enviar mensaje
  fetch("https://qgmx9r.api.infobip.com/whatsapp/1/message/text", requestOptions)
    .then((response) => response.text())
    .then((result) => {
      console.log('Mensaje WhatsApp enviado:', result);
      alert('Mensaje de actualización SARLAFT enviado exitosamente al cliente.');
    })
    .catch((error) => {
      console.error('Error al enviar mensaje WhatsApp:', error);
      alert('Error al enviar el mensaje. Por favor, inténtelo nuevamente.');
    });
}
