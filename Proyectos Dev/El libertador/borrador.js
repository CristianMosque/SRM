<script>
  let currentEtapaIndex = 0;
let table;
let currentLeadData = null;
let currentLeadIndexInTable = -1;
let leadActualEtapaGuardada = "";
let valorAsegurado;
let prima = 0;
let canon;
let periodicidad;
let allProducts = [];
let allFormsConfig = new Map();
let productosAsignados = "";
let nPagos;


let datosEtapasRenovaciones = {
    "Contacto Inicial y Datos": {
        id: '',
        poliza: '',
        solicitud: '',
        asegurado: '',
        tipoDocumento: '',
        documento: '',
        vigencia: '',
        vencimiento: '',
        dias: '',
        meses: '',
        tasa: '',
        canon: '',
        admon: '',
        valorAsegSep: '',
        valorAsegDyf: '',
        direccionRiesgo: '',
        telefono1: '',
        celular: '',
        email: '',
        destinoInmueble: '',
        segmento: '',
        ejecutivo: '',
        nombreBroker: '',
        correoBroker: '',
        msgAvisoRenovacion: '',
        msgGestion: '',
        conversacionRenovacion: '',
        esArrendatarioFallecido: false,
        datosContactoActualizados: false,
        resultadoGestion: '',
        observaciones: ''
    },
    "Validaciones y Sarlaft": {
        mantieneMismoCanon: false,
        nuevoCanon: '',
        nuevaAdministracion: '',
        sarlaft: '',
        fechaUltimoSarlaft: '',
        renovarSarlaft: '',
        checkCorreoEnviado: '',
        linkSarlaftEnviado: false,
        contacto: '',
        validacionContacto: '',
        estadoCliente: '',
        motivoNoRenovacion: '',
        validacionRenovacion: '',
        validacionMotivosNoRenovacion: '',
        observacionesSarlaft: ''
    },

    "Envio a Emision": {
        confirmacionCliente: false,
        nuevaPolizaEmitida: false,
        fechaEmision: '',
        correoEmisionEnviado: false,
        estadoGestion: '',
        observacionesEmision: ''
    }
};

let datosEtapasVida = {

  "Contacto Inicial y Datos": {
    nomAgt: '',
    emailCte: '',
    autorizaDatosPersonales: false,
    fechaNacimiento: '',
    tipoDocumento: '',
    observacionesPresentacion: '',
    genero: ''

  },
  "Cotización y Pre-Asegurabilidad": {
    periosidad: '',
    nPagosMensuales: '',
    admin: '',
    observacionesCotizacion: '',
    valorAseguradoVida: 0,
    primaVidaITP: 0,
    fechaCotizacionVida: ''
  },
  "Declaración de Asegurabilidad": {
    actividadesLicita: false,
    procesoPenal: false,
    frecuenciaDeportesAltoRiesgo: '',
    peso: '',
    estatura: '',
    imcCalculado: '',
    observacionImc: '',
    estadoAsegurabilidad: '',
    hipertensionArterial: false,
    colesterolTrigliceridosElevados: false,
    diabetes: false,
    enfermedadCoronariaInfarto: false,
    insuficienciaRenal: false,
    cancerTumores: false,
    derrameTrombosisCerebral: false,
    enfermedadesPsicologicasPsiquiatricas: false,
    sidaVih: false,
    pruebaVihPositiva: false,
    secuelasEnfermedadAccidente: '',
    diagnosticoEnfermedadFracturas: '',
    tratamientoAlcoholAlucinogenos: false,
    cirugiaProgramada: false,
    autorizacionInformacionMedica: false,
    fechaAsegurabilidad: '',
    sarlaft: ''
  },
  "Autorización de Descuento Débito": {
    canalDescuento: '',
    tipoDeCuenta: '',
    entidadBancaria: '',
    numeroCuentaDebito: '',
    fechaVencimientoTC: '',
    numeroCuotasTC: '',
    autorizaDescuentoAutomatico: false,
    entiendeMoraPrima: false,
    valorPrima: 0,
    fechaAutorizacionDebito: '',
    observacionesCierre: ''
  },
  "Beneficiarios y Autorizaciones": {
    nombreBeneficiario1: '',
    apellidoBeneficiario1: '',
    parentescoBeneficiario1: '',
    designacionBeneficiario1: 0,
    nombreBeneficiario2: '',
    apellidoBeneficiario2: '',
    parentescoBeneficiario2: '',
    designacionBeneficiario2: 0,
    nombreBeneficiario3: '',
    apellidoBeneficiario3: '',
    parentescoBeneficiario3: '',
    designacionBeneficiario3: 0,
    beneficiariosRegistrados: false,
    fechaRegistroBeneficiarios: '',
    franquiciaDescuento: '',

  },
  "Emisión de Póliza": {
    numeroCertificadoFinal: '',
    resultadoEmision: '',
    fechaVigenciaPoliza: '',
    polizaPrincipal: '',
    periodicidadPagoPoliza: '',
    confirmacionVentaSegurosBolivar: false,
    liderClavo: '',
    certificado: '',
    observacionesEmision: '',
    fechaEmisionPoliza: '',
    estadoPoliza: '',
    numeroContrato: ''
  }
};

let datosEtapasDesempleo = {
  "Contacto Inicial y Datos": {
    nomAgt: '',
    emailCte: '',
    autorizaDatosPersonales: false,
    tipoVinculacion: '',
    nombreEmpleador: '',
    confirmaCanon: '',
    canonArrendamiento: 0,
    costoProteccionMensual: 0,
    medioDebito: '',
    continuarVentaIndependiente: '',
    observacionesContacto: '',
    fechaNacimiento: '',
    tipoDocumento: '',
    tipoContratoLaboral: '',
    continuarVentaContrato12: '',
    continuarVentaContrato3: '',
    continuarVentaContrato4: '',
    continuarVentaContrato5: '',
    continuarVentaContrato6: ''
  },
  "Cotización y Pre-Asegurabilidad": {
    valorAseguradoDesempleo: 0,
    primaDesempleo: 0,
    fechaCotizacionDesempleo: '',
    autorizaDatosInd: false,
    ocupacionLicitaInd: false,
    procesadoPenalInd: false,
    otraOcupacionInd: '',
    otraOcupacionIndText: '',
    observacionesCotizacion: ''
  },
  "Declaración de Asegurabilidad": {
    autorizaInfoGeneral: false,
    observacionesNegociacion: ''
  },
  "Autorización de Descuento Débito": {
    canalDescuento: '',
    tipoDeCuenta: '',
    entidadBancaria: '',
    numeroCuentaDebito: '',
    fechaVencimientoTC: '',
    numeroCuotasTC: '',
    valorPrima: 0,
    autorizaDescuentoAutomatico: false,
    entiendeMoraPrima: false,
    fechaAutorizacionDebito: '',
    observacionesCierre: ''
  },
  "Beneficiarios y Autorizaciones": {
    continuarReiteracionInd: '',
    observacionesRectificacion: '',
    fechaRectificacion: ''
  },
  "Emisión de Póliza": {
    confirmacionVentaActivacion: '',
    fechaActivacionPoliza: '',
    seccion: '',
    producto: '',
    polizaPrincipal: '',
    tomador: '',
    nitLibertador: '',
    tipoEnvio: '',
    periodicidadPagoPoliza: 'MENSUAL',
    formaCobroPoliza: 'AUTOMÁTICO',
    fechaInicioVigencia: '',
    fechaFinVigencia: '',
    agente: '',
    moneda: '',
    polizaRenovable: '',
    periodoFacturacion: '',
    numeroSolicitud: '',
    fechaIngresoContrato: '',
    duracionContratoMeses: '',
    codigoPromotor: '',
    subproducto: '',
    localidadRiesgo: '',
    actividadLaboral: '',
    codigoOcupacion: '',
    opcion: '',
    alternativa: '',
    beneficiariosInfo: '',
    tipoDocumentoCliente: '',
    numeroDocumentoCliente: '',
    primerNombreCliente: '',
    segundoNombreCliente: '',
    primerApellidoCliente: '',
    segundoApellidoCliente: '',
    sexoCliente: '',
    fechaNacimientoCliente: '',
    direccionCliente: '',
    ciudadCorrespondenciaCliente: '',
    telefonoCliente: '',
    celularCliente: '',
    ciudadResidenciaCliente: '',
    departamentoCliente: '',
    tipoContratoLaboral: '',
    reiterarCoberturas: '',
    numeroPoliza: '',
    observacionesFinal: '',
    certificado: '75272',
  }
};

let activeDatosEtapas = null;

const positiveActions = [
  "Cliente acepta tratamiento de datos personales",
  "Cliente acepta Cotización",
  "Cliente Asegurable",
  "Cliente Autoriza Debito Automatico",
  "Cliente Valida Beneficiarios",
  "Confirmacion de venta"
];

const negativeActions = [
  "Cliente no contesta"
];

const etapaNombres = [
  "Contacto Inicial y Datos",
  "Cotización y Pre-Asegurabilidad",
  "Declaración de Asegurabilidad",
  "Autorización de Descuento Débito",
  "Beneficiarios y Autorizaciones",
  "Emisión de Póliza"
];

const opcionesResultadoGestion = [
  { value: "", text: "Seleccione...", action: "none" },
  { value: "Cliente acepta tratamiento de datos personales", text: "Cliente acepta tratamiento de datos personales", action: "advance", stages: ["Contacto Inicial y Datos"] },
  { value: "Cliente acepta Cotización", text: "Cliente acepta Cotización", action: "advance", stages: ["Cotización y Pre-Asegurabilidad"] },
  { value: "Cliente Asegurable", text: "Cliente Asegurable", action: "advance", stages: ["Declaración de Asegurabilidad"] },
  { value: "Cliente Autoriza Debito Automatico", text: "Cliente Autoriza Debito Automatico", action: "advance", stages: ["Autorización de Descuento Débito"] },
  { value: "Cliente descofia de compartir datos bancarios", text: "Cliente descofia de compartir datos bancarios", action: "advance", stages: ["Autorización de Descuento Débito"] },
  { value: "Cliente Valida Beneficiarios", text: "Cliente Valida Beneficiarios", action: "advance", stages: ["Beneficiarios y Autorizaciones"] },
  { value: "Confirmacion de venta", text: "Confirmacion de venta", action: "complete_lead", stages: ["Emisión de Póliza"] },
  { value: "Cliente no acepta tratamiento de datos personales", text: "Cliente no acepta tratamiento de datos personales", action: "desist" },
  { value: "Cliente no contesta", text: "Cliente no contesta", action: "desist" },
  { value: "Cliente ilocalizable", text: "Cliente ilocalizable", action: "desist" },
  { value: "Cliente no interesado", text: "Cliente no interesado", action: "desist" },
  { value: "Volver a llamar", text: "Volver a llamar", action: "stay" },
  { value: "No Asegurable", text: "No Asegurable", action: "desist" },
  { value: "Cliente no asegurable por edad", text: "Cliente no asegurable por edad", action: "desist" },
  { value: "Venta Cancelada", text: "Venta Cancelada", action: "desist" }
];

let customConfirmCallback = null;

function showCustomConfirm(message, callback) {
  Swal.fire({
    title: '¿Está seguro?',
    text: message,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#673ab7',
    cancelButtonColor: '#6c757d',
    confirmButtonText: 'Sí',
    cancelButtonText: 'No'
  }).then((result) => {
    if (result.isConfirmed) {
      callback(true);
    } else {
      callback(false);
    }
  });
}

function showSuccessAlert(message) {
  Swal.fire({
    icon: 'success',
    title: 'Ok',
    text: message,
    confirmButtonColor: '#673ab7'
  });
}

function showErrorAlert(message) {
  Swal.fire({
    icon: 'error',
    title: 'Error',
    text: message,
    confirmButtonColor: '#673ab7'
  });
}

function showWarningAlert(message, callback) {
  Swal.fire({
    icon: 'warning',
    title: 'Advertencia',
    text: message,
    showCancelButton: true,
    confirmButtonText: 'Sí, continuar',
    cancelButtonText: 'No, cancelar',
    confirmButtonColor: '#673ab7',
    cancelButtonColor: '#dc3545'
  }).then((result) => {
    if (result.isConfirmed) {
      callback(true);
    } else {
      callback(false);
    }
  });
}

function showWarningAlertbasic(message) {
  Swal.fire({
    icon: 'warning',
    title: 'Advertencia',
    text: message,
    confirmButtonColor: '#673ab7'
  });
}

function showLoadingSpinner(title = 'Cargando...', text = 'Por favor, espere...') {
  Swal.fire({
    title: title,
    text: text,
    allowOutsideClick: false,
    showConfirmButton: false,
    didOpen: () => {
      Swal.showLoading();
    }
  });
}

function hideLoadingSpinner() {
  Swal.close();
}

function loadLeadByIndex(index) {
  if (!table || index < 0 || index >= table.rows().count()) {
    showWarningAlertbasic("No hay más leads para cargar.");
    return;
  }

  const row = table.row(index);
  const rowNode = row.node();

  $(rowNode).find('#update').click();
}


function actualizarEtapaFunnel(currentEtapaVisible, highestReachedStageFromLead) {
  $('.progressbar li').removeClass('completed current-etapa highest-reached');

  const currentEtapaVisibleIndex = etapaNombres.indexOf(currentEtapaVisible);
  const highestReachedIndex = etapaNombres.indexOf(highestReachedStageFromLead);
  if (highestReachedIndex !== -1) {
    for (let i = 0; i <= highestReachedIndex; i++) {
      $(`#etapa${i + 1}`).addClass('highest-reached');
    }
  }
  if (currentEtapaVisibleIndex !== -1) {
    for (let i = 0; i < currentEtapaVisibleIndex; i++) {
      $(`#etapa${i + 1}`).addClass('completed');
    }
  }

  if (currentEtapaVisibleIndex !== -1) {
    $(`#etapa${currentEtapaVisibleIndex + 1}`).addClass('current-etapa');
  }

  $('.progressbar li').each(function () {
    const originalEtapaName = $(this).data('etapa-nombre');
    let displayEtapaName = originalEtapaName;

    if (productosAsignados === "Seguro de Desempleo") {
      if (originalEtapaName === "Beneficiarios y Autorizaciones") {
        displayEtapaName = "Rectificación de Datos";
      } else if (originalEtapaName === "Emisión de Póliza") {
        displayEtapaName = "Venta Desempleo";
      }
    }
    $(this).text(displayEtapaName);
    if (displayEtapaName.includes(' ')) {
      $(this).attr('title', displayEtapaName);
    } else {
      $(this).removeAttr('title');
    }
  });

  if (currentEtapaVisibleIndex === 0) {
    $('#BtnRetrocederEtapa').prop('disabled', true);
  } else {
    $('#BtnRetrocederEtapa').prop('disabled', false);
  }
  if (currentEtapaVisibleIndex === etapaNombres.length - 1) {
    $('#BtnAvanzarEtapa').prop('disabled', true);
  } else {
    $('#BtnAvanzarEtapa').prop('disabled', false);
  }
}


function generarSelectorResultado(etapaActual) {
  let selectHtml = `<div class="col-md-12 mb-3">
                            <label class="form-label">Resultado de Gestión</label>
                            <select class="form-select" name="resultadoGestion" required>
                                ${opcionesResultadoGestion.map(option => {
    if (!option.stages || option.stages.includes(etapaActual)) {
      return `<option value="${option.value}">${option.text}</option>`;
    }
    return ''
  }).join('')}
                            </select>
                        </div>`;
  return selectHtml;
}

const etapasConfig = {
  "Seguro de Vida": {
    "Contacto Inicial y Datos": {
      formHtml: (etapaActual) => `
                <form id="formContactoInicialVida">
                    <div class="row g-3">
                        <div class="col-12 mb-2"><div id="productosPresentadosCards"></div></div>
                        <div class="col-md-6 mb-2">
                            <label for="fechaNacimiento" class="form-label">Fecha de nacimiento</label>
                            <div class="input-group">
                                <input type="date" class="form-control" id="fechaNacimiento" name="fechaNacimiento" placeholder="AAAA-MM-DD" required>
                                <button type="button" class="btn btn-outline-primary" id="btnValidarEdad">Validar Edad</button>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <label for="tipoDocumento" class="form-label">Tipo de Documento</label>
                            <select class="form-select" id="tipoDocumento" name="tipoDocumento" >
                                <option value="">Seleccione...</option>
                                <option value="CC">Cédula de Ciudadanía</option>
                                <option value="CE">Cédula de Extranjería</option>
                            </select>
                        </div>
                        </div>
                           <div class="col-md-6">
                            <label for="genero" class="form-label">Genero</label>
                            <select class="form-select" id="genero" name="genero" >
                                <option value="">Seleccione...</option>
                                <option value="Femenino">Femenino</option>
                                <option value="Masculino">Masculino</option>
                            </select>
                        </div>
                    
                        <div class="col-12 mb-2">
                            <div class="card p-3 shadow-sm border-start border-4 border-primary">
                                <div class="d-flex align-items-center">
                                    <input class="form-check-input me-2" type="checkbox" id="aceptaDatosPersonalesSwitch" style="transform:scale(1.3);">
                                    <label class="form-check-label fw-semibold" for="aceptaDatosPersonalesSwitch" style="font-size:1.05rem;">
                                        Autorización de Tratamiento de Datos Personales (Cliente Acepta)
                                    </label>
                                    <button type="button" class="btn btn-info btn-sm ms-auto" id="btnAbrirGuionModal">
                                        <i class="bi bi-megaphone-fill me-2"></i> Leer Guion de Inicio
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-12 mb-2">${generarSelectorResultado(etapaActual)}</div>
                        <div class="col-12 mb-2">
                            <label for="observacionesPresentacion" class="form-label">Observaciones de primer contacto</label>
                            <textarea class="form-control" id="observacionesPresentacion" name="observacionesPresentacion" rows="3"></textarea>
                        </div>
                    </div>
                </form>
            `,
      botonesHtml: `
                <div class="d-flex justify-content-end mt-3">
                    <button type="button" id="BtnGuardarEtapa" class="btn btn-primary me-2">
                        <i class="bi bi-save"></i> Guardar
                    </button>
                </div>
            `
    },
    "Cotización y Pre-Asegurabilidad": {
      formHtml: (etapaActual) => `
                <form id="formPresentacionProductoVida">
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label class="form-label">Periodicidad</label>
                            <select class="form-select" name="periosidad" required>
                                <option value="">Seleccione...</option>
                                <option value="Mensual">Mensual</option>
                                <option value="Anual solo Vida">Anual solo Vida</option>
                            </select>
                        </div>
                        <div class="col-md-6 mb-3">
                            <label class="form-label">N° Pagos Mensuales</label>
                            <select class="form-select" name="nPagosMensuales" required>
                                <option value="">Seleccione...</option>
                                <option value="6">6 meses</option>
                                <option value="12">12 meses</option>
                                <option value="24">24 meses</option>
                                <option value="36">36 meses</option>
                            </select>
                        </div>
                   ${generarSelectorResultado(etapaActual)}
                        <div class="col-md-16 mb-3">
                            <label class="form-label">Observaciones</label>
                            <textarea class="form-control" name="observacionesCotizacion" rows="2"></textarea>
                        </div>
                    </div>
                </form>
            `,
      botonesHtml: `
                <div class="d-flex justify-content-between mt-3">
                 
                    <div>
                        <button type="button" id="BtnGuardarEtapa" class="btn btn-primary me-2">
                            <i class="bi bi-save"></i> Guardar
                        </button>
                    </div>
                </div>
            `
    },
    "Declaración de Asegurabilidad": {
      formHtml: (etapaActual) => `
                <div class="row g-2 mb-3">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="sarlaftCheckbox" name="sarlaft" value="true">
                  <label class="form-check-label" for="sarlaftCheckbox">
                    Verifica el Sarlaft
                  </label>
                </div>
                    <div class="col-12">
                        <div class="d-flex flex-row gap-2 justify-content-center">
                            <div class="card border-primary flex-fill text-center shadow-sm" style="min-width:120px;max-width:180px;">
                                <div class="card-body p-2">
                                    <button type="button" id="BtnAbrirFormularioAsegura" class="btn btn-primary w-100 fw-bold">
                                        <div>Paso 1</div>
                                        <div><i class="bi bi-file-earmark-text"></i> Declaración</div>
                                    </button>
                                </div>
                            </div>
                            <div class="card border-success flex-fill text-center shadow-sm" style="min-width:120px;max-width:180px;">
                                <div class="card-body p-2">
                                    <button type="button" id="BtnAbrirFormularioDinamico" class="btn btn-success w-100 fw-bold">
                                        <div>Paso 2</div>
                                        <div><i class="bi bi-heart-pulse"></i> Info Médica</div>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <form id="formNegociacionVida">
                    <div class="card p-3 shadow-sm border-start border-4 border-primary mb-2">
                        <div class="row">
                            <div class="col-md-6 mb-3">${generarSelectorResultado(etapaActual)}</div>
                            <div class="col-md-12 mb-3">
                                <label class="form-label">Observaciones de la Negociación</label>
                                <textarea class="form-control" name="observacionesNegociacion" rows="2" required></textarea>
                            </div>
                        </div>
                    </div>
                </form>
            `,
      botonesHtml: `
                <div class="d-flex justify-content-between mt-3">
                    <div>
                        <button type="button" id="BtnGuardarEtapa" class="btn btn-primary me-2">
                            <i class="bi bi-save"></i> Guardar
                        </button>
                    </div>
                </div>
            `
    },
    "Autorización de Descuento Débito": {
      formHtml: (etapaActual) => `
                <form id="formCierreVentaVida">
                    <div class="row">
                      
                        ${generarSelectorResultado(etapaActual)}
                        
                        <div class="col-md-12 mb-3">
                            <label class="form-label">Observaciones</label>
                            <textarea class="form-control" name="observacionesCierre" rows="3" required></textarea>
                        </div>
                    </div>
                </form>
            `,
      botonesHtml: `
                <div class="d-flex justify-content-between mt-3">
                 
                    <div>
                        <button type="button" id="BtnGuardarEtapa" class="btn btn-primary me-2">
                            <i class="bi bi-save"></i> Guardar
                        </button>
                    </div>
                       <button type="button" id="BtnAutorizacionDebitoGeneral" class="btn btn-primary">
                        Autorización de Descuentos
                    </button>
                  
                </div>
            `
    },
    "Beneficiarios y Autorizaciones": {
      formHtml: (etapaActual) => `
                <form id="formPostVentaVida">
                    <div class="row">
                        
                        ${generarSelectorResultado(etapaActual)}
                    
                        <div class="col-md-12 mb-3">
                            <label class="form-label">Observaciones</label>
                            <textarea class="form-control" name="observacionesPostVenta" rows="3" required></textarea>
                        </div>
                    </div>
                </form>
            `,
      botonesHtml: `
                <div class="d-flex justify-content-between mt-3">
                    <div>
                        <button type="button" id="BtnGuardarEtapa" class="btn btn-primary me-2">
                            <i class="bi bi-save"></i> Guardar
                        </button>
                    </div>
                    <div>
                        <button type="button" id="BtnAgregarBeneficiarios" class="btn btn-primary">
                            Agregar Beneficiarios
                        </button>
                    </div>
                </div>
            `
    },
    "Emisión de Póliza": {
      formHtml: (etapaActual) => `
                <form id="formEmisionPolizaVida">
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <label class="form-label">Fecha de Vigencia</label>
                            <input type="date" class="form-control" id="fechavigencia" name="fechaSeguimiento" required>
                        </div>
                        ${generarSelectorResultado(etapaActual)}
                    
                        <div class="col-md-12 mb-3">
                            <label class="form-label">Observacione</label>
                            <textarea class="form-control" name="observacionesPostVenta" rows="3" required></textarea>
                        </div>
                    </div>
                </form>
            `,
      botonesHtml: `
                <div class="d-flex justify-content-between mt-3">
                    <div>
                        <button type="button" id="BtnGuardarEtapaFin" class="btn btn-primary me-2">
                            <i class="bi bi-save"></i> Guardar
                        </button>
                    </div>
                    <div>
                        <button type="button" id="BtnterminaVenta" class="btn btn-primary">
                            Finalizar Venta
                        </button>
                    </div>
                </div>
            `
    }
  },
  "Seguro de Desempleo": {
    "Contacto Inicial y Datos": {
      formHtml: (etapaActual) => `
                <form id="formContactoInicialDesempleo">
                    <div class="row g-3">
                        <div class="col-12 mb-2"><div id="productosPresentadosCards"></div></div>
                          <div class="col-md-6 mb-2">
                            <label for="fechaNacimiento" class="form-label">Fecha de nacimiento</label>
                            <div class="input-group">
                                <input type="date" class="form-control" id="fechaNacimiento" name="fechaNacimiento" placeholder="AAAA-MM-DD" required>
                                <button type="button" class="btn btn-outline-primary" id="btnValidarEdad">Validar Edad</button>
                            </div>
                        </div>
                           <div class="col-md-6">
                            <label for="genero" class="form-label">Genero</label>
                            <select class="form-select" id="genero" name="genero" >
                                <option value="">Seleccione...</option>
                                <option value="Femenino">Femenino</option>
                                <option value="Masculino">Masculino</option>
                            </select>
                        </div>
                        <div class="col-md-6">
                            <label for="tipoDocumento" class="form-label">Tipo de Documento</label>
                            <select class="form-select" id="tipoDocumento" name="tipoDocumento" required>
                                <option value="">Seleccione...</option>
                                <option value="CC">Cédula de Ciudadanía</option>
                                <option value="CE">Cédula de Extranjería</option>
                                <option value="PAS">Pasaporte</option>
                                <option value="Nit">Nit</option>
                            </select>
                        </div>
                        <div class="col-12 mb-2">
                            <div class="card p-3 shadow-sm border-start border-4 border-primary">
                                <div class="d-flex align-items-center">
                                    <input class="form-check-input me-2" type="checkbox" id="aceptaDatosPersonalesSwitch" style="transform:scale(1.3);">
                                    <label class="form-check-label fw-semibold" for="aceptaDatosPersonalesSwitch" style="font-size:1.05rem;">
                                        Autorización de Tratamiento de Datos Personales (Cliente Acepta)
                                    </label>
                                    <button type="button" class="btn btn-info btn-sm ms-auto" id="btnAbrirFormularioDesempleoModal">
                                        <i class="bi bi-megaphone-fill me-2"></i> Abrir Autorizaciones
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-12 mb-2">${generarSelectorResultado(etapaActual)}</div>
                        <div class="col-12 mb-2">
                            <label for="observacionesPresentacion" class="form-label">Observaciones de primer contacto</label>
                            <textarea class="form-control" id="observacionesPresentacion" name="observacionesPresentacion" rows="3" required></textarea>
                        </div>
                    </div>
                </form>
            `,
      botonesHtml: `
                <div class="d-flex justify-content-end mt-3">
                    <button type="button" id="BtnGuardarEtapa" class="btn btn-primary me-2">
                        <i class="bi bi-save"></i> Guardar
                    </button>
                </div>
            `
    },
    "Cotización y Pre-Asegurabilidad": {
      formHtml: (etapaActual) => `
                <form id="formPresentacionProductoDesempleo">
                    <div class="row">

                      
                    
                        ${generarSelectorResultado(etapaActual)}
                        <div class="col-md-16 mb-3">
                            <label class="form-label">Observaciones</label>
                            <textarea class="form-control" name="observacionesCotizacion" rows="2"></textarea>
                        </div>
                    </div>
                </form>
            `,
      botonesHtml: `
                <div class="d-flex justify-content-between mt-3">
                  
                    <div>
                        <button type="button" id="BtnGuardarEtapa" class="btn btn-primary me-2">
                            <i class="bi bi-save"></i> Guardar
                        </button>
                    </div>
                    
                </div>
            `
    },
    "Declaración de Asegurabilidad": {
      formHtml: (etapaActual) => `
                <div class="row g-2 mb-3">
                    <div class="col-12">
                        <div class="d-flex flex-row gap-2 justify-content-center">
                            <div class="card border-primary flex-fill text-center shadow-sm" style="min-width:120px;max-width:180px;">
                                <div class="card-body p-2">
                                  <button type="button" class="btn btn-info" id="btnAbrirDeclaracionAsegurabilidadIndModal">
                                      Declaración Asegurabilidad.
                                  </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <form id="formNegociacionDesempleo">
                    <div class="card p-3 shadow-sm border-start border-4 border-primary mb-2">
                        <div class="row">
                            <div class="col-md-6 mb-3">${generarSelectorResultado(etapaActual)}</div>
                            <div class="col-md-12 mb-3">
                                <label class="form-label">Observaciones de la Negociación</label>
                                <textarea class="form-control" name="observacionesNegociacion" rows="2" required></textarea>
                            </div>
                        </div>
                    </div>
                </form>
            `,
      botonesHtml: `
                <div class="d-flex justify-content-between mt-3">
                    <div>
                        <button type="button" id="BtnGuardarEtapa" class="btn btn-primary me-2">
                            <i class="bi bi-save"></i> Guardar
                        </button>
                    </div>
                </div>
            `
    },
    "Autorización de Descuento Débito": {
      formHtml: (etapaActual) => `
                <form id="formCierreVentaDesempleo">
                    <div class="row">
                      
                        ${generarSelectorResultado(etapaActual)}
                        
                        <div class="col-md-12 mb-3">
                            <label class="form-label">Observaciones del Cierre</label>
                            <textarea class="form-control" name="observacionesCierre" rows="3" required></textarea>
                        </div>
                    </div>
                </form>
            `,
      botonesHtml: `
                <div class="d-flex justify-content-between mt-3">
                  <button type="button" id="BtnAutorizacionDebitoGeneral" class="btn btn-primary">
                        Autorización de Descuentos
                    </button>
                    <div>
                        <button type="button" id="BtnGuardarEtapa" class="btn btn-primary me-2">
                            <i class="bi bi-save"></i> Guardar
                        </button>
                    </div>
                  
                </div>
            `
    },
    "Beneficiarios y Autorizaciones": {
      formHtml: (etapaActual) => `
                <form id="formPostVentaDesempleo">
                    <div class="row">
                   
                        ${generarSelectorResultado(etapaActual)}
                    
                        <div class="col-md-12 mb-3">
                            <label class="form-label">Observaciones</label>
                            <textarea class="form-control" name="observacionesPostVenta" rows="3" required></textarea>
                        </div>
                    </div>
                </form>
            `,
      botonesHtml: `
                <div class="d-flex justify-content-between mt-3">
                 <div>
                        <button type="button" id="BtnReiterarCoberturasInd" class="btn btn-primary me-2">
                            Reiterar Coberturas Ind.
                        </button>
                     
                    </div>
                    <div>
                        <button type="button" id="BtnGuardarEtapa" class="btn btn-primary me-2">
                            <i class="bi bi-save"></i> Guardar
                        </button>
                    </div>
                   
                </div>
            `
    },
    "Emisión de Póliza": {
      formHtml: (etapaActual) => `
                <form id="formEmisionPolizaDesempleo">
                    <div class="row">
                    
                        ${generarSelectorResultado(etapaActual)}
                    
                        <div class="col-md-12 mb-3">
                            <label class="form-label">Observaciones </label>
                            <textarea class="form-control" name="observacionesPostVenta" rows="3" required></textarea>
                        </div>
                    </div>
                </form>
            `,
      botonesHtml: `
                <div class="d-flex justify-content-between mt-3">
                    <div>
                        <button type="button" id="BtnGuardarEtapaDes" class="btn btn-primary me-2">
                            <i class="bi bi-save"></i> Guardar
                        </button>
                    </div>
                    <div>
                        <button type="button" id="BtnFinalizarVentaDesempleo" class="btn btn-primary me-2">
                            Finalizar Venta Desempleo
                        </button>
                    
                    </div>
                </div>
            `
    }
  },
    "Renovaciones": {
        "Contacto Inicial y Datos": {
            formHtml: (etapaActual) => `
                <form id="formContactoInicialRenovaciones" class="needs-validation" novalidate>
                    <div class="row g-3">
                        <div class="col-12 mb-3">
                            <h5 class="text-primary fw-bold"><i class="fas fa-user-check me-2"></i>Verificación del Cliente</h5>
                            <div class="card p-3 shadow-sm">
                                <div class="mb-3">
                                    <label class="form-label d-flex align-items-center">
                                        <i class="fas fa-user-times me-2"></i>¿El tomador de la póliza ha fallecido?
                                    </label>
                                    <div class="form-check form-switch">
                                        <input class="form-check-input" type="checkbox" id="fallecidoSwitch" name="esArrendatarioFallecido">
                                        <label class="form-check-label" for="fallecidoSwitch">Marcar si el cliente falleció</label>
                                    </div>
                                    <small id="fallecidoHelp" class="form-text text-danger" style="display: none;">
                                        <i class="fas fa-exclamation-triangle me-1"></i>Esta acción detendrá el proceso de renovación.
                                    </small>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label d-flex align-items-center">
                                        <i class="fas fa-address-card me-2"></i>¿Los datos de contacto son correctos?
                                    </label>
                                    <div class="form-check form-switch">
                                        <input class="form-check-input" type="checkbox" id="datosValidosSwitch" name="datosContactoActualizados" required>
                                        <label class="form-check-label" for="datosValidosSwitch">Confirmar datos de contacto</label>
                                        <div class="invalid-feedback">Debes confirmar que los datos de contacto son correctos para continuar.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-12 mb-3">
                            <label for="observaciones" class="form-label d-flex align-items-center"><i class="fas fa-comment-alt me-2"></i>Observaciones del Contacto</label>
                            <textarea class="form-control" id="observaciones" name="observaciones" rows="3"></textarea>
                        </div>
                        <div class="col-12 mb-3">
                            ${generarSelectorResultado(etapaActual)}
                        </div>
                    </div>
                </form>
            `,
            botonesHtml: `
                <div class="d-flex justify-content-end mt-3">
                    <button type="button" id="BtnGuardarEtapa" class="btn btn-primary me-2"><i class="fas fa-save me-2"></i>Guardar Etapa</button>
                    <button type="button" id="BtnContinuarRenovacion" class="btn btn-success"><i class="fas fa-arrow-right me-2"></i>Continuar</button>
                </div>
            `
        },
        "Validaciones y Sarlaft": {
            formHtml: (etapaActual) => `
                <form id="formValidacionesRenovaciones" class="needs-validation" novalidate>
                    <div class="row g-3">
                        <div class="col-12 mb-3">
                            <h5 class="text-primary fw-bold"><i class="fas fa-file-invoice-dollar me-2"></i>Validación del Canon y Otro Sí</h5>
                            <div class="card p-3 shadow-sm">
                                <div class="mb-3">
                                    <label class="form-label d-flex align-items-center"><i class="fas fa-handshake me-2"></i>¿El cliente desea mantener el mismo canon?</label>
                                    <div class="form-check form-switch">
                                        <input class="form-check-input" type="checkbox" id="mismoCanonSwitch" name="mantieneMismoCanon">
                                        <label class="form-check-label" for="mismoCanonSwitch">Confirmar mismo canon</label>
                                    </div>
                                </div>
                                <div id="cambioCanonFields" style="display:none;" class="row g-3 mb-3">
                                    <div class="col-md-6">
                                        <label for="nuevoCanon" class="form-label">Nuevo Canon:</label>
                                        <input type="number" class="form-control" id="nuevoCanon" name="nuevoCanon" placeholder="Ej: 1500000">
                                    </div>
                                    <div class="col-md-6">
                                        <label for="nuevaAdmon" class="form-label">Nueva Administración:</label>
                                        <input type="number" class="form-control" id="nuevaAdmon" name="nuevaAdministracion" placeholder="Ej: 250000">
                                    </div>
                                    <div class="col-12">
                                        <button type="button" id="btnEnviarOtroSi" class="btn btn-info w-100">
                                            <i class="fas fa-paper-plane me-2"></i>Enviar Correo para Radicar Otro Sí
                                        </button>
                                        <div class="form-text text-muted mt-2">
                                            <i class="fas fa-info-circle me-1"></i>El sistema enviará un correo con el paquete para la firma del otro sí.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-12 mb-3">
                            <h5 class="text-primary fw-bold"><i class="fas fa-shield-alt me-2"></i>Revisión y Validación Sarlaft</h5>
                            <div class="card p-3 shadow-sm">
                                <div class="mb-3">
                                    <label class="form-label d-flex align-items-center"><i class="fas fa-exclamation-circle me-2"></i>¿Se requiere actualización de Sarlaft?</label>
                                    <div class="form-check form-switch">
                                        <input class="form-check-input" type="checkbox" id="requiereSarlaftSwitch" name="renovarSarlaft">
                                        <label class="form-check-label" for="requiereSarlaftSwitch">Marcar si requiere renovación de Sarlaft</label>
                                    </div>
                                </div>
                                <div class="mb-3">
                                    <button type="button" id="btnEnviarSarlaft" class="btn btn-warning w-100"><i class="fas fa-link me-2"></i>Generar y Enviar Link Sarlaft</button>
                                    <small class="form-text text-muted mt-2">
                                        <i class="fas fa-info-circle me-1"></i>Se enviará un correo al cliente con el link de diligenciamiento del Sarlaft.
                                    </small>
                                </div>
                            </div>
                        </div>
                        <div class="col-12 mb-3">
                            ${generarSelectorResultado(etapaActual)}
                        </div>
                    </div>
                </form>
            `,
            botonesHtml: `
                <div class="d-flex justify-content-end mt-3">
                    <button type="button" id="BtnGuardarEtapa" class="btn btn-primary me-2"><i class="fas fa-save me-2"></i>Guardar Etapa</button>
                    <button type="button" id="BtnContinuarRenovacion" class="btn btn-success"><i class="fas fa-arrow-right me-2"></i>Continuar</button>
                </div>
            `
        },
        "Envio a Emision": {
            formHtml: (etapaActual) => `
                <form id="formEnvioEmisionRenovaciones" class="needs-validation" novalidate>
                    <div class="row g-3">
                        <div class="col-12 mb-3">
                            <h5 class="text-primary fw-bold"><i class="fas fa-clipboard-list me-2"></i>Detalle de la Nueva Póliza</h5>
                            <div class="card p-3 shadow-sm">
                                <div class="mb-3">
                                    <p><strong>Asegurado:</strong> <span id="resumenAsegurado"></span></p>
                                    <p><strong>Canon:</strong> <span id="resumenCanon"></span></p>
                                    <p><strong>Nueva Administración:</strong> <span id="resumenAdmon"></span></p>
                                    <p><strong>Póliza Anterior:</strong> <span id="resumenPolizaAnterior"></span></p>
                                </div>
                                <div class="form-check form-switch mb-3">
                                    <input class="form-check-input" type="checkbox" id="confirmacionClienteSwitch" name="confirmacionCliente" required>
                                    <label class="form-check-label fw-bold" for="confirmacionClienteSwitch">
                                        <i class="fas fa-check-circle me-2 text-success"></i>El cliente acepta los detalles y autoriza la emisión.
                                    </label>
                                    <div class="invalid-feedback">Debes confirmar que el cliente acepta para poder emitir.</div>
                                </div>
                                <div class="col-12">
                                    <button type="button" id="btnEnviarCorreoEmision" class="btn btn-info w-100">
                                        <i class="fas fa-paper-plane me-2"></i>Enviar Correo de Emisión
                                    </button>
                                    <small class="form-text text-muted mt-2">
                                        <i class="fas fa-info-circle me-1"></i>Se enviará un correo de confirmación de emisión.
                                    </small>
                                </div>
                            </div>
                        </div>
                        <div class="col-12 mb-3">
                            ${generarSelectorResultado(etapaActual)}
                        </div>
                        <div class="col-12 mb-3">
                            <label for="observacionesEmision" class="form-label"><i class="fas fa-comment-alt me-2"></i>Observaciones de Emisión</label>
                            <textarea class="form-control" id="observacionesEmision" name="observacionesEmision" rows="3"></textarea>
                        </div>
                    </div>
                </form>
            `,
            botonesHtml: `
                <div class="d-flex justify-content-end mt-3">
                    <button type="button" id="BtnEmitirPoliza" class="btn btn-success"><i class="fas fa-share-square me-2"></i>Enviar a Emisión</button>
                </div>
            `
        }
    }

};

function updateLeadInfoDisplay() {


  if (!currentLeadData || !activeDatosEtapas) return;

  $("#LeadInfoDireccion").text(currentLeadData.direccion || 'N/A');
  $("#LeadInfoCiudad").text(currentLeadData.ciudad || 'N/A');
  $("#LeadInfoCorreo").text(currentLeadData.correo || 'N/A');
  $("#LeadInfoTelefono").text(currentLeadData.telefono || 'N/A');
  $("#LeadInfoIdentificacion").text((currentLeadData.tipoDocumento || '') + ' ' + (currentLeadData.id || 'N/A'));
  $("#LeadInfoNombre").text(currentLeadData.nombre || 'N/A');
  $("#LeadNombre").text(currentLeadData.nombre || 'N/A');
  $("#DLeadNombre").text(currentLeadData.nombre || 'N/A');
  $("#LeadInfoFechaAprobacion").text(currentLeadData.fechaAprobacion || 'N/A');
  $("#LeadInfoFechaRadicacion").text(currentLeadData.fechaRadicacion || 'N/A');
  const valorCanon = Number(currentLeadData.canon) || 0;
  $("#LeadInfoCanon").text(
    new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(Math.round(valorCanon))
  );

  $("#LeadInfoTipoInmueble").text(currentLeadData.tipoInmueble || 'N/A');
  $("#LeadInfoSolicitud").text(currentLeadData.numeroSolicitud || 'N/A');
  $("#LeadInfoPoliza").text(currentLeadData.poliza || 'N/A');

  const contactoInicialData = activeDatosEtapas["Contacto Inicial y Datos"] || {};
  if (contactoInicialData) {


    $('#edad').text(calcularEdad(contactoInicialData.fechaNacimiento || '') || 'N/A');
    if (!$('#fechaNacimiento').val()) { $('#fechaNacimiento').val(contactoInicialData.fechaNacimiento ? contactoInicialData.fechaNacimiento.split(' ')[0] : ''); }
    $('#tipoDocumento').val(contactoInicialData.tipoDocumento || '');
    $('#genero').val(contactoInicialData.genero || '');
    $('#aceptaDatosPersonalesSwitch').prop('checked', contactoInicialData.autorizaDatosPersonales || false);
    $('#observacionesPresentacion').val(contactoInicialData.observacionesPresentacion || '');

    $('#nombreCliente').text(currentLeadData.nombre || '');
    $('#nombreClienteIndependiente').text(currentLeadData.nombre || '');

    $('#nombreClienteContrato12').text(currentLeadData.nombre || 'N/A');
    $('#nombreClienteContrato3').text(currentLeadData.nombre || 'N/A');
    $('#nombreClienteContrato4').text(currentLeadData.nombre || 'N/A');
    $('#nombreClienteContrato5').text(currentLeadData.nombre || 'N/A');
    $('#nombreClienteContrato6').text(currentLeadData.nombre || 'N/A');


    $(`input[name="autorizaDatos"][value="${contactoInicialData.autorizaDatosPersonales === true ? 'si' : 'no'}"]`).prop('checked', true);
    $('#correoElectronicoDM').val(contactoInicialData.emailCte || currentLeadData.correo);
    $('#nombreEmpleador').val(contactoInicialData.nombreEmpleador || '');
    $(`input[name="tipoVinculacion"][value="${contactoInicialData.tipoVinculacion || ''}"]`).prop('checked', true);
    $(`input[name="confirmaCanon"][value="${contactoInicialData.confirmaCanon === true ? 'si' : 'no'}"]`).prop('checked', true);
    $('[name="canonArrendamientoDM"]').val(contactoInicialData.canonArrendamiento || '');
    $('[name="costoProteccionDM"]').text(new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(contactoInicialData.costoProteccionMensual || 0));
    $('#medioDebito').val(contactoInicialData.medioDebito || '');
    $(`input[name="continuarVentaIndependiente"][value="${contactoInicialData.continuarVentaIndependiente === true ? 'si' : 'no'}"]`).prop('checked', true);

  } else {
    $('#edad').text('N/A');
    $('#fechaNacimiento').val('');
    $('#genero').val('');
    $('#tipoDocumento').val('');
    $('#aceptaDatosPersonalesSwitch').prop('checked', false);
    $('#observacionesPresentacion').val('');
    $('#nombreClienteContrato3').text('');
    $('#nombreClienteContrato4').text('');
    $('#nombreClienteContrato5').text('');
    $('#nombreClienteContrato6').text('');

    $('#nombreCliente').text('');
    $('#nombreClienteIndependiente').text('');
    $(`input[name="autorizaDatos"]`).prop('checked', false);
    $('#correoElectronicoDM').val('');
    $('#nombreEmpleador').val('');
    $('input[name="tipoVinculacion"]').prop('checked', false);
    $('input[name="confirmaCanon"]').prop('checked', false);
    $('[name="canonArrendamientoDM"]').val('');
    $('[name="costoProteccionDM"]').text('N/A');
    $('#medioDebito').val('');
    $('input[name="continuarVentaIndependiente"]').prop('checked', false);
  }

  const cotizacionData = activeDatosEtapas["Cotización y Pre-Asegurabilidad"] || {};
  const contactoDataParaDesempleoCotizacion = activeDatosEtapas["Contacto Inicial y Datos"] || {};

  let primaVidaITPCalculada = (productosAsignados === "Seguro de Vida") ? (cotizacionData.primaVidaITP || 0) : 0;

  if (cotizacionData || (productosAsignados === "Seguro de Desempleo" && contactoDataParaDesempleoCotizacion)) {
    $('#valorAseguradoVida').text(new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(cotizacionData.valorAseguradoVida || 0));
    $('#primaVidaITP').text(new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(primaVidaITPCalculada));
    $('#fechaCotizacionVida').text(cotizacionData.fechaCotizacionVida || 'N/A');

    $('#valorAseguradoProteccionGastos').text(new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(contactoDataParaDesempleoCotizacion.canonArrendamiento || 0));
    $('#primaProteccionGastosMensual').text(new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(contactoDataParaDesempleoCotizacion.costoProteccionMensual || 0));
    $('#fechaCotizacionDesempleo').text(getCurrentDateTimeFormatted().split(' ')[0] || 'N/A');

    if (productosAsignados === "Seguro de Vida") {
      $('#formPresentacionProductoVida select[name="periosidad"]').val(cotizacionData.periosidad || '');
      $('#formPresentacionProductoVida select[name="nPagosMensuales"]').val(cotizacionData.nPagosMensuales || '');
      $('#formPresentacionProductoVida input[name="admin"]').val(cotizacionData.admin || '');
      $('#formPresentacionProductoVida textarea[name="observacionesCotizacion"]').val(cotizacionData.observacionesCotizacion || '');
    } else if (productosAsignados === "Seguro de Desempleo") {
      $('#formPresentacionProductoDesempleo input[name="admin"]').val(cotizacionData.admin || '');
      $('#formPresentacionProductoDesempleo textarea[name="observacionesCotizacion"]').val(cotizacionData.observacionesCotizacion || '');
    }

    $(`input[name="autorizaDatosInd"][value="${cotizacionData.autorizaDatosInd === true ? 'si' : 'no'}"]`).prop('checked', true);
    $(`input[name="ocupacionLicitaInd"][value="${cotizacionData.ocupacionLicitaInd === true ? 'si' : 'no'}"]`).prop('checked', true);
    $(`input[name="procesadoPenalInd"][value="${cotizacionData.procesadoPenalInd === true ? 'si' : 'no'}"]`).prop('checked', true);
    if (typeof cotizacionData.otraOcupacionInd === 'string' && cotizacionData.otraOcupacionInd !== 'false' && cotizacionData.otraOcupacionInd !== 'true' && cotizacionData.otraOcupacionInd !== '') {
      $(`input[name="otraOcupacionInd"][value="otro"]`).prop('checked', true);
    } else if (cotizacionData.otraOcupacionInd === false || cotizacionData.otraOcupacionInd === 'no') {
      $(`input[name="otraOcupacionInd"][value="no"]`).prop('checked', true);
    } else {
      $(`input[name="otraOcupacionInd"]`).prop('checked', false);
    }
    $('#otraOcupacionIndText').val(cotizacionData.otraOcupacionIndText || '');

  } else {
    $('#valorAseguradoVida').text('N/A');
    $('#primaVidaITP').text('N/A');
    $('#fechaCotizacionVida').text('N/A');
    $('#valorAseguradoProteccionGastos').text('N/A');
    $('#primaProteccionGastosMensual').text('N/A');
    $('#fechaCotizacionDesempleo').text('N/A');

    $('#formPresentacionProductoVida select[name="periosidad"]').val('');
    $('#formPresentacionProductoVida select[name="nPagosMensuales"]').val('');
    $('#formPresentacionProductoVida input[name="admin"]').val('');
    $('#formPresentacionProductoVida textarea[name="observacionesCotizacion"]').val('');

    $('#formPresentacionProductoDesempleo input[name="admin"]').val('');
    $('#formPresentacionProductoDesempleo textarea[name="observacionesCotizacion"]').val('');

    $('input[name="autorizaDatosInd"]').prop('checked', false);
    $('input[name="ocupacionLicitaInd"]').prop('checked', false);
    $('input[name="procesadoPenalInd"]').prop('checked', false);
    $('input[name="otraOcupacionInd"]').prop('checked', false);
    $('#otraOcupacionIndText').val('');
  }

  const asegurabilidadData = activeDatosEtapas["Declaración de Asegurabilidad"] || {};

  $('#collapseAsegurabilidad .accordion-body > table').hide();
  $('#collapseAsegurabilidad .form-check.form-switch').hide();
  $('#collapseAsegurabilidad p.text-muted.text-end').hide();
  $('#asegurabilidadDesempleoContent').hide();

  if (productosAsignados === "Seguro de Vida") {
    $('#collapseAsegurabilidad .accordion-body > table').show();
    $('#collapseAsegurabilidad .form-check.form-switch').show();
    $('#collapseAsegurabilidad p.text-muted.text-end').show();

    $('#IMC').text(asegurabilidadData.imcCalculado || 'N/A');
    $('#sarlaftCheckbox').prop('checked', asegurabilidadData.sarlaft || false);
    $('#sarlaftEstado').text(asegurabilidadData.sarlaft === true ? 'OK' : 'Pendiente');


    $('#situacionMedica').text(asegurabilidadData.estadoAsegurabilidad || 'N/A');
    $('#fechaAsegurabilidad').text(asegurabilidadData.fechaAsegurabilidad || 'N/A');
    $('#toggleAsegurable').prop('checked', asegurabilidadData.estadoAsegurabilidad === 'ASEGURABLE');

    if (asegurabilidadData.actividadesLicita === true) {
      $(`input[name="pregunta1Licito"][value="si"]`).prop('checked', true);
    } else {
      $(`input[name="pregunta1Licito"]`).prop('checked', false);
    }

    if (asegurabilidadData.procesoPenal === true) {
      $(`input[name="pregunta2ProcesoPenal"][value="si"]`).prop('checked', true);
    } else {
      $(`input[name="pregunta2ProcesoPenal"]`).prop('checked', false);
    }
    $('#frecuenciaDeporte').val(asegurabilidadData.frecuenciaDeportesAltoRiesgo || '');

    $('#peso').val(asegurabilidadData.peso || '');
    $('#estatura').val(asegurabilidadData.estatura || '');
    $('#imcCalculado').val(asegurabilidadData.imcCalculado || '');
    $('#observacionImc').val(asegurabilidadData.observacionImc || '');
    $('#asegurable').val(asegurabilidadData.estadoAsegurabilidad || '');
    $('#preguntaHipertensionSi').prop('checked', asegurabilidadData.hipertensionArterial || false);
    $('#preguntaColesterolSi').prop('checked', asegurabilidadData.colesterolTrigliceridosElevados || false);
    $('#preguntaDiabetesSi').prop('checked', asegurabilidadData.diabetes || false);
    $('#preguntaCoronariaSi').prop('checked', asegurabilidadData.enfermedadCoronariaInfarto || false);
    $('#preguntaInsuficienciaRenalSi').prop('checked', asegurabilidadData.insuficienciaRenal || false);
    $('#preguntaCancerSi').prop('checked', asegurabilidadData.cancerTumores || false);
    $('#preguntaDerrameCerebralSi').prop('checked', asegurabilidadData.derrameTrombosisCerebral || false);
    $('#preguntaPsicologicasSi').prop('checked', asegurabilidadData.enfermedadesPsicologicasPsiquiatricas || false);
    $('#preguntaSidaSi').prop('checked', asegurabilidadData.sidaVih || false);
    $('#preguntaVihPositivaSi').prop('checked', asegurabilidadData.pruebaVihPositiva || false);

    if (asegurabilidadData.secuelasEnfermedadAccidente === true) {
      $('#preguntaSecuelasSi').prop('checked', true);
    } else if (asegurabilidadData.secuelasEnfermedadAccidente === false) {
      $('#preguntaSecuelasNo').prop('checked', true);
    } else if (typeof asegurabilidadData.secuelasEnfermedadAccidente === 'string' && asegurabilidadData.secuelasEnfermedadeAccidente !== '') {
      $('#preguntaSecuelasOtro').prop('checked', true);
      $('#otroSecuelas').val(asegurabilidadData.secuelasEnfermedadAccidente);
    } else {
      $('input[name="preguntaSecuelas"]').prop('checked', false);
      $('#otroSecuelasContainer').hide();
      $('#otroSecuelas').val('').prop('required', false);
    }
    if (asegurabilidadData.diagnosticoEnfermedadFracturas === true) {
      $('#preguntaDiagnosticoEnfermedadSi').prop('checked', true);
    } else if (asegurabilidadData.diagnosticoEnfermedadFracturas === false) {
      $('#preguntaDiagnosticoEnfermedadNo').prop('checked', true);
    } else if (typeof asegurabilidadData.diagnosticoEnfermedadFracturas === 'string' && asegurabilidadData.diagnosticoEnfermedadeFracturas !== '') {
      $('#preguntaDiagnosticoEnfermedadOtro').prop('checked', true);
      $('#otroDiagnosticoEnfermedad').val(asegurabilidadData.diagnosticoEnfermedadFracturas);
    } else {
      $('input[name="preguntaDiagnosticoEnfermedad"]').prop('checked', false);
      $('#otroDiagnosticoEnfermedadContainer').hide();
      $('#otroDiagnosticoEnfermedad').val('').prop('required', false);
    }
    const secuelasEsOtro = typeof asegurabilidadData.secuelasEnfermedadAccidente === 'string' && asegurabilidadData.secuelasEnfermedadAccidente !== 'false' && asegurabilidadData.secuelasEnfermedadAccidente !== 'true' && asegurabilidadData.secuelasEnfermedadAccidente !== '';
    const diagnosticoEsOtro = typeof asegurabilidadData.diagnosticoEnfermedadFracturas === 'string' && asegurabilidadData.diagnosticoEnfermedadFracturas !== 'false' && asegurabilidadData.diagnosticoEnfermedadFracturas !== 'true' && asegurabilidadData.diagnosticoEnfermedadFracturas !== '';

    if (secuelasEsOtro || diagnosticoEsOtro) {
      $('#programaCita').text('SÍ');
    } else {
      $('#programaCita').text('NO');
    }

    $('#preguntaAlcoholismoSi').prop('checked', asegurabilidadData.tratamientoAlcoholAlucinogenos || false);
    $('#preguntaCirugiaSi').prop('checked', asegurabilidadData.cirugiaProgramada || false);
    $('#autorizacionInfoMedica').prop('checked', asegurabilidadData.autorizacionInformacionMedica || false);

  } else if (productosAsignados === "Seguro de Desempleo") {
    $('#asegurabilidadDesempleoContent').show();

    $('#autorizaDatosIndDisplay').text(cotizacionData.autorizaDatosInd ? 'Sí' : 'No');
    $('#ocupacionLicitaIndDisplay').text(cotizacionData.ocupacionLicitaInd ? 'Sí' : 'No');
    $('#procesadoPenalIndDisplay').text(cotizacionData.procesadoPenalInd ? 'Sí' : 'No');
    $('#otraOcupacionIndDisplay').text(cotizacionData.otraOcupacionIndText || (cotizacionData.otraOcupacionInd === 'no' ? 'No' : 'N/A'));
    $('#autorizaInfoGeneralDisplay').text(asegurabilidadData.autorizaInfoGeneral ? 'Sí' : 'No');
    $('#observacionesNegociacionDisplay').text(asegurabilidadData.observacionesNegociacion || 'N/A');

    $(`input[name="autorizaDatosInd"][value="${cotizacionData.autorizaDatosInd === true ? 'si' : 'no'}"]`).prop('checked', true);
    $(`input[name="ocupacionLicitaind"][value="${cotizacionData.ocupacionLicitaInd === true ? 'si' : 'no'}"]`).prop('checked', true);
    $(`input[name="procesadoPenalind"][value="${cotizacionData.procesadoPenalInd === true ? 'si' : 'no'}"]`).prop('checked', true);
    $(`input[name="otraOcupacionInd"][value="${cotizacionData.otraOcupacionInd || ''}"]`).prop('checked', true);
    $('#otraOcupacionIndText').val(cotizacionData.otraOcupacionIndText || '');
    $(`input[name="autorizaInfoGeneral"][value="${asegurabilidadData.autorizaInfoGeneral === true ? 'si' : 'no'}"]`).prop('checked', true);
    $('#autorizacionInfoGeneralForm textarea[name="observacionesNegociacion"]').val(asegurabilidadData.observacionesNegociacion || '');
  } else {
    $('#IMC').text('N/A');
    $('#sarlaftEstado').text('N/A');
    $('#situacionMedica').text('N/A');
    $('#fechaAsegurabilidad').text('N/A');
    $('#toggleAsegurable').prop('checked', false);

    $('input[name="pregunta1Licito"]').prop('checked', false);
    $('input[name="pregunta2ProcesoPenal"]').prop('checked', false);
    $('#frecuenciaDeporte').val('');

    $('#peso').val('');
    $('#estatura').val('');
    $('#imcCalculado').val('');
    $('#observacionImc').val('');
    $('#asegurable').val('');
    $('#preguntaHipertensionSi').prop('checked', false);
    $('#preguntaColesterolSi').prop('checked', false);
    $('#preguntaDiabetesSi').prop('checked', false);
    $('#preguntaCoronariaSi').prop('checked', false);
    $('#preguntaInsuficienciaRenalSi').prop('checked', false);
    $('#preguntaCancerSi').prop('checked', false);
    $('#preguntaDerrameCerebralSi').prop('checked', false);
    $('#preguntaPsicologicasSi').prop('checked', false);
    $('#preguntaSidaSi').prop('checked', false);
    $('#preguntaVihPositivaSi').prop('checked', false);
    $('input[name="preguntaSecuelas"]').prop('checked', false);
    $('#otroSecuelas').val('');
    $('input[name="preguntaDiagnosticoEnfermedad"]').prop('checked', false);
    $('#otroDiagnosticoEnfermedad').val('');
    $('#preguntaAlcoholismoSi').prop('checked', false);
    $('#preguntaCirugiaSi').prop('checked', false);
    $('#autorizacionInfoMedica').prop('checked', false);

    $('#autorizaDatosIndDisplay').text('N/A');
    $('#ocupacionLicitaIndDisplay').text('N/A');
    $('#procesadoPenalIndDisplay').text('N/A');
    $('#otraOcupacionIndDisplay').text('N/A');
    $('input[name="autorizaInfoGeneral"]').prop('checked', false);
    $('#observacionesNegociacion').val('');
  }

  const debitoData = activeDatosEtapas["Autorización de Descuento Débito"] || {};
  if (debitoData) {

    let numeroCuenta = debitoData.numeroCuentaDebito || 'N/A';
    if (numeroCuenta !== 'N/A' && numeroCuenta.length > 4) {
      numeroCuenta = '**** **** **** ' + numeroCuenta.slice(-4);
    }
    $('#numeroTarjeta').text(numeroCuenta);

    $('#bancoDebito').text(debitoData.entidadBancaria || 'N/A');
    $('#aceptaDebito').text(debitoData.autorizaDescuentoAutomatico ? 'Sí' : 'No');
    $('#fechaDebito').text(debitoData.fechaAutorizacionDebito || 'N/A');

    $('#canalDescuento').val(debitoData.canalDescuento || '');
    $('#entidad').val(debitoData.entidadBancaria || '');
    $('#tipo').val(debitoData.tipoDeCuenta || '');
    $('#numeroCuentaDebito').val(numeroCuenta || '');
    $('#fechaVencimiento').val(debitoData.fechaVencimientoTC || '');
    $('#numeroCuotas').val(debitoData.numeroCuotasTC || '');
    $('#autorizoDescuentoDebito').prop('checked', debitoData.autorizaDescuentoAutomatico || false);
    $('#entiendeMora').prop('checked', debitoData.entiendeMoraPrima || false);
    if (productosAsignados === "Seguro de Vida") {
      $('#montoVenta').val(primaVidaITPCalculada);
      $('#valorPrima').val(Math.round(primaVidaITPCalculada));
    }
    $('#observacionesCierre').val(debitoData.observacionesCierre || '');

    $('#textoAutorizacionCanal').text(debitoData.canalDescuento || '________');
    $('#textoAutorizacionNumeroCuenta').text(numeroCuenta || '________');
    $('#textoAutorizacionEntidad').text(debitoData.entidadBancaria || '________________');
    $('#textoAutorizacionPrima').text(new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(productosAsignados === "Seguro de Vida" ? primaVidaITPCalculada : (debitoData.valorPrima || 0)));


  } else {
    $('#numeroTarjeta').text('N/A');
    $('#bancoDebito').text('N/A');
    $('#aceptaDebito').text('N/A');
    $('#fechaDebito').text('N/A');

    $('#canalDescuento').val('');
    $('#entidad').val('');
    $('#tipo').val('');
    $('#numeroCuentaDebito').val('');
    $('#fechaVencimiento').val('');
    $('#numeroCuotas').val('');
    $('#autorizoDescuentoDebito').prop('checked', false);
    $('#entiendeMora').prop('checked', false);
    $('#montoVenta').val('');
    $('#observacionesCierre').val('');
    $('#tarjetaCreditoFields').hide();
  }

  const beneficiariosData = activeDatosEtapas["Beneficiarios y Autorizaciones"] || {};
  const contactoDataForLaboralInfo = activeDatosEtapas["Contacto Inicial y Datos"] || {};

  $('#collapseBeneficiarios .accordion-body > table').hide();
  $('#collapseBeneficiarios .form-check.form-switch').hide();
  $('#collapseBeneficiarios p.text-muted.text-end').hide();
  $('#infoLaboralDesempleoContent').hide();

  if (productosAsignados === "Seguro de Vida") {
    $('#collapseBeneficiarios .accordion-body > table').show();
    $('#collapseBeneficiarios .form-check.form-switch').show();
    $('#collapseBeneficiarios p.text-muted.text-end').show();

    $('#beneficiario1').text(beneficiariosData.nombreBeneficiario1 && beneficiariosData.apellidoBeneficiario1 ? `${beneficiariosData.nombreBeneficiario1} ${beneficiariosData.apellidoBeneficiario1}` : 'N/A');
    $('#porcentaje1').text(beneficiariosData.designacionBeneficiario1 ? `${beneficiariosData.designacionBeneficiario1}%` : 'N/A');
    $('#beneficiario2').text(beneficiariosData.nombreBeneficiario2 && beneficiariosData.apellidoBeneficiario2 ? `${beneficiariosData.nombreBeneficiario2} ${beneficiariosData.apellidoBeneficiario2}` : 'N/A');
    $('#porcentaje2').text(beneficiariosData.designacionBeneficiario2 ? `${beneficiariosData.designacionBeneficiario2}%` : 'N/A');
    $('#beneficiario3').text(beneficiariosData.nombreBeneficiario3 && beneficiariosData.apellidoBeneficiario3 ? `${beneficiariosData.nombreBeneficiario3} ${beneficiariosData.apellidoBeneficiario3}` : 'N/A');
    $('#porcentaje3').text(beneficiariosData.designacionBeneficiario3 ? `${beneficiariosData.designacionBeneficiario3}%` : 'N/A');
    $('#fechaBeneficiarios').text(beneficiariosData.fechaRegistroBeneficiarios || 'N/A');
    $('#toggleBeneficiarios').prop('checked', beneficiariosData.beneficiariosRegistrados || false);

    $('#nombreBeneficiario1').val(beneficiariosData.nombreBeneficiario1 || '');
    $('#apellidosBeneficiario1').val(beneficiariosData.apellidoBeneficiario1 || '');
    $('#parentescoBeneficiario1').val(beneficiariosData.parentescoBeneficiario1 || '');
    $('#designacionBeneficiario1').val(beneficiariosData.designacionBeneficiario1 || '');
    $('#nombreBeneficiario2').val(beneficiariosData.nombreBeneficiario2 || '');
    $('#apellidosBeneficiario2').val(beneficiariosData.apellidoBeneficiario2 || '');
    $('#parentescoBeneficiario2').val(beneficiariosData.parentescoBeneficiario2 || '');
    $('#designacionBeneficiario2').val(beneficiariosData.designacionBeneficiario2 || '');
    $('#nombreBeneficiario3').val(beneficiariosData.nombreBeneficiario3 || '');
    $('#apellidosBeneficiario3').val(beneficiariosData.apellidoBeneficiario3 || '');
    $('#parentescoBeneficiario3').val(beneficiariosData.parentescoBeneficiario3 || '');
    $('#designacionBeneficiario3').val(beneficiariosData.designacionBeneficiario3 || '');

  } else if (productosAsignados === "Seguro de Desempleo") {
    $('#infoLaboralDesempleoContent').show();

    $('#tipoVinculacionDisplay').text(contactoDataForLaboralInfo.tipoVinculacion || 'N/A');
    $('#tipoVinculacionDisplay1').text(contactoDataForLaboralInfo.tipoVinculacion || 'N/A');
    $('#nombreBeneficiarioDisplay').text(currentLeadData.nombre || 'N/A');
    $('#nombreEmpleadorDisplay').text(contactoDataForLaboralInfo.nombreEmpleador || 'N/A');
    $('#medioDebitoDisplay').text(contactoDataForLaboralInfo.medioDebito || 'N/A');
    $('#continuarVentaIndependienteDisplay').text(contactoDataForLaboralInfo.continuarVentaIndependiente ? 'Sí' : 'No');

    $('#nombreClienteCoberturaInd').text(currentLeadData.nombre || 'XXXXXX');
    $('#continuarInd').val(beneficiariosData.continuarReiteracionInd || '');
    $('textarea[name="observacionesPostVenta"]').val(beneficiariosData.observacionesRectificacion || "");
    $('input[name="fechaSeguimiento"]').val(beneficiariosData.fechaRectificacion || '');
    $('input[name="detallePostVenta"]').val(beneficiariosData.detallePostVenta || '');

  } else {
    $('#beneficiario1').text('N/A');
    $('#porcentaje1').text('N/A');
    $('#beneficiario2').text('N/A');
    $('#porcentaje2').text('N/A');
    $('#benefici3').text('N/A');
    $('#porcentaje3').text('N/A');
    $('#fechaBeneficiarios').text('N/A');
    $('#toggleBeneficiarios').prop('checked', false);

    $('#nombreBeneficiario1').val('');
    $('#apellidosBeneficiario1').val('');
    $('#parentescoBeneficiario1').val('');
    $('#designacionBeneficiario1').val('');
    $('#nombreBeneficiario2').val('');
    $('#apellidosBeneficiario2').val('');
    $('#parentescoBeneficiario2').val('');
    $('#designacionBeneficiario2').val('');
    $('#nombreBeneficiario3').val('');
    $('#apellidosBeneficiario3').val('');
    $('#parentescoBeneficiario3').val('');
    $('#designacionBeneficiario3').val('');

    $('#tipoVinculacionDisplay').text('N/A');
    $('#tipoVinculacionDisplay1').text('N/A');
    $('#nombreEmpleadorDisplay').text('N/A');
    $('#medioDebitoDisplay').text('N/A');
    $('#continuarVentaIndependienteDisplay').text('N/A');

    $('#nombreClienteCoberturaInd').text('XXXXXX');
    $('#continuarInd').val('');
    $('#observacionesPostVenta').val('');
    $('input[name="fechaSeguimiento"]').val('');
    $('input[name="detallePostVenta"]').val('');
  }

  const emisionData = activeDatosEtapas["Emisión de Póliza"] || {};
  if (emisionData) {
    $('#estadoPoliza').text("Enviar a Emision" || 'N/A');
    $('#numeroContrato').text(emisionData.numeroCertificadoFinal || 'N/A');
    $('#fechaEmisionPoliza').text(getCurrentDateTimeFormatted().split(' ')[0] || 'N/A');
    $('#togglePolizaEmitida').prop('checked', emisionData.resultadoEmision === 'Aprobado');
    $('#primaTotal').text(new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(productosAsignados === "Seguro de Vida" ? primaVidaITPCalculada : (datosEtapasDesempleo["Contacto Inicial y Datos"].costoProteccionMensual || 0)));

    $('#numeroCertificadoFinal').val(emisionData.numeroCertificadoFinal || '');
    $('#resultadoEmision').val(emisionData.resultadoEmision || '');
    $('#fechaVigencia').val(emisionData.fechaVigenciaPoliza || '');
    $('#polizaPrincipal').val(emisionData.polizaPrincipal || '');
    $('#periodicidadPago').val(emisionData.periodicidadPagoPoliza || '');
    $('#confirmacionVentaSegurosBolivar').prop('checked', emisionData.confirmacionVentaSegurosBolivar || false);
    $('#liderClavo').val(emisionData.liderClavo || '');
    $('#certificado').val(emisionData.certificado || '');
    $('#observacion').val(emisionData.observacionesEmision || '');

    $('#nombreClienteActivacionPoliza').text(currentLeadData.nombre || 'XXXX');
    $('#confirmacionVenta').val(emisionData.confirmacionVentaActivacion || '');



  } else {
    $('#estadoPoliza').text('N/A');
    $('#numeroContrato').text('N/A');
    $('#fechaEmisionPoliza').text('N/A');
    $('#togglePolizaEmitida').prop('checked', false);
    $('#primaTotal').text('N/A');

    $('#numeroCertificadoFinal').val('');
    $('#resultadoEmision').val('');
    $('#fechaVigencia').val('');
    $('#polizaPrincipal').val('');
    $('#periodicidadPago').val('');
    $('#confirmacionVentaSegurosBolivar').prop('checked', false);
    $('#liderClavo').val('');
    $('#certificado').val('');
    $('#observacion').val('');

    $('#nombreClienteActivacionPoliza').text('XXXX');
    $('#confirmacionVenta').val('');

    $('#actividadLaboral').val('');
    $('#codigoOcupacion').val('');
    $('#opcion').val('');
    $('#alternativa').val('');
    $('#beneficiarios').val('');
    $('#tipoDocumentoPoliza').val('');
    $('#numeroDocumentoPoliza').val('');
    $('#numeroPoliza').val('');
    $('#observacion').val('');
    $('#numeroSolicitud').val('');
    $('#duracionContratoMeses').val('');
    $('#tipoContrato').val('');
    $('#reiterarCoberturas').val('');


  }
}


const accountLengthConfig = {
  "AV VILLAS": {
    "Cuenta Ahorros": [9]
  },
  "BANCO CAJA SOCIAL": {
    "Cuenta Ahorros": [11]
  },
  "BANCO DAVIVIENDA": {
    "Cuenta Ahorros": [12],
    "Cuenta Corriente": [12]
  },
  "BANCO DE BOGOTA": {
    "Cuenta Ahorros": [9, 10, 11],
    "Cuenta Corriente": [9, 10, 11]
  },
  "BANCO FALABELLA": {
    "Cuenta Ahorros": [16],
    "Tarjeta Credito": [16]
  },
  "BANCOLOMBIA": {
    "Cuenta Ahorros": [11],
    "Cuenta Corriente": [11]
  },
  "BANCO OCCIDENTE": {
    "Cuenta Ahorros": [9]
  },
  "BANCO POPULAR": {
    "Cuenta Ahorros": [9]
  },
  "BANCO SCOTIABANK": {
    "Cuenta Ahorros": [9],
    "Cuenta Corriente": [9]
  },
  "BBVA": {
    "Cuenta Ahorros": [9],
    "Cuenta Corriente": [9]
  },
  "CITIBANK": {
    "Cuenta Ahorros": [10],
    "Cuenta Corriente": [10]
  },
  "CITY BANK": {
    "Cuenta Ahorros": [10],
    "Cuenta Corriente": [10]
  },
  "COLPATRIA": {
    "Cuenta Ahorros": [10],
    "Cuenta Corriente": [10]
  },
  "CORPBANCA": {
    "Cuenta Ahorros": [10],
    "Cuenta Corriente": [9]
  },
  "DAVIPLATA": {
    "Cuenta Ahorros": [10]
  },
  "GNB": {
    "Cuenta Ahorros": [7, 8, 9, 10, 11, 12],
    "Cuenta Corriente": [7, 8, 9, 10, 11, 12]
  },
  "GNB SUDAMERIS": {
    "Cuenta Ahorros": [7, 8, 9, 10, 11, 13],
    "Cuenta Corriente": [7, 8, 9, 10, 11, 13]
  },
  "HSBC": {
    "Cuenta Ahorros": [12, 15],
    "Cuenta Corriente": [12, 15]
  },

  "ITAU": {
    "Cuenta Ahorros": [9],
    "Cuenta Corriente": [9]
  },
  "NEQUI": {
    "Cuenta Ahorros": [10]
  },
  "SUDAMERIS": {
    "Cuenta Ahorros": [7, 8, 9, 10, 11, 13],
    "Cuenta Corriente": [7, 8, 9, 10, 11, 13]
  },

  "Tarjeta Credito - Default": {
    "Tarjeta Credito": [16]
  },

  "DINERS CLUB": {
    "Tarjeta Credito": [14]
  },
  "AMERICAN EXPRESS": {
    "Tarjeta Credito": [16]
  },

};


function setFechaVigenciaLimits() {
  const today = new Date();
  const ninetyDaysLater = new Date();
  ninetyDaysLater.setDate(today.getDate() + 90);

  const todayFormatted = today.toISOString().split('T')[0];
  const ninetyDaysLaterFormatted = ninetyDaysLater.toISOString().split('T')[0];

  $('#fechavigencia').attr('min', todayFormatted);
  $('#fechavigencia').attr('max', ninetyDaysLaterFormatted);
}


function getCurrentDateTimeFormatted() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

function hasUnsavedData(formElement) {
  let hasData = false;
  $(formElement).find('input, select, textarea').not('[type="hidden"]').each(function () {
    const input = $(this);
    const fieldName = input.attr('name');

    if (fieldName === 'fechaNacimiento' && input.val().trim() === "" && etapaNombres[currentEtapaIndex] === "Contacto Inicial y Datos") {
      return true;
    }

    if (input.is('select')) {
      if (input.val() && input.val() !== "") {
        hasData = true;
        return false;
      }
    } else if (input.is(':checkbox')) {
      if (input.is(':checked')) {
        hasData = true;
        return false;
      }
    } else if (input.val() && input.val().trim() !== "") {
      hasData = true;
      return false;
    }
  });
  return hasData;
}


function saveCurrentFormToActiveDatosEtapas() {
  const gestionBody = $("#gestionEtapaBody");
  const currentForm = gestionBody.find("form");

  if (currentForm.length === 0) {
    console.warn("No se encontró un formulario activo para guardar en activeDatosEtapas.");
    return;
  }

  const etapaActualNombre = etapaNombres[currentEtapaIndex];
  const formData = {};
  currentForm.find('input, select, textarea').each(function () {
    const input = $(this);
    const name = input.attr('name');
    if (!name) return;

    if (input.is(':checkbox')) {
      formData[name] = input.is(':checked');
    } else if (input.is('select') && input.prop('multiple')) {
      formData[name] = input.val() ? input.val().join(', ') : '';
    } else {
      formData[name] = input.val();
    }
  });

  if (activeDatosEtapas && activeDatosEtapas[etapaActualNombre]) {
    Object.assign(activeDatosEtapas[etapaActualNombre], formData);
  } else {
    console.error(`Objeto de etapa "${etapaActualNombre}" no encontrado en activeDatosEtapas para fusión.`);
    activeDatosEtapas[etapaActualNombre] = formData;
  }
}

function showVentaExitosaModal() {
  const ventaExitosaModal = $('#ventaExitosaModal');


  ventaExitosaModal.show();
}


function calcularPrimaDesempleo() {
  const valorCanonOriginal = parseFloat(currentLeadData.canon) || 0;

  let administracion = 0;
  const $adminInput = $('[name^="administracionDM"]:visible');
  if ($adminInput.length) {
    let administracionString = ($adminInput.val() || "0").toString().replace(/[$.]/g, '').replace(/,/g, '.');
    administracion = parseFloat(administracionString) || 0;
  }

  const canonTotal = valorCanonOriginal + administracion;

  let valorPrimaDM = 0;
  if (canonTotal <= 5000000) {
    valorPrimaDM = canonTotal * 0.0375;
    $('[name="costoProteccionDM"]').text(
      new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0
      }).format(Math.round(valorPrimaDM))
    );
  } else {
    $('[name="costoProteccionDM"]').text("CANON NO ASEGURABLE");
  }

  if (datosEtapasDesempleo["Contacto Inicial y Datos"]) {
    datosEtapasDesempleo["Contacto Inicial y Datos"].canonArrendamiento = canonTotal;
    datosEtapasDesempleo["Contacto Inicial y Datos"].costoProteccionMensual = valorPrimaDM;
  } else {
    console.error("datosEtapasDesempleo['Contacto Inicial y Datos'] no está definido.");
  }

  updateLeadInfoDisplay();
}







function attachEtapaEventListeners() {

  $('input[name="tipoVinculacion"]').off('change').on('change', function () {
    const selectedValue = $(this).val();
    $('#collapseContainerIndependiente').hide();
    $('#collapseContainerEmpleado').hide();

    if (selectedValue === 'Independiente') {
      $('#collapseContainerIndependiente').show();
    } else if (selectedValue === 'Empleado') {
      $('#collapseContainerEmpleado').show();
    }
  });

  $('#tipoContratoLaboral').off('change').on('change', function () {
    const selectedValue = $(this).val();
    $('[id^="accordionItemTipo"]').hide();

    if (selectedValue === 'Termino Indefinido' || selectedValue === 'Carrera Administrativa') {
      $('#accordionItemTipo12').show();
    } else if (selectedValue === 'Fijo') {
      $('#accordionItemTipo3').show();
    } else if (selectedValue === 'Obra o Labor') {
      $('#accordionItemTipo4').show();
    } else if (selectedValue === 'Libre Nombramiento') {
      $('#accordionItemTipo5').show();
    } else if (selectedValue === 'Provisionalidad') {
      $('#accordionItemTipo6').show();
    }
  });





  setupOtroFieldToggle('preguntaSecuelas', 'otroSecuelasContainer', 'otroSecuelas');
  setupOtroFieldToggle('preguntaDiagnosticoEnfermedad', 'otroDiagnosticoEnfermedadContainer', 'otroDiagnosticoEnfermedad');
  setupOtroFieldToggle('otraOcupacionInd', 'otraOcupacionIndContainer', 'otraOcupacionIndText');

  $("#gestionEtapaBody").off("click", "#btnValidarEdad").on("click", "#btnValidarEdad", function () {
    const fechaNacimientoVal = $('#fechaNacimiento').val();
    if (!fechaNacimientoVal) {
      showWarningAlertbasic("Por favor, ingrese la fecha de nacimiento.");
      $('#fechaNacimiento').addClass('is-invalid');
      return;
    } else {
      $('#fechaNacimiento').removeClass('is-invalid');
    }
    const edadCalculada = calcularEdad(fechaNacimientoVal);
    $('#edad').text(edadCalculada >= 0 ? edadCalculada : 'N/A');

    renderProductosAsignados(productosAsignados);
    actualizarEtapaFunnel(etapaNombres[currentEtapaIndex], leadActualEtapaGuardada);
  });

  $('#canalDescuento').off('change').on('change', function () {
    const selectedCanal = $(this).val();

    $('#entidadBancariaCuenta').val('').prop('required', false).prop('disabled', false);
    $('#franquiciaDescuento').val('').prop('required', false).prop('disabled', false);
    $('#fechaVencimientoTc').val('').prop('required', false);
    $('#numeroCuotasTc').val('').prop('required', false);

    if (selectedCanal === 'Tarjeta Credito') {
      $('#tarjetaCreditoFields').show();
      $('#entidadBancariaCuenta').prop('required', false).prop('disabled', false);
      $('#franquiciaDescuento').prop('required', true);
      $('#fechaVencimientoTc').prop('required', true);
      $('#numeroCuotasTc').prop('required', true);
    } else if (selectedCanal === 'Cuenta Ahorros' || selectedCanal === 'Cuenta Corriente') {
      $('#tarjetaCreditoFields').hide();
      $('#entidadBancariaCuenta').prop('required', true);
    } else {
      $('#tarjetaCreditoFields').hide();
      $('#entidadBancariaCuenta').prop('required', false);
    }

    validateAccountNumber();
  });

  $('#entidadBancariaCuenta').off('change').on('change', function () {
    validateAccountNumber();
  });

  $('#franquiciaDescuento').off('change').on('change', function () {
    validateAccountNumber();
  });

  $('#numeroCuenta').off('input').on('input', function () {
    validateAccountNumber();
  });


  $("#gestionEtapaBody").off("click", "#BtnGuardarEtapa").on("click", "#BtnGuardarEtapa", function (e) {
    e.preventDefault();
    guardaEtapa();
  });

  $("#gestionEtapaBody").off("click", "#BtnGuardarEtapaFin").on("click", "#BtnGuardarEtapaFin", function (e) {
    e.preventDefault();
    saveCurrentFormToActiveDatosEtapas();
  });
  $("#gestionEtapaBody").off("click", "#BtnGuardarEtapaDes").on("click", "#BtnGuardarEtapaDes", function (e) {
    e.preventDefault();
    saveCurrentFormToActiveDatosEtapas();
  });

  $(".modal-footer").off("click", "#BtnLeadSiguiente").on("click", "#BtnLeadSiguiente", function (e) {
    e.preventDefault();
    navigateToLead('next');
  });
  $(".modal-footer").off("click", "#BtnLeadAnterior").on("click", "#BtnLeadAnterior", function (e) {
    e.preventDefault();
    navigateToLead('prev');
  });
  $("#modalGestionLead").off("click", "#BtnAvanzarEtapa").on("click", "#BtnAvanzarEtapa", function (e) {
    e.preventDefault();
    const currentForm = $("#gestionEtapaBody").find("form");

    if (hasUnsavedData(currentForm)) {
      showWarningAlert("Hay cambios sin guardar en el formulario actual. ¿Desea descartarlos y avanzar a la siguiente etapa?", function (confirmed) {
        if (confirmed) {
          saveCurrentFormToActiveDatosEtapas();
          if (currentEtapaIndex < etapaNombres.length - 1) {
            currentEtapaIndex++;
            renderEtapas(etapaNombres[currentEtapaIndex]);
          }
        }
      });
    } else {
      saveCurrentFormToActiveDatosEtapas();
      if (currentEtapaIndex < etapaNombres.length - 1) {
        currentEtapaIndex++;
        renderEtapas(etapaNombres[currentEtapaIndex]);
      }
    }
  });

  $("#modalGestionLead").off("click", "#BtnRetrocederEtapa").on("click", "#BtnRetrocederEtapa", function (e) {
    e.preventDefault();
    const currentForm = $("#gestionEtapaBody").find("form");

    if (hasUnsavedData(currentForm)) {
      showWarningAlert("Hay cambios sin guardar en el formulario actual. ¿Desea descartarlos y retroceder a la etapa anterior?", function (confirmed) {
        if (confirmed) {
          saveCurrentFormToActiveDatosEtapas();
          if (currentEtapaIndex > 0) {
            currentEtapaIndex--;
            renderEtapas(etapaNombres[currentEtapaIndex]);
          }
        }
      });
    } else {
      saveCurrentFormToActiveDatosEtapas();
      if (currentEtapaIndex > 0) {
        currentEtapaIndex--;
        renderEtapas(etapaNombres[currentEtapaIndex]);
      }
    }
  });
  $("#modalGestionLead .progressbar").off("click", ".clickable-step").on("click", ".clickable-step", function () {
    const targetEtapaNombre = $(this).data('etapa-nombre');
    const currentForm = $("#gestionEtapaBody").find("form");

    if (hasUnsavedData(currentForm)) {
      showWarningAlert("Hay cambios sin guardar en el formulario actual. ¿Desea descartarlos y navegar a otra etapa?", function (confirmed) {
        if (confirmed) {
          saveCurrentFormToActiveDatosEtapas();
          currentEtapaIndex = etapaNombres.indexOf(targetEtapaNombre);
          renderEtapas(targetEtapaNombre);
        }
      });
    } else {
      saveCurrentFormToActiveDatosEtapas();
      currentEtapaIndex = etapaNombres.indexOf(targetEtapaNombre);
      renderEtapas(targetEtapaNombre);
    }
  });

  $('#btnAbrirGuionModal').off('click').on('click', function () {
    const initialScriptModalInstance = new bootstrap.Modal(document.getElementById('initialScriptModal'));
    initialScriptModalInstance.show();

    $('#nombreClienteGuion').val(currentLeadData.nombre);
    $('#emailClienteGuion').val(currentLeadData.correo);

    $('#canonArrendamientoGuion').val(currentLeadData.cuota);

  
    $('#nPagosCubrir').html(
      '<select id="selectNPagos" class="form-select" name="nPagosMensuales" required>' +
      '<option value="">Seleccione...</option>' +
      '<option value="6">6 meses</option>' +
      '<option value="12">12 meses</option>' +
      '<option value="24">24 meses</option>' +
      '<option value="36">36 meses</option>' +
      '</select>'
    );

    $('#periosidad').html(
      '<select id="selectPeriodicidad" class="form-select" name="periosidad" required>' +
      '<option value="">Seleccione...</option>' +
      '<option value="Mensual">Mensual</option>' +
      '<option value="Anual solo Vida">Anual solo Vida</option>' +
      '</select>'

    );

    function calcularPrima() {
      nPagos = parseInt($('#selectNPagos').val(), 10);

      let canonStr = $('#canonArrendamientoGuion').val();
      if (!canonStr) {
        $('#costoProteccionGuion').text("—");
        return;
      }

      let adminStr = $('#administracion').val()
      adminStr = adminStr.toString().replace(/[$.]/g, '').replace(',', '.');
      let admin = parseFloat(adminStr);

      canonStr = canonStr.toString().replace(/[$.]/g, '').replace(',', '.');
      aux = parseFloat(canonStr);

      canon = aux + admin

      periodicidad = $('#selectPeriodicidad').val();

      if (!isNaN(nPagos) && !isNaN(canon) && periodicidad) {
        valorAsegurado = nPagos * canon;

        if (valorAsegurado < 4000000 || valorAsegurado > 150000000) {
          $('#costoProteccionGuion').text("VALOR ASEGURADO NO PERMITIDO");
          return;
        }
        $('#valorAsegurado').text(
          new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
          }).format(Math.round(valorAsegurado))
        );

        prima = 0;
        if (periodicidad === "Anual solo Vida") {
          prima = valorAsegurado * 0.010744;
        } else if (periodicidad === "Mensual") {
          prima = valorAsegurado * 0.001025;
        } else {
          $('#costoProteccionGuion').text("Seleccione periodicidad válida");
          return;
        }

        $('#costoProteccionGuion').text(
          new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
          }).format(Math.round(prima))
        );

        $('#costoTotal').text(
          new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
          }).format(Math.round(canon))
        );


      } else {
        $('#costoProteccionGuion').text("—");
      }
    }
    $('#selectNPagos, #selectPeriodicidad, #canonArrendamientoGuion').off('input change').on('input change', calcularPrima);
    calcularPrima();

    const mainModalInstance = bootstrap.Modal.getInstance(document.getElementById('modalGestionLead'));
    if (mainModalInstance) {
      mainModalInstance.hide();
    } else {
      $('#modalGestionLead').modal('hide');
    }
  });

  $('#btnAbrirFormularioDesempleoModal').off('click').on('click', function () {


    if (productosAsignados === "Seguro de Desempleo") {

      saveCurrentFormToActiveDatosEtapas();
      const contactoInicialData = activeDatosEtapas["Contacto Inicial y Datos"] || {};

      $('input[name="autorizaDatos"][value="si"]').prop('checked', true);
      $('input[name="continuarVentaIndependiente"][value="si"]').prop('checked', true);

      // Carga los datos directamente en los elementos del modal
      $('#nombreCliente').text(currentLeadData.nombre || 'N/A');
      $('#nombreClienteIndependiente').text(currentLeadData.nombre || 'N/A');
      $('#correoElectronicoDM').val(contactoInicialData.emailCte || currentLeadData.correo);
      $('[name="canonArrendamientoDM"]').val(contactoInicialData.canonArrendamiento || currentLeadData.canon);

      const tipoVinculacion = contactoInicialData.tipoVinculacion;
      $('#collapseContainerIndependiente').hide();
      $('#collapseContainerEmpleado').hide();
      if (tipoVinculacion === 'Independiente') {
        $('#collapseContainerIndependiente').show();
      } else if (tipoVinculacion === 'Empleado') {
        $('#collapseContainerEmpleado').show();
      }

      $('#modalGestionLead').modal('hide');
      $('#formularioDesempleoModal').modal('show');

      // Llama a la función de visualización para que precargue los datos en los otros campos del modal
      updateLeadInfoDisplay();

      $('[name="canonArrendamientoDM"], [name="administracionDM"]').off('input').on('input', calcularPrimaDesempleo);
      calcularPrimaDesempleo();
    }
  });

  $('#btnAbrirDeclaracionAsegurabilidadIndModal').off('click').on('click', function () {
    $('input[name="autorizaDatosInd"][value="si"]').prop('checked', true);
    $('input[name="ocupacionLicitaind"][value="si"]').prop('checked', true);
    $('input[name="autorizaInfoGeneral"][value="si"]').prop('checked', true);
    $('input[name="resideColombia"][value="si"]').prop('checked', true);
    $('input[name="seguridadSocial"][value="cotizante"]').prop('checked', true);

    if (productosAsignados === "Seguro de Desempleo") {
      $('#modalGestionLead').modal('hide');

      const tipoVinculacion = datosEtapasDesempleo["Contacto Inicial y Datos"].tipoVinculacion;

      if (tipoVinculacion === 'Empleado') {
        $('#seccionEmpleado').show();
        $('#seccionIndependiente').hide();
      } else if (tipoVinculacion === 'Independiente') {
        $('#seccionIndependiente').show();
        $('#seccionEmpleado').hide();
      } else {
        $('#seccionEmpleado').hide();
        $('#seccionIndependiente').hide();
      }

      $('#declaracionAsegurabilidadIndModal').modal('show');
    }
  });

  $('#BtnAbrirFormularioAsegura').off('click').on('click', function () {
    if (productosAsignados === "Seguro de Vida") {
      $('#modalGestionLead').modal('hide');
      $('#declaracionAsegurabilidad').modal('show');
    }
  });
  $('#BtnAbrirFormularioDinamico').off('click').on('click', function () {
    if (productosAsignados === "Seguro de Vida") {
      $('#modalGestionLead').modal('hide');
      $('#formularioModal').modal('show');
    }
  });
  $('#BtnAbrirAutorizacionInfoGeneralModal').off('click').on('click', function () {
    if (productosAsignados === "Seguro de Desempleo") {
      $('#modalGestionLead').modal('hide');
      $('#autorizacionInfoGeneralModal').modal('show');
    }
  });
  $('#BtnAutorizacionDebitoGeneral').off('click').on('click', function () {

    let primaFinal = 0;

    if (productosAsignados === "Seguro de Vida") {
        primaFinal = activeDatosEtapas["Cotización y Pre-Asegurabilidad"].primaVidaITP || 0;
    } else if (productosAsignados === "Seguro de Desempleo") {
        primaFinal = activeDatosEtapas["Contacto Inicial y Datos"].costoProteccionMensual || 0;
    }
    $('#valorPrima').val(Math.round(primaFinal));

    const initialCanal = $('#canalDescuento').val();
    if (initialCanal === 'Tarjeta Credito') {
      $('#tarjetaCreditoFields').show();
      $('#entidadBancariaCuenta').prop('required', false);
      $('#franquiciaDescuento').prop('required', true);
    } else if (initialCanal === 'Cuenta Ahorros' || initialCanal === 'Cuenta Corriente') {
      $('#tarjetaCreditoFields').hide();
      $('#entidadBancariaCuenta').prop('required', true);
      $('#franquiciaDescuento').prop('required', false);
    } else {
      $('#tarjetaCreditoFields').hide();
      $('#entidadBancariaCuenta').prop('required', false);
      $('#franquiciaDescuento').prop('required', false);
    }
    $('#modalGestionLead').modal('hide');
    $('#autorizacionDescuentoModal').modal('show');
  });


  $('#BtnAgregarBeneficiarios').off('click').on('click', function () {
    if (productosAsignados === "Seguro de Vida") {
      $('#modalGestionLead').modal('hide');

      const $nombreBeneficiario1 = $('#nombreBeneficiario1');
      const $apellidosBeneficiario1 = $('#apellidosBeneficiario1');
      const $parentescoBeneficiario1 = $('#parentescoBeneficiario1');
      const $designacionBeneficiario1 = $('#designacionBeneficiario1');

      const $nombreBeneficiario2 = $('#nombreBeneficiario2');
      const $apellidosBeneficiario2 = $('#apellidosBeneficiario2');
      const $parentescoBeneficiario2 = $('#parentescoBeneficiario2');
      const $designacionBeneficiario2 = $('#designacionBeneficiario2');

      const $nombreBeneficiario3 = $('#nombreBeneficiario3');
      const $apellidosBeneficiario3 = $('#apellidosBeneficiario3');
      const $parentescoBeneficiario3 = $('#parentescoBeneficiario3');
      const $designacionBeneficiario3 = $('#designacionBeneficiario3');

      const beneficiariosData = activeDatosEtapas["Beneficiarios y Autorizaciones"];

      [$nombreBeneficiario1, $nombreBeneficiario2, $nombreBeneficiario3].forEach((elem, i) => {
        const nombreCampo = `nombreBeneficiario${i + 1}`;
        const apellidoCampo = `apellidoBeneficiario${i + 1}`;
        const parentescoCampo = `parentescoBeneficiario${i + 1}`;
        const designacionCampo = `designacionBeneficiario${i + 1}`;

        if (beneficiariosData && beneficiariosData[nombreCampo]) {
          elem.val(beneficiariosData[nombreCampo] || '');
          if ($(`#apellidosBeneficiario${i + 1}`).length) $(`#apellidosBeneficiario${i + 1}`).val(beneficiariosData[apellidoCampo] || '');
          if ($(`#parentescoBeneficiario${i + 1}`).length) $(`#parentescoBeneficiario${i + 1}`).val(beneficiariosData[parentescoCampo] || '');
          if ($(`#designacionBeneficiario${i + 1}`).length) $(`#designacionBeneficiario${i + 1}`).val(beneficiariosData[designacionCampo] || 0);

          $(`#designacionBeneficiario${i + 1}`).prop('disabled', false).attr('required', true);
          $(`#apellidosBeneficiario${i + 1}`).attr('required', true);
          $(`#parentescoBeneficiario${i + 1}`).attr('required', true);
        } else {
          elem.val('');
          if ($(`#apellidosBeneficiario${i + 1}`).length) $(`#apellidosBeneficiario${i + 1}`).val('');
          if ($(`#parentescoBeneficiario${i + 1}`).length) $(`#parentescoBeneficiario${i + 1}`).val('');
          if ($(`#designacionBeneficiario${i + 1}`).length) $(`#designacionBeneficiario${i + 1}`).val(0).prop('disabled', true).removeAttr('required');
          if ($(`#apellidosBeneficiario${i + 1}`).length) $(`#apellidosBeneficiario${i + 1}`).removeAttr('required');
          if ($(`#parentescoBeneficiario${i + 1}`).length) $(`#parentescoBeneficiario${i + 1}`).removeAttr('required');
        }
      });

      let activosAlCargar = 0;
      [$nombreBeneficiario1, $nombreBeneficiario2, $nombreBeneficiario3].forEach(elem => {
        if (elem.val().trim() !== '' || $(`#apellidosBeneficiario${elem.attr('id').slice(-1)}`).val().trim() !== '' || $(`#parentescoBeneficiario${elem.attr('id').slice(-1)}`).val().trim() !== '') {
          activosAlCargar++;
        }
      });

      let sumaPorcentajesIniciales = 0;
      if ($designacionBeneficiario1.length) sumaPorcentajesIniciales += parseInt($designacionBeneficiario1.val()) || 0;
      if ($designacionBeneficiario2.length) sumaPorcentajesIniciales += parseInt($designacionBeneficiario2.val()) || 0;
      if ($designacionBeneficiario3.length) sumaPorcentajesIniciales += parseInt($designacionBeneficiario3.val()) || 0;


      if (!(beneficiariosData && beneficiariosData.beneficiariosRegistrados && sumaPorcentajesIniciales === 100)) {
        if (activosAlCargar === 1) {
          const firstActiveIndex = [$nombreBeneficiario1, $nombreBeneficiario2, $nombreBeneficiario3].findIndex(elem => elem.val().trim() !== '' || $(`#apellidosBeneficiario${elem.attr('id').slice(-1)}`).val().trim() !== '' || $(`#parentescoBeneficiario${elem.attr('id').slice(-1)}`).val().trim() !== '');
          if (firstActiveIndex !== -1) {
            $(`#designacionBeneficiario${firstActiveIndex + 1}`).val(100).prop('disabled', true);
          }
        } else if (activosAlCargar === 2) {
          const activeIndices = [];
          [$nombreBeneficiario1, $nombreBeneficiario2, $nombreBeneficiario3].forEach((elem, i) => {
            if (elem.val().trim() !== '' || $(`#apellidosBeneficiario${i + 1}`).val().trim() !== '' || $(`#parentescoBeneficiario${i + 1}`).val().trim() !== '') {
              activeIndices.push(i + 1);
            }
          });
          $(`#designacionBeneficiario${activeIndices[0]}`).val(50).prop('disabled', false);
          $(`#designacionBeneficiario${activeIndices[1]}`).val(50).prop('disabled', false);
        } else if (activosAlCargar === 3) {
          $designacionBeneficiario1.val(33).prop('disabled', false);
          $designacionBeneficiario2.val(33).prop('disabled', false);
          $designacionBeneficiario3.val(34).prop('disabled', false);
        }
      } else {
        if (activosAlCargar === 1) {
          const firstActiveIndex = [$nombreBeneficiario1, $nombreBeneficiario2, $nombreBeneficiario3].findIndex(elem => elem.val().trim() !== '' || $(`#apellidosBeneficiario${elem.attr('id').slice(-1)}`).val().trim() !== '' || $(`#parentescoBeneficiario${elem.attr('id').slice(-1)}`).val().trim() !== '');
          if (firstActiveIndex !== -1) {
            $(`#designacionBeneficiario${firstActiveIndex + 1}`).prop('disabled', true);
          }
        }
      }

      $('#agregarBeneficiariosModal').modal('show');
    }
  });

  $('#agregarBeneficiariosModal').off('input', 'input[id^="nombreBeneficiario"], input[id^="apellidosBeneficiario"], select[id^="parentescoBeneficiario"]').on('input', 'input[id^="nombreBeneficiario"], input[id^="apellidosBeneficiario"], select[id^="parentescoBeneficiario"]', function () {
    const $designacionElements = [$('#designacionBeneficiario1'), $('#designacionBeneficiario2'), $('#designacionBeneficiario3')];
    const $nombreElements = [$('#nombreBeneficiario1'), $('#nombreBeneficiario2'), $('#nombreBeneficiario3')];
    const $apellidoElements = [$('#apellidosBeneficiario1'), $('#apellidosBeneficiario2'), $('#apellidosBeneficiario3')];
    const $parentescoElements = [$('#parentescoBeneficiario1'), $('#parentescoBeneficiario2'), $('#parentescoBeneficiario3')];

    let activos = [];
    for (let i = 0; i < 3; i++) {
      if ($nombreElements[i].val().trim() !== '' || $apellidoElements[i].val().trim() !== '' || $parentescoElements[i].val().trim() !== '') {
        activos.push(i);
        $designacionElements[i].prop('disabled', false).attr('required', true);
        $apellidoElements[i].attr('required', true);
        $parentescoElements[i].attr('required', true);
      } else {
        $designacionElements[i].val(0).prop('disabled', true).removeAttr('required');
        $apellidoElements[i].val('').removeAttr('required');
        $parentescoElements[i].val('').removeAttr('required');
      }
    }

    if (activos.length === 1) {
      $designacionElements[activos[0]].val(100).prop('disabled', true);
    } else if (activos.length === 2) {
      let val1 = parseInt($designacionElements[activos[0]].val()) || 0;
      val1 = Math.max(0, Math.min(100, val1));
      $designacionElements[activos[0]].val(val1);

      let restante = Math.max(0, 100 - val1);
      $designacionElements[activos[1]].val(restante).prop('disabled', false);

    } else if (activos.length === 3) {
      let val1 = parseInt($designacionElements[activos[0]].val()) || 0;
      let val2 = parseInt($designacionElements[activos[1]].val()) || 0;

      val1 = Math.max(0, Math.min(100, val1));
      val2 = Math.max(0, Math.min(100, val2));

      $designacionElements[activos[0]].val(val1).prop('disabled', false);
      $designacionElements[activos[1]].val(val2).prop('disabled', false);

      let restante = Math.max(0, 100 - val1 - val2);
      $designacionElements[activos[2]].val(restante).prop('disabled', false);
    }
  });

  $('#agregarBeneficiariosModal').off('change', 'input[id^="designacionBeneficiario"]').on('change', 'input[id^="designacionBeneficiario"]', function () {
    const indexDelModificado = parseInt($(this).attr('id').replace('designacionBeneficiario', '')) - 1;
    const valorModificado = parseInt($(this).val()) || 0;
    const valorAjustadoModificado = Math.max(0, Math.min(100, valorModificado));
    $(this).val(valorAjustadoModificado);

    const $designacionElements = [$('#designacionBeneficiario1'), $('#designacionBeneficiario2'), $('#designacionBeneficiario3')];
    const $nombreElements = [$('#nombreBeneficiario1'), $('#nombreBeneficiario2'), $('#nombreBeneficiario3')];
    const $apellidoElements = [$('#apellidosBeneficiario1'), $('#apellidosBeneficiario2'), $('#apellidosBeneficiario3')];
    const $parentescoElements = [$('#parentescoBeneficiario1'), $('#parentescoBeneficiario2'), $('#parentescoBeneficiario3')];

    let activos = [];
    for (let i = 0; i < 3; i++) {
      if ($nombreElements[i].val().trim() !== '' || $apellidoElements[i].val().trim() !== '' || $parentescoElements[i].val().trim() !== '') {
        activos.push(i);
        $designacionElements[i].prop('disabled', false);
      } else {
        $designacionElements[i].val(0).prop('disabled', true);
      }
    }

    if (activos.length === 1) {
      $designacionElements[activos[0]].val(100).prop('disabled', true);
    } else if (activos.length === 2) {
      const idx1 = activos[0];
      const idx2 = activos[1];

      if (indexDelModificado === idx1) {
        const restante = Math.max(0, 100 - valorAjustadoModificado);
        $designacionElements[idx2].val(restante);
      } else if (indexDelModificado === idx2) {
        $designacionElements[idx1].val(Math.max(0, parseInt($designacionElements[idx1].val()) || 0));
      }
    } else if (activos.length === 3) {
      const idx1 = activos[0];
      const idx2 = activos[1];
      const idx3 = activos[2];

      if (indexDelModificado === idx1) {
        let valBen2Actual = parseInt($designacionElements[idx2].val()) || 0;
        valBen2Actual = Math.max(0, valBen2Actual);

        let restantePara3 = Math.max(0, 100 - valorAjustadoModificado - valBen2Actual);

        $designacionElements[idx2].val(valBen2Actual);
        $designacionElements[idx3].val(restantePara3);

      } else if (indexDelModificado === idx2) {
        let valBen1Actual = parseInt($designacionElements[idx1].val()) || 0;
        valBen1Actual = Math.max(0, valBen1Actual);

        let restantePara3 = Math.max(0, 100 - valorAjustadoModificado - valBen1Actual);

        $designacionElements[idx1].val(valBen1Actual);
        $designacionElements[idx3].val(restantePara3);

      } else if (indexDelModificado === idx3) {
        $designacionElements[idx1].val(Math.max(0, parseInt($designacionElements[idx1].val()) || 0));
        $designacionElements[idx2].val(Math.max(0, parseInt($designacionElements[idx2].val()) || 0));
      }
    }
  });
  let numBeneficiarios = 3;

  $('#agregarBeneficiariosModal').off('click', '#btnAceptarDatos').on('click', '#btnAceptarDatos', function (e) {
    e.preventDefault();
    const form = $('#formAgregarBeneficiarios');

    if (!form[0].checkValidity()) {
      form[0].reportValidity();
      showWarningAlertbasic('Por favor, complete todos los campos requeridos correctamente.');
      return;
    }

    let totalDesignacion = 0;
    let beneficiariosValidos = 0;
    let errorEncontrado = false;
    for (let i = 0; i < numBeneficiarios; i++) {
      const nombreField = $('#nombreBeneficiario' + (i + 1));
      const apellidosField = $('#apellidosBeneficiario' + (i + 1));
      const parentescoField = $('#parentescoBeneficiario' + (i + 1));
      const designacionField = $('#designacionBeneficiario' + (i + 1));

      const nombre = nombreField.val().trim();
      const apellidos = apellidosField.val().trim();
      const parentesco = parentescoField.val();
      const designacionStr = designacionField.val();
      const designacion = parseInt(designacionStr);

      nombreField.removeClass('is-invalid');
      apellidosField.removeClass('is-invalid');
      parentescoField.removeClass('is-invalid');
      designacionField.removeClass('is-invalid');

      const tieneDatosIdentificacion = nombre !== '' || apellidos !== '' || parentesco !== '';

      if (tieneDatosIdentificacion) {
        beneficiariosValidos++;
        if (nombre === '') {
          nombreField.addClass('is-invalid');
          showWarningAlertbasic('Por favor, ingresa el nombre de un beneficiario.');
          errorEncontrado = true;
          break;
        }
        if (apellidos === '') {
          apellidosField.addClass('is-invalid');
          showWarningAlertbasic('Por favor, ingresa los apellidos de un beneficiario.');
          errorEncontrado = true;
          break;
        }
        if (parentesco === '') {
          parentescoField.addClass('is-invalid');
          showWarningAlertbasic('Por favor, selecciona el parentesco de un beneficiario.');
          errorEncontrado = true;
          break;
        }

        if (isNaN(designacion) || designacion < 0 || designacion > 100) {
          designacionField.addClass('is-invalid');
          showWarningAlertbasic('Por favor, ingresa un porcentaje de designación válido (0-100).');
          errorEncontrado = true;
          break;
        }
        totalDesignacion += designacion;
      } else {
        if (designacionStr !== '' && (isNaN(designacion) || designacion !== 0)) {
          designacionField.addClass('is-invalid');
          showWarningAlertbasic('Si un beneficiario no tiene nombre, apellido o parentesco, su porcentaje debe ser 0% o déjalo vacío.');
          errorEncontrado = true;
          break;
        }
      }
    }
    if (errorEncontrado) {
      return;
    }
    if (beneficiariosValidos === 0) {
      showWarningAlertbasic('Debes ingresar al menos los datos de identificación (Nombre, Apellido y Parentesco) de un beneficiario.');
      return;
    }

    if (totalDesignacion !== 100) {
      showWarningAlertbasic('La suma total de los porcentajes de designación debe ser 100%. Actualmente es ' + totalDesignacion + '%.');
      return;
    }
    activeDatosEtapas["Beneficiarios y Autorizaciones"].nombreBeneficiario1 = $('#nombreBeneficiario1').val();
    activeDatosEtapas["Beneficiarios y Autorizaciones"].apellidoBeneficiario1 = $('#apellidosBeneficiario1').val();
    activeDatosEtapas["Beneficiarios y Autorizaciones"].parentescoBeneficiario1 = $('#parentescoBeneficiario1').val();
    activeDatosEtapas["Beneficiarios y Autorizaciones"].designacionBeneficiario1 = parseInt($('#designacionBeneficiario1').val()) || 0;

    activeDatosEtapas["Beneficiarios y Autorizaciones"].nombreBeneficiario2 = $('#nombreBeneficiario2').val();
    activeDatosEtapas["Beneficiarios y Autorizaciones"].apellidoBeneficiario2 = $('#apellidosBeneficiario2').val();
    activeDatosEtapas["Beneficiarios y Autorizaciones"].parentescoBeneficiario2 = $('#parentescoBeneficiario2').val();
    activeDatosEtapas["Beneficiarios y Autorizaciones"].designacionBeneficiario2 = parseInt($('#designacionBeneficiario2').val()) || 0;

    activeDatosEtapas["Beneficiarios y Autorizaciones"].nombreBeneficiario3 = $('#nombreBeneficiario3').val();
    activeDatosEtapas["Beneficiarios y Autorizaciones"].apellidoBeneficiario3 = $('#apellidosBeneficiario3').val();
    activeDatosEtapas["Beneficiarios y Autorizaciones"].parentescoBeneficiario3 = $('#parentescoBeneficiario3').val();
    activeDatosEtapas["Beneficiarios y Autorizaciones"].designacionBeneficiario3 = parseInt($('#designacionBeneficiario3').val()) || 0;

    activeDatosEtapas["Beneficiarios y Autorizaciones"].beneficiariosRegistrados = true;
    activeDatosEtapas["Beneficiarios y Autorizaciones"].fechaRegistroBeneficiarios = new Date().toLocaleDateString('es-CO');

    $('#agregarBeneficiariosModal').modal('hide');
    $('#modalGestionLead').modal('show');
    updateLeadInfoDisplay();
  });

  $('#btnRechazarDatos').on('click', function () {
    $('#formAgregarBeneficiarios')[0].reset();
    activeDatosEtapas["Beneficiarios y Autorizaciones"].nombreBeneficiario1 = '';
    activeDatosEtapas["Beneficiarios y Autorizaciones"].apellidoBeneficiario1 = '';
    activeDatosEtapas["Beneficiarios y Autorizaciones"].parentescoBeneficiario1 = '';
    activeDatosEtapas["Beneficiarios y Autorizaciones"].designacionBeneficiario1 = 0;
    activeDatosEtapas["Beneficiarios y Autorizaciones"].nombreBeneficiario2 = '';
    activeDatosEtapas["Beneficiarios y Autorizaciones"].apellidoBeneficiario2 = '';
    activeDatosEtapas["Beneficiarios y Autorizaciones"].parentescoBeneficiario2 = '';
    activeDatosEtapas["Beneficiarios y Autorizaciones"].designacionBeneficiario2 = 0;
    activeDatosEtapas["Beneficiarios y Autorizaciones"].nombreBeneficiario3 = '';
    activeDatosEtapas["Beneficiarios y Autorizaciones"].apellidoBeneficiario3 = '';
    activeDatosEtapas["Beneficiarios y Autorizaciones"].parentescoBeneficiario3 = '';
    activeDatosEtapas["Beneficiarios y Autorizaciones"].designacionBeneficiario3 = 0;
    activeDatosEtapas["Beneficiarios y Autorizaciones"].beneficiariosRegistrados = false;
    activeDatosEtapas["Beneficiarios y Autorizaciones"].fechaRegistroBeneficiarios = '';

    $('#agregarBeneficiariosModal').modal('hide');
    $('#modalGestionLead').modal('hide');

    if ($('#designacionBeneficiario1').length) $('#designacionBeneficiario1').val(33).prop('disabled', false);
    if ($('#designacionBeneficiario2').length) $('#designacionBeneficiario2').val(33).prop('disabled', false);
    if ($('#designacionBeneficiario3').length) $('#designacionBeneficiario3').val(34).prop('disabled', false);

    for (let i = 1; i <= numBeneficiarios; i++) {
      if ($('#nombreBeneficiario' + i).length) $('#nombreBeneficiario' + i).val('');
      if ($('#apellidosBeneficiario' + i).length) $('#apellidosBeneficiario' + i).val('').removeAttr('required');
      if ($('#parentescoBeneficiario' + i).length) $('#parentescoBeneficiario' + i).val('').removeAttr('required');
    }
  });


  $('#BtnReiterarCoberturasInd').off('click').on('click', function () {
    if (productosAsignados === "Seguro de Desempleo") {
      $('#modalGestionLead').modal('hide');


      const tipoVinculacion = datosEtapasDesempleo["Contacto Inicial y Datos"].tipoVinculacion;
      const tipoContrato = datosEtapasDesempleo["Contacto Inicial y Datos"].tipoContratoLaboral;

      $('#reiterarCoberturasIndModalLabel').text(tipoVinculacion);
      $('#guionIndependiente').hide();
      $('#guionEmpleado').hide();
      $('[id^="guionEmpleado_"]').hide();

      if (tipoVinculacion === 'Independiente') {
        $('#guionIndependiente').show();
      } else if (tipoVinculacion === 'Empleado') {
        $('#guionEmpleado').show();
        // Se usa la misma lógica para mostrar el ítem del guion correspondiente al contrato
        if (tipoContrato === 'Termino Indefinido' || tipoContrato === 'Carrera Administrativa') {
          $('#guionEmpleado_TerminoIndefinido').show();
        } else if (tipoContrato === 'Fijo') {
          $('#guionEmpleado_Fijo').show();
        } else if (tipoContrato === 'Obra o Labor') {
          $('#guionEmpleado_ObraLabor').show();
        } else if (tipoContrato === 'Libre Nombramiento') {
          $('#guionEmpleado_LibreNombramiento').show();
        } else if (tipoContrato === 'Provisionalidad') {
          $('#guionEmpleado_Provisionalidad').show();
        }
      }

      $('#nombreClienteCoberturaInd').text(currentLeadData.nombre|| 'XXXXXX');

      $('#reiterarCoberturasIndModal').modal('show');
    }
  });


  $('#BtnterminaVenta').off('click').on('click', function (e) {
    e.preventDefault();

    const form = $('#formEmisionPolizaVida');
    if (!form.length) {
      showErrorAlert('Error: Formulario de Emisión de Póliza no encontrado.');
      return;
    }

    const fechaVigenciaSeleccionada = $('#fechavigencia').val();
    if (!fechaVigenciaSeleccionada) {
      showWarningAlertbasic('Por favor, ingrese la Fecha de Vigencia para finalizar la venta.');
      $('#fechavigencia').addClass('is-invalid');
      return;
    } else {
      $('#fechavigencia').removeClass('is-invalid');
    }

    const observacionesElement = $('textarea[name="observacionesPostVenta"]');
    let observacionesVenta = "";

    if (observacionesElement.length) {
      observacionesVenta = observacionesElement.val();
      if (!observacionesVenta.trim()) {
        showWarningAlertbasic('Por favor, ingrese las observaciones para finalizar.');
        observacionesElement.addClass('is-invalid');
        return;
      } else {
        observacionesElement.removeClass('is-invalid');
      }
    } else {
      console.warn('El campo de observaciones  no fue encontrado.');
    }

    activeDatosEtapas["Emisión de Póliza"].fechaVigenciaPoliza = fechaVigenciaSeleccionada;
    activeDatosEtapas["Emisión de Póliza"].observacionesEmision = observacionesVenta;
    activeDatosEtapas["Emisión de Póliza"].fechaEmisionPoliza = new Date().toLocaleDateString('es-CO');

    form.find('select[name="resultadoGestion"]').val("Confirmacion de venta");

    $('#modalGestionLead').modal('hide');
    $('#ventaExitosaModal').modal('show');


    const contactoData = activeDatosEtapas["Contacto Inicial y Datos"] || {};
    const debitoData = activeDatosEtapas["Autorización de Descuento Débito"] || {};
    const emisionData = activeDatosEtapas["Emisión de Póliza"] || {};
    const cotizacionData = activeDatosEtapas["Cotización y Pre-Asegurabilidad"] || {};


    $('#ventaExitosaTipoSeguro').text(productosAsignados || 'Seguro');

    $('#nombreClienteExito').text(currentLeadData.nombre || 'N/A');
    $('#nombreClienteExitoDetail').text(currentLeadData.nombre || 'N/A');
    $('#documentoClienteExito').text(currentLeadData.tipoDocumento|| 'N/A');
    $('#emailClienteExito').text(currentLeadData.correo || 'N/A');
    $('#telefonoClienteExito').text(currentLeadData.telefono || 'N/A');

    if (productosAsignados === "Seguro de Desempleo") {
      $('#empleadorClienteExito').text(contactoData.nombreEmpleador || 'N/A');
      $('#vinculacionClienteExito').text(contactoData.tipoVinculacion || 'N/A');
      $('#fechaInicioVigenciaExito').text(emisionData.fechaInicioVigencia || 'N/A');
      $('#fechaFinVigenciaExito').text(emisionData.fechaFinVigencia || 'N/A');
    } else {
      $('#empleadorClienteExito').parent().hide();
      $('#vinculacionClienteExito').parent().hide();
      $('#fechaInicioVigenciaExito').text(emisionData.fechaVigenciaPoliza || 'N/A');
      $('#fechaFinVigenciaExito').text('N/A');
      $('#valorPolizaExito').text(new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP'
      }).format(productosAsignados === "Seguro de Vida" ? cotizacionData.primaVidaITP || 0 : datosEtapasDesempleo["Contacto Inicial y Datos"].costoProteccionMensual || 0));
    }


    $('#medioDebitoExito').text(debitoData.canalDescuento || 'N/A');
    $('#numeroSolicitudExito').text(currentLeadData[2] || 'N/A');
    $('#numeroPolizaExito').text(emisionData.numeroCertificadoFinal || emisionData.numeroPoliza || 'N/A');

    if (productosAsignados === "Seguro de Vida") {
      $('#ventaExitosaModalHeader').css('background-color', '#4CAF50');
    } else if (productosAsignados === "Seguro de Desempleo") {
      $('#ventaExitosaModalHeader').css('background-color', '#FFC107');
    } else {
      $('#ventaExitosaModalHeader').css('background-color', '#673ab7');
    }
  });

  $('#ventaExitosaModal').off('click', '#finDelFlujo').on('click', '#finDelFlujo', function (e) {
    activeDatosEtapas["Emisión de Póliza"].resultadoEmision = "Confirmacion de venta";
    $('#modalGestionLead').modal('hide');
    $('#ventaExitosaModal').modal('hide');

    guardaEtapa()
  })


  $('#BtnInformacionActivacionPoliza').off('click').on('click', function (e) {
    if (productosAsignados === "Seguro de Desempleo") {
      $('#modalGestionLead').modal('hide');
      $('#informacionActivacionPolizaModal').modal('show');
    }
  });
  $('#BtnFinalizarVentaDesempleo').off('click').on('click', function (e) {
    if (productosAsignados === "Seguro de Desempleo") {
      $('#modalGestionLead').modal('hide');
      $('#finalizarVentaModal').modal('show');
    }
  });
  const modalesSecundarios = [
    '#initialScriptModal',
    '#formularioDesempleoModal',
    '#declaracionAsegurabilidadIndModal',
    '#declaracionAsegurabilidad',
    '#formularioModal',
    '#autorizacionInfoGeneralModal',
    '#autorizacionDescuentoModal',
    '#agregarBeneficiariosModal',
    '#reiterarCoberturasIndModal',
    '#informacionActivacionPolizaModal',
    '#finalizarVentaModal',
    '#ventaExitosaModal'
  ];

  modalesSecundarios.forEach(modalId => {
    $(modalId).on('hidden.bs.modal', function () {
      saveCurrentFormToActiveDatosEtapas();
      $('#modalGestionLead').modal('show');
      updateLeadInfoDisplay();


    });
  });

  $('#initialScriptModal').off('click', '#btnAceptarDatos').on('click', '#btnAceptarDatos', function () {
    $('#aceptaDatosPersonalesSwitch').prop('checked', true);

    if (productosAsignados === "Seguro de Vida" && etapaNombres[currentEtapaIndex] === "Contacto Inicial y Datos") {
      const fechaNacimientoVal = $('#fechaNacimiento').val();
      const tipoDocumentoVal = $('#tipoDocumento').val();
      const generoVidaVal = $('#genero').val();
      const observacionesPresentacionVal = $('#observacionesPresentacion').val();
      const aceptaDatosPersonalesChecked = $('#aceptaDatosPersonalesSwitch').is(':checked');


      const nombreClienteActualizado = $('#nombreClienteGuion').val().trim();
      const emailClienteActualizado = $('#emailClienteGuion').val().trim();

      currentLeadData.nombre = nombreClienteActualizado;  
      currentLeadData.correo = emailClienteActualizado; 

     $('#LeadNombre').text(nombreClienteActualizado);
     $('#DLeadNombre').text(nombreClienteActualizado);
     $('#LeadInfoCorreo').text(emailClienteActualizado);


      let allFieldsValid = true;

      const edadDisplay = $('#edad').text();
      if (edadDisplay === 'N/A' || edadDisplay === 'Digita fecha' || parseInt(edadDisplay) < 0) {
        showWarningAlertbasic("Por favor, valide la edad antes de continuar, ingresando la fecha de nacimiento y haciendo clic en 'Validar Edad'.");
        $('#fechaNacimiento').addClass('is-invalid');
        return;
      } else {
        $('#fechaNacimiento').removeClass('is-invalid');
      }
      if (!tipoDocumentoVal) {
        showWarningAlertbasic("Por favor, seleccione el tipo de documento.");
        $('#tipoDocumento').addClass('is-invalid');
        allFieldsValid = false;
      } else {
        $('#tipoDocumento').removeClass('is-invalid');
      }

      if (!generoVidaVal) {
        showWarningAlertbasic("Por favor, seleccione el genero.");
        $('#genero').addClass('is-invalid');
        allFieldsValid = false;
      } else {
        $('#genero').removeClass('is-invalid');
      }

      if (!aceptaDatosPersonalesChecked) {
        showWarningAlertbasic("Debe autorizar el tratamiento de datos personales.");

        allFieldsValid = false;
      } else {
      }

      if (!allFieldsValid) {
        return;
      }
    }


    datosEtapasVida["Contacto Inicial y Datos"].nomAgt = $('#UserName').text();
    datosEtapasVida["Contacto Inicial y Datos"].emailCte = emailClienteActualizado;
    datosEtapasVida["Contacto Inicial y Datos"].autorizaDatosPersonales = true;
    datosEtapasVida["Contacto Inicial y Datos"].fechaNacimiento = $('#fechaNacimiento').val();
    datosEtapasVida["Contacto Inicial y Datos"].tipoDocumento = $('#tipoDocumento').val();
    datosEtapasVida["Contacto Inicial y Datos"].genero = $('#genero').val();
    datosEtapasVida["Contacto Inicial y Datos"].observacionesPresentacion = $('#observacionesPresentacion').val();

    datosEtapasVida["Cotización y Pre-Asegurabilidad"].periosidad = $('#selectPeriodicidad').val();
    datosEtapasVida["Cotización y Pre-Asegurabilidad"].nPagosMensuales = parseInt($('#selectNPagos').val());
    datosEtapasVida["Cotización y Pre-Asegurabilidad"].valorAseguradoVida = valorAsegurado;
    datosEtapasVida["Cotización y Pre-Asegurabilidad"].primaVidaITP = prima;
    datosEtapasVida["Cotización y Pre-Asegurabilidad"].fechaCotizacionVida = new Date().toLocaleDateString('es-CO');

    $('#initialScriptModal').modal('hide');
    $('#modalGestionLead').modal('show');

    $('#nombreClienteGuion').val('');
    $('#emailClienteGuion').val('');
    $('#canonArrendamientoGuion').val('');
    $('#administracion').val('0');
    $('#costoProteccionGuion').text('');
    $('#nPagosCubrir').html('');
    $('#valorAsegurado').text('');
    $('#costoTotal').text('');
    updateLeadInfoDisplay();


  });


  $('#initialScriptModal').off('click', '#btnRechazarDatos').on('click', '#btnRechazarDatos', function () {
    $('#initialScriptModal').modal('hide');
    $('#modalGestionLead').modal('hide');

    showWarningAlert("Sr, para finalizar puede continuar con el proceso de arrendamiento del inmueble comunicándose con su inmobiliaria. ¿Desea desistir la gestión?", function (confirmed) {
      if (confirmed) {
        guardaEtapa(false, "No Asegurable");

      }
    });
  });
  // ... dentro de la función attachEtapaEventListeners()

  // Listener para el modal de Declaración de Asegurabilidad Independiente
  $('#declaracionAsegurabilidadIndModal input[name="autorizaDatosInd"]').on('change', function () {
    if ($(this).val() === 'no') {
      showWarningAlert("Sr, para finalizar puede continuar con el proceso de arrendamiento del inmueble comunicándose con su inmobiliaria. ¿Desea desistir la gestión?", function (confirmed) {
        if (confirmed) {
          guardaEtapa(false, "No autoriza tratamiento de datos");
        } else {
          $('input[name="autorizaDatosInd"][value="si"]').prop('checked', true);
        }
      });
    }
  });


  $('#declaracionAsegurabilidadIndModal input[name="ocupacionLicitaind"]').on('change', function () {
    if ($(this).val() === 'no') {
      showWarningAlert("Sr, para finalizar puede continuar con el proceso de arrendamiento del inmueble comunicándose con su inmobiliaria. ¿Desea desistir la gestión?", function (confirmed) {
        if (confirmed) {
          guardaEtapa(false, "No Asegurable");
        } else {
          $('input[name="ocupacionLicitaind"][value="si"]').prop('checked', true);
        }
      });
    }
  });
  $('#declaracionAsegurabilidadIndModal input[name="ocupacionLicitaind"]').on('change', function () {
    if ($(this).val() === 'no') {
      showWarningAlert("Sr, para finalizar puede continuar con el proceso de arrendamiento del inmueble comunicándose con su inmobiliaria. ¿Desea desistir la gestión?", function (confirmed) {
        if (confirmed) {
          guardaEtapa(false, "No Asegurable");
        } else {
          $('input[name="ocupacionLicitaind"][value="si"]').prop('checked', true);
        }
      });
    }
  });

  $('#formularioDesempleoModal input[name="autorizaDatos"]').on('change', function () {
    if ($(this).val() === 'no') {
      showWarningAlert("Sr, para finalizar puede continuar con el proceso de arrendamiento del inmueble comunicándose con su inmobiliaria. ¿Desea desistir la gestión?", function (confirmed) {
        if (confirmed) {
          guardaEtapa(false, "No Asegurable");
        } else {
          $('input[name="autorizaDatos"][value="si"]').prop('checked', true);
        }
      });
    }
  });

  $('#formularioDesempleoModal input[name="continuarVentaIndependiente"]').on('change', function () {
    if ($(this).val() === 'no') {
      showWarningAlert("Sr, para finalizar puede continuar con el proceso de arrendamiento del inmueble comunicándose con su inmobiliaria. ¿Desea desistir la gestión?", function (confirmed) {
        if (confirmed) {
          guardaEtapa(false, "No Asegurable");
        } else {
          $('input[name="continuarVentaIndependiente"][value="si"]').prop('checked', true);
        }
      });
    }
  });


  $('#declaracionAsegurabilidadIndModal input[name="autorizaInfoGeneral"]').on('change', function () {
    if ($(this).val() === 'no') {
      showWarningAlert("Sr, para finalizar puede continuar con el proceso de arrendamiento del inmueble comunicándose con su inmobiliaria. ¿Desea desistir la gestión?", function (confirmed) {
        if (confirmed) {
          guardaEtapa(false, "No Asegurable");
        } else {
          $('input[name="autorizaInfoGeneral"][value="si"]').prop('checked', true);
        }
      });
    }
  });
  $('#declaracionAsegurabilidadIndModal input[name="resideColombia"]').on('change', function () {
    if ($(this).val() === 'no') {
      showWarningAlert("Sr, para finalizar puede continuar con el proceso de arrendamiento del inmueble comunicándose con su inmobiliaria. ¿Desea desistir la gestión?", function (confirmed) {
        if (confirmed) {
          guardaEtapa(false, "No Asegurable");
        } else {
          $('input[name="resideColombia"][value="si"]').prop('checked', true);
        }
      });
    }
  });

  $('#declaracionAsegurabilidadIndModal input[name="seguridadSocial"]').on('change', function () {
    if ($(this).val() === 'beneficiario') {
      showWarningAlert("Sr, para finalizar puede continuar con el proceso de arrendamiento del inmueble comunicándose con su inmobiliaria. ¿Desea desistir la gestión?", function (confirmed) {
        if (confirmed) {
          guardaEtapa(false, "No Asegurable");
        } else {
          $('input[name="seguridadSocial"][value="cotizante"]').prop('checked', true);
        }
      });
    }
  });
  $('#declaracionAsegurabilidadIndModal input[name="otraOcupacionInd"]').on('change', function () {
    const selectedValue = $(this).val();
    if (selectedValue === 'si') {
      $('#otraOcupacionIndContainer').show();
      $('#otraOcupacionIndText').prop('required', true);
    } else {
      $('#otraOcupacionIndContainer').hide();
      $('#otraOcupacionIndText').prop('required', false).val('');
    }
  });


  $('#aceptaDatosPersonalesSwitch').off('change');

  $('#autorizacionDescuentoModal').off('click', '#guardarDescuento').on('click', '#guardarDescuento', function (e) {
    e.preventDefault();
    const form = $('#autorizacionDescuentoForm');

    if (form[0].checkValidity()) {
      const autorizaDebitoAutomatico = $('#autorizoDebitoAutomaticoSi').is(':checked');
      const entiendeMoraPrima = $('#entiendeMoraSi').is(':checked');

      if (!autorizaDebitoAutomatico) {
        showWarningAlert("El cliente no acepta el débito automático.", function (confirmed) {
          if (confirmed) {
            processSaveDebitoData(form, autorizaDebitoAutomatico, entiendeMoraPrima);
          }
        });
      } else if (!entiendeMoraPrima) {
        showWarningAlert("El cliente no entiende la mora de la prima. Debe confirmar para continuar con la venta. ¿Desea continuar?", function (confirmed) {
          if (confirmed) {
            guardaEtapa(false, "No Asegurable");
          } else {
          }
        });
      } else {
        const isAccountNumberValid = validateAccountNumber();
        if (!isAccountNumberValid) {
          showWarningAlertbasic("Por favor, corrija el número de cuenta/tarjeta.");
          return;
        }
        processSaveDebitoData(form, autorizaDebitoAutomatico, entiendeMoraPrima);
      }
    } else {
      form[0].reportValidity();
    }
    form[0].reset();
  });

  function processSaveDebitoData(form, autorizaDebitoAutomatico, entiendeMoraPrima) {
    activeDatosEtapas["Autorización de Descuento Débito"].canalDescuento = $('#canalDescuento').val();
    activeDatosEtapas["Autorización de Descuento Débito"].numeroCuentaDebito = $('#numeroCuenta').val();
    activeDatosEtapas["Autorización de Descuento Débito"].fechaVencimientoTC = $('#fechaVencimientoTc').val();
    activeDatosEtapas["Autorización de Descuento Débito"].numeroCuotasTC = parseInt($('#numeroCuotasTc').val());
    activeDatosEtapas["Autorización de Descuento Débito"].franquiciaDescuento = $('#franquiciaDescuento').val();
    activeDatosEtapas["Autorización de Descuento Débito"].entidadBancaria = $('#entidadBancariaCuenta').val();

    let primaFinalParaGuardar = 0;
    if (productosAsignados === "Seguro de Vida") {
      const cotizacionData = activeDatosEtapas["Cotización y Pre-Asegurabilidad"] || {};
      primaFinalParaGuardar = cotizacionData.primaVidaITP || 0;
    } else {
      primaFinalParaGuardar = parseFloat($('#valorPrima').val());
    }
    activeDatosEtapas["Autorización de Descuento Débito"].valorPrima = primaFinalParaGuardar;
    activeDatosEtapas["Autorización de Descuento Débito"].autorizaDescuentoAutomatico = autorizaDebitoAutomatico;
    activeDatosEtapas["Autorización de Descuento Débito"].entiendeMoraPrima = entiendeMoraPrima;
    activeDatosEtapas["Autorización de Descuento Débito"].fechaAutorizacionDebito = new Date().toLocaleDateString('es-CO');

    $('#autorizacionDescuentoModal').modal('hide');
    $('#modalGestionLead').modal('show');
    updateLeadInfoDisplay();
  }

  $('#autorizacionDescuentoModal').off('click', '#btnRechazarDatos').on('click', '#btnRechazarDatos', function () {
    guardaEtapa(false, "No Asegurable");
    $('#autorizacionDescuentoModal').modal('hide');
    $('#modalGestionLead').modal('hide');
  });


  // Agrega esta función en tu código para guardar los datos del modal
  $('#formularioDesempleoModal').off('click', '#guardarLead').on('click', '#guardarLead', function (e) {
    e.preventDefault();

    const form = $('#leadAuthForm');
    if (!form[0].checkValidity()) {
      form[0].reportValidity();
      return;
    }

    // Recopila los datos del formulario de manera eficiente
    const formData = {};
    form.find('input, select, textarea').each(function () {
      const input = $(this);
      const name = input.attr('name');
      if (name) {
        if (input.is(':radio')) {
          if (input.is(':checked')) {
            formData[name] = input.val();
          }
        } else {
          formData[name] = input.val();
        }
      }
    });

    const contactoInicial = datosEtapasDesempleo["Contacto Inicial y Datos"];
    Object.assign(contactoInicial, {
      autorizaDatosPersonales: formData.autorizaDatos === 'si',
      emailCte: formData.correoElectronico,
      nombreEmpleador: formData.nombreEmpleador,
      tipoVinculacion: formData.tipoVinculacion,
      tipoContratoLaboral: formData.tipoContratoLaboral,
      continuarVentaIndependiente: formData.continuarVentaIndependiente === 'si',
      continuarVentaContrato12: formData.continuarVentaContrato12 === 'si',
      continuarVentaContrato3: formData.continuarVentaContrato3 === 'si',
      continuarVentaContrato4: formData.continuarVentaContrato4 === 'si',
      continuarVentaContrato5: formData.continuarVentaContrato5 === 'si',
      continuarVentaContrato6: formData.continuarVentaContrato6 === 'si',
      medioDebito: formData.medioDebito || formData.medioDebito12 || formData.medioDebito3 || formData.medioDebito4 || formData.medioDebito5 || formData.medioDebito6,
      canonArrendamiento: parseFloat(formData.canonArrendamientoDM),
      administracion: parseFloat(formData.administracionDM) || 0,
      costoProteccionMensual: parseFloat($('[name="costoProteccionDM"]').text().replace(/[^0-9,-]+/g, '').replace(',', '.')) || 0,
    });
    updateLeadInfoDisplay();

    $('#formularioDesempleoModal').modal('hide');
    $('#modalGestionLead').modal('show');

  });


  $('#declaracionAsegurabilidadIndModal').off('click', '#guardarDeclaracionInd').on('click', '#guardarDeclaracionInd', function (e) {
    e.preventDefault();
    const form = $('#declaracionAsegurabilidadIndForm');
    if (form[0].checkValidity()) {
      const cotizacionDesempleo = datosEtapasDesempleo["Cotización y Pre-Asegurabilidad"] || {};
      cotizacionDesempleo.autorizaDatosInd = $('input[name="autorizaDatosInd"]:checked').val() === 'si';
      cotizacionDesempleo.ocupacionLicitaInd = $('input[name="ocupacionLicitaind"]:checked').val() === 'si';
      cotizacionDesempleo.procesadoPenalInd = $('input[name="procesadoPenalind"]:checked').val() === 'si';
      cotizacionDesempleo.otraOcupacionInd = $('input[name="otraOcupacionInd"]:checked').val();
      cotizacionDesempleo.otraOcupacionIndText = $('#otraOcupacionIndText').val();
      datosEtapasDesempleo["Cotización y Pre-Asegurabilidad"] = cotizacionDesempleo;
      cotizacionDesempleo.residePermanentemente = $('input[name="ResideSi"]:checked').val() === 'si';
      cotizacionDesempleo.cotizante = $('input[name="cotizante"]:checked').val() === 'cotizante';


      $('#declaracionAsegurabilidadIndModal').modal('hide');
      $('#modalGestionLead').modal('show');
      updateLeadInfoDisplay();
    } else {
      form[0].reportValidity();
    }
  });

  $('#autorizacionInfoGeneralModal').off('click', '#guardarAutorizacionInfoGeneral').on('click', '#guardarAutorizacionInfoGeneral', function (e) {
    e.preventDefault();
    const form = $('#autorizacionInfoGeneralForm');
    if (form[0].checkValidity()) {
      const declaracionDesempleo = datosEtapasDesempleo["Declaración de Asegurabilidad"] || {};
      declaracionDesempleo.autorizaInfoGeneral = $('input[name="autorizaInfoGeneral"]:checked').val() === 'si';
      datosEtapasDesempleo["Declaración de Asegurabilidad"] = declaracionDesempleo;

      $('#autorizacionInfoGeneralModal').modal('hide');
      $('#modalGestionLead').modal('show');
      updateLeadInfoDisplay();
    } else {
      form[0].reportValidity();
    }
  });

  $('#reiterarCoberturasIndModal').off('click', '#guardarReiteracionInd').on('click', '#guardarReiteracionInd', function (e) {
    e.preventDefault();
    const form = $('#reiterarCoberturasIndForm');
    if (form[0].checkValidity()) {
      const beneficiariosDesempleo = datosEtapasDesempleo["Beneficiarios y Autorizaciones"] || {};
      beneficiariosDesempleo.continuarReiteracionInd = $('#continuarInd').val();
      beneficiariosDesempleo.observacionesRectificacion = $('textarea[name="observacionesRectificacion"]').val() || "";
      beneficiariosDesempleo.fechaRectificacion = new Date().toLocaleDateString('es-CO');
      datosEtapasDesempleo["Beneficiarios y Autorizaciones"] = beneficiariosDesempleo;

      $('#reiterarCoberturasIndModal').modal('hide');
      $('#modalGestionLead').modal('show');
      updateLeadInfoDisplay();
    } else {
      form[0].reportValidity();
    }
  });

  $('#informacionActivacionPolizaModal').off('click', '#finalizarProcesoVenta').on('click', '#finalizarProcesoVenta', function (e) {
    e.preventDefault();
    const form = $('#activacionPolizaForm');
    if (form[0].checkValidity()) {
      const emisionDesempleo = datosEtapasDesempleo["Emisión de Póliza"] || {};
      emisionDesempleo.confirmacionVentaActivacion = $('#confirmacionVenta').val();
      emisionDesempleo.fechaActivacionPoliza = new Date().toLocaleDateString('es-CO');
      datosEtapasDesempleo["Emisión de Póliza"] = emisionDesempleo;

      $('#informacionActivacionPolizaModal').modal('hide');
      $('#modalGestionLead').modal('show');
      updateLeadInfoDisplay();
    } else {
      form[0].reportValidity();
    }
  });

  $('#finalizarVentaModal').off('click', '#guardarFinalizacionVenta').on('click', '#guardarFinalizacionVenta', function (e) {
    e.preventDefault();
    $('#finalizarVentaModal').modal('hide');
    $('#modalGestionLead').modal('show');
    updateLeadInfoDisplay();
    guardaEtapa()

  });

  $('#canalDescuento').off('change').on('change', function () {
    if ($(this).val() === 'Tarjeta Credito') {
      $('#tarjetaCreditoFields').show();
      $('#fechaVencimiento').prop('required', true);
      $('#numeroCuotas').prop('required', true);
    } else {
      $('#tarjetaCreditoFields').hide();
      $('#fechaVencimiento').prop('required', false).val('');
      $('#numeroCuotas').prop('required', false).val('');
    }
  });

  $("#infoMedica").off('click').on('click', function (event) {
    event.preventDefault();
    const $button = $(this);
    const form = $('#leadManagementForm');

    if (!form[0].checkValidity()) {
      form[0].reportValidity();
      return;
    }

    const solicitud = $("#LeadInfoSolicitud").text();
    if (!solicitud) {
      alert("Error: No se pudo obtener el ID de la Solicitud. Por favor, asegúrese de que el campo 'LeadInfoSolicitud' esté presente y contenga el ID.");
      return;
    }

    const declaracionVida = datosEtapasVida["Declaración de Asegurabilidad"] || {};
    declaracionVida.peso = $('#peso').val();
    declaracionVida.estatura = $('#estatura').val();
    declaracionVida.imcCalculado = $('#imcCalculado').val();
    declaracionVida.observacionImc = $('#observacionImc').val();
    declaracionVida.estadoAsegurabilidad = $('#asegurable').val();
    declaracionVida.hipertensionArterial = $('#preguntaHipertensionSi').is(':checked');
    declaracionVida.colesterolTrigliceridosElevados = $('#preguntaColesterolSi').is(':checked');
    declaracionVida.diabetes = $('#preguntaDiabetesSi').is(':checked');
    declaracionVida.enfermedadCoronariaInfarto = $('#preguntaCoronariaSi').is(':checked');
    declaracionVida.insuficienciaRenal = $('#preguntaInsuficienciaRenalSi').is(':checked');
    declaracionVida.cancerTumores = $('#preguntaCancerSi').is(':checked');
    declaracionVida.derrameTrombosisCerebral = $('#preguntaDerrameCerebralSi').is(':checked');
    declaracionVida.enfermedadesPsicologicasPsiquiatricas = $('#preguntaPsicologicasSi').is(':checked');
    declaracionVida.sidaVih = $('#preguntaSidaSi').is(':checked');
    declaracionVida.pruebaVihPositiva = $('#preguntaVihPositivaSi').is(':checked');

    declaracionVida.tratamientoAlcoholAlucinogenos = $('#preguntaAlcoholismoSi').is(':checked');
    declaracionVida.cirugiaProgramada = $('#preguntaCirugiaSi').is(':checked');
    declaracionVida.autorizacionInformacionMedica = $('#autorizacionInfoMedica').is(':checked');
    declaracionVida.fechaAsegurabilidad = new Date().toLocaleDateString('es-CO');

    const secuelasRadioVal = $('input[name="preguntaSecuelas"]:checked').val();
    if (secuelasRadioVal === 'otro') {
      declaracionVida.secuelasEnfermedadAccidente = $('#otroSecuelas').val().trim();
    } else if (secuelasRadioVal === 'si') {
      declaracionVida.secuelasEnfermedadAccidente = true;
    } else if (secuelasRadioVal === 'no') {
      declaracionVida.secuelasEnfermedadAccidente = false;
    } else {
      declaracionVida.secuelasEnfermedadAccidente = '';
    }

    const diagnosticoRadioVal = $('input[name="preguntaDiagnosticoEnfermedad"]:checked').val();
    if (diagnosticoRadioVal === 'otro') {
      declaracionVida.diagnosticoEnfermedadFracturas = $('#otroDiagnosticoEnfermedad').val().trim();
    } else if (diagnosticoRadioVal === 'si') {
      declaracionVida.diagnosticoEnfermedadFracturas = true;
    } else if (diagnosticoRadioVal === 'no') {
      declaracionVida.diagnosticoEnfermedadFracturas = false;
    } else {
      declaracionVida.diagnosticoEnfermedadFracturas = '';
    }

    datosEtapasVida["Declaración de Asegurabilidad"] = declaracionVida;

    if (!datosEtapasVida["Declaración de Asegurabilidad"].autorizacionInformacionMedica) {
      showWarningAlertbasic("Debe aceptar la autorización de información médica para continuar.");
      return;
    }
    if (declaracionVida.estadoAsegurabilidad === 'NO ASEGURABLE') {
      showWarningAlert("Cliente No Asegurable, la gestion va a desistir ¿seguro?", function (confirmed) {
        if (confirmed) {
          guardaEtapa(false, "No Asegurable");
          $button.prop('disabled', true).html('<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Guardando...');

          $button.prop('disabled', false).html('<i class="bi bi-save me-2"></i> Guardar Información Médica');
          $('#formularioModal').modal('hide');
          $('#modalGestionLead').modal('show');
          updateLeadInfoDisplay();
        } else {
          $button.prop('disabled', false).html('<i class="bi bi-save me-2"></i> Guardar Información Médica');
        }
      });
    } else {
      $button.prop('disabled', true).html('<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Guardando...');
      $button.prop('disabled', false).html('<i class="bi bi-save me-2"></i> Guardar Información Médica');
      $('#formularioModal').modal('hide');
      $('#modalGestionLead').modal('show');
      updateLeadInfoDisplay();
    }
  });

  $('#frecuenciaDeporte').off('change').on('change', function () {
    const selectedValue = $(this).val();
    const $this = $(this);
    if (selectedValue === '6') {
      showWarningAlert("Son demaciados deportes extremos el cliente no se puede asegurar y la gestion va a desistir ¿Seguro?", function (confirmed) {
        if (confirmed) {
          guardaEtapa(false, "No Asegurable");
          $('#declaracionAsegurabilidad').modal('hide');
          $('#modalGestionLead').modal('hide');
        } else {
          $this.val('');
        }
      });
    }
  });

  
    $('#sarlaftCheckbox').off('change').on('change', function () {
      if ($(this).is(':checked')) {
        $('#sarlaftEstado').text('Sarlaft Ok');
        const declaracionVida = datosEtapasVida["Declaración de Asegurabilidad"] || {};
        declaracionVida.sarlaft = $('#sarlaftCheckbox').is(':checked');;
      } else {
        $('#sarlaftEstado').text('Radica sarlaft');
      }
    });



  $("#infoAsegurabilidad").off('click').on('click', function (event) {
    event.preventDefault();
    const $button = $(this);
    const form = $('#AsegurabilidadleadManagementForm');

    if (!form[0].checkValidity()) {
      form[0].reportValidity();
      return;
    }

    const solicitud = $("#LeadInfoSolicitud").text();
    const actividadLicita = $('input[name="pregunta1Licito"][value="si"]').is(':checked');
    const procesoPenal = $('input[name="pregunta2ProcesoPenal"][value="si"]').is(':checked');
    const frecuDeportes = $('#frecuenciaDeporte').val();

    const declaracionVida = datosEtapasVida["Declaración de Asegurabilidad"] || {};
    declaracionVida.actividadesLicita = actividadLicita;
    declaracionVida.procesoPenal = procesoPenal;
    declaracionVida.frecuenciaDeportesAltoRiesgo = frecuDeportes;

    datosEtapasVida["Declaración de Asegurabilidad"] = declaracionVida;


    $button.prop('disabled', true).html('<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Guardando...');

    $button.prop('disabled', false).html('Guardar Información Asegurabilidad');
    $('#declaracionAsegurabilidad').modal('hide');
    $('#modalGestionLead').modal('show');
    updateLeadInfoDisplay();
    form[0].reset();
  });

  $('#leadManagementForm input[type="radio"]').on('change', function () {
    const $this = $(this);
    if ($this.val() === 'si' && $this.is(':checked') && $this.attr('name') !== 'preguntaCirugia') {
      showWarningAlert("La gestion va a desistir esta seguro", function (confirmed) {
        if (confirmed) {
          guardaEtapa(false, "No Asegurable");
          $('#formularioModal').modal('hide');
          $('#modalGestionLead').modal('hide');
        } else {
          const radioGroupName = $this.attr('name');
          $(`input[name="${radioGroupName}"][value="no"]`).prop('checked', true);
        }
      });
    }
  });

  $('#AsegurabilidadleadManagementForm input[type="radio"]').on('change', function () {
    const $this = $(this);
    const radioGroupName = $this.attr('name');
    let message = "";
    let desistReason = "";

    if ($this.val() === 'no' && $this.is(':checked') && radioGroupName === 'pregunta2ProcesoPenal') {
      message = "Sr. XXXXXXX, para finalizar puede continuar con el proceso de arrendamiento del inmueble comunicándose con su inmobiliaria.";
      desistReason = "Cliente no asegurable (Declaración de Asegurabilidad - Sarlaft/Penal)";
    }
    else if ($this.val() === 'no' && $this.is(':checked') && radioGroupName === 'pregunta1Licito') {
      message = "Sr. XXXXXXX, para finalizar puede continuar con el proceso de arrendamiento del inmueble comunicándose con su inmobiliaria.";
      desistReason = "Cliente no asegurable (Declaración de Asegurabilidad - Actividad Ilícita)";
    }

    if (message) {
      showWarningAlert(message, function (confirmed) {
        if (confirmed) {
          guardaEtapa(false, "No Asegurable");
          $('#declaracionAsegurabilidad').modal('hide');
          $('#modalGestionLead').modal('hide');
        } else {
          $(`input[name="${radioGroupName}"][value="si"]`).prop('checked', true);
        }
      });
    }
  });

  setFechaVigenciaLimits();

}



function renderEtapas(etapaNombre) {
  const gestionBody = $("#gestionEtapaBody");
  const etapaActualSpan = $("#EtapaActual");
  gestionBody.empty();

  let productType = "";
  if (productosAsignados === "Seguro de Vida") {
    productType = "Seguro de Vida";
    activeDatosEtapas = datosEtapasVida;
  } else if (productosAsignados === "Seguro de Desempleo") {
    productType = "Seguro de Desempleo";
    activeDatosEtapas = datosEtapasDesempleo;
  } else {
    console.error("No se encontró un producto asignado válido para el lead actual.");
    productType = "Seguro de Vida";
    activeDatosEtapas = datosEtapasVida;
  }

  const config = etapasConfig[productType]?.[etapaNombre];
  $('#HistoryGestion').text(etapaNombre);

  if (config) {
    etapaActualSpan.text(etapaNombre);
    gestionBody.append(config.formHtml(etapaNombre));
    gestionBody.append(config.botonesHtml);

    const acordeonMap = [
      { etapa: "Contacto Inicial y Datos", ids: ["#collapsePersonal", "#collapseInmueble"] },
      { etapa: "Cotización y Pre-Asegurabilidad", ids: ["#collapseSeguroVida", "#collapseSeguroDesempleo"] },
      { etapa: "Declaración de Asegurabilidad", ids: ["#collapseAsegurabilidad"] },
      { etapa: "Autorización de Descuento Débito", ids: ["#collapseDebito"] },
      { etapa: "Beneficiarios y Autorizaciones", ids: ["#collapseBeneficiarios"] },
      { etapa: "Emisión de Póliza", ids: ["#collapseEmision"] }
    ];

    $('.accordion-item').css('display', 'none');
    $('.accordion-collapse').collapse('hide');

    const index = etapaNombres.indexOf(etapaNombre);

    acordeonMap.forEach((mapItem, mapIndex) => {
      let accordionsToProcess = [];

      if (mapItem.etapa === "Cotización y Pre-Asegurabilidad") {
        if (productosAsignados === "Seguro de Vida") {
          accordionsToProcess.push("#collapseSeguroVida");
        } else if (productosAsignados === "Seguro de Desempleo") {
          accordionsToProcess.push("#collapseSeguroDesempleo");
        }
      } else {
        accordionsToProcess = mapItem.ids;
      }

      accordionsToProcess.forEach(id => {
        const $accordionItem = $(id).closest(".accordion-item");
        $accordionItem.css("display", "block");

        if (mapIndex === index) {
          if (mapItem.etapa === "Contacto Inicial y Datos" && id === "#collapseInmueble") {
            $(id).collapse("hide");
          } else {
            $(id).collapse("show");
          }
        } else if (mapIndex < index) {
          $(id).collapse("hide");
        } else {
          $(id).collapse("hide");
          $accordionItem.css("display", "none");
        }
      });
    });

    if (etapaNombre === "Contacto Inicial y Datos") {
      renderProductosAsignados(productosAsignados);
    }


    attachEtapaEventListeners();
    updateLeadInfoDisplay();

    const highestReachedStage = leadActualEtapaGuardada || etapaNombre;
    actualizarEtapaFunnel(etapaNombre, highestReachedStage);
    cargarHistorial()

  } else {
    gestionBody.html('<p class="text-danger">Etapa no encontrada o configurada para el producto seleccionado.</p>');
    etapaActualSpan.text("Error");
    $("#BtnGuardarEtapa, #BtnAvanzarEtapa, #BtnRetrocederEtapa").prop('disabled', true);
  }
}


function cargarHistorial() {
  const historialTablaBody = $("#HistorialGestiones");
  historialTablaBody.empty();

  let gestionesString = currentLeadData.historiaGestiones;
  let allGestiones = [];

  if (gestionesString && String(gestionesString).trim() !== "") {
    let cleanJsonString = String(gestionesString).trim();
    if (cleanJsonString.startsWith(")]}',")) {
      cleanJsonString = cleanJsonString.substring(5);
    }
    try {
      const parsedHistory = JSON.parse(cleanJsonString);
      allGestiones = Array.isArray(parsedHistory) ? parsedHistory : [parsedHistory];
    } catch (e) {
      console.error("Error al parsear el historial de gestiones desde currentLeadData:", e, "Cadena:", cleanJsonString);
      allGestiones = [];
    }
  }

  allGestiones.sort((a, b) => {
    const fechaA = new Date(a.fecha);
    const fechaB = new Date(b.fecha);
    return fechaB.getTime() - fechaA.getTime();
  });

  if (allGestiones.length === 0) {
    let tr = $("<tr></tr>");
    tr.append($("<td colspan='5'>No hay historial de gestiones.</td>"));
    historialTablaBody.append(tr);
    return;
  }

  let htmlContent = '';
  allGestiones.forEach(gestion => {
    const fechaGestion = gestion.fecha || "N/A";
    const usuarioGestion = gestion.usuario || "N/A";
    const accionGestion = gestion.accionRealizada || "N/A";
    const etapa = gestion.leadEtapaActual || "N/A";

    const productos = Array.isArray(gestion.productosGestion) ? gestion.productosGestion.join(', ') : (gestion.productosGestion || "N/A");

    const observaciones = gestion.observaciones || "Sin observaciones específicas";
    htmlContent += `
            <tr>
                <td>${fechaGestion}</td>
                <td>${etapa} - ${accionGestion}</td>
                <td>${usuarioGestion}</td>
                <td>${productos}</td>
                <td>${observaciones}</td>
            </tr>
        `;
  });
  historialTablaBody.append(htmlContent);
}

function guardaEtapa(forceNavigation = false, specificAction = null) {
  const fechaHoraActual = getCurrentDateTimeFormatted();
  const gestionBody = $("#gestionEtapaBody");
  const currentForm = gestionBody.find("form");

  saveCurrentFormToActiveDatosEtapas();

  if (currentForm.length === 0) {
    showWarningAlertbasic("Error: No se encontró un formulario para guardar.");
    return;
  }

   let gestionesArray = [];
  try {
    const gestionesString = currentLeadData.historiaGestiones;
    if (gestionesString && gestionesString.trim() !== "") {
      const parsedHistory = JSON.parse(gestionesString);
      gestionesArray = Array.isArray(parsedHistory) ? parsedHistory : [parsedHistory];
    }
  } catch (e) {
    gestionesArray = [];
    console.error("Error al parsear el historial de gestiones de currentLeadData:", e);
  }

  const etapaActualNombre = etapaNombres[currentEtapaIndex];
  const usuario = $("#UserName").text();
  const solicitud = $("#LeadInfoSolicitud").text();
  let isValid = true;

  const formData = {};
  currentForm.find('input, select, textarea').each(function () {
    const input = $(this);
    const name = input.attr('name');
    if (!name) return;
    formData[name] = input.val();
  });

  const resultadoGestion = specificAction || formData.resultadoGestion;
  const selectedResultOption = opcionesResultadoGestion.find(opt => opt.value === resultadoGestion);
  const action = selectedResultOption ? selectedResultOption.action : "desist";

  currentForm.find('select[name="resultadoGestion"]').removeClass('is-invalid');

  const observacionActualParaGestion =
    formData.observacionesPresentacion ||
    formData.observacionesCotizacion ||
    formData.observacionesNegociacion ||
    formData.observacionesCierre ||
    formData.observacionesPostVenta ||
    formData.observacion ||
    formData.observacionesFinal ||
    formData.observacionesRectificacion ||
    "Sin observaciones específicas";

  let nuevaEtapaFunnelBackend = etapaActualNombre;
  let accionRealizadaParaBackend = resultadoGestion;

  const newHistoryEntry = {
    fecha: fechaHoraActual,
    usuario: usuario,
    accionRealizada: accionRealizadaParaBackend,
    leadEtapaActual: nuevaEtapaFunnelBackend,
    productosGestion: productosAsignados,
    observaciones: observacionActualParaGestion
  };
  gestionesArray.push(newHistoryEntry);
  currentLeadData.historiaGestiones = JSON.stringify(gestionesArray);


  if (action === "desist" || action === "complete_lead") {
    accionRealizadaParaBackend = (action === "desist") ? "DESISTIDO" : "VENTA";
    isValid = true;
  } else {
    currentForm.find('[required]').each(function () {
      const input = $(this);
      if (input.is(':checkbox')) {
        if (!input.is(':checked')) {
          isValid = false;
          input.addClass('is-invalid');
        } else {
          input.removeClass('is-invalid');
        }
      } else if (!input.val()) {
        isValid = false;
        input.addClass('is-invalid');
      } else {
        input.removeClass('is-invalid');
      }
    });

    if (!isValid) {
      showWarningAlertbasic("Por favor, complete todos los campos obligatorios.");
      return;
    }
  }

  const formDataToAssign = { ...formData };
  delete formDataToAssign.observacionesPresentacion;
  delete formDataToAssign.observacionesCotizacion;
  delete formDataToAssign.observacionesNegociacion;
  delete formDataToAssign.observacionesCierre;
  delete formDataToAssign.observacionesPostVenta;
  delete formDataToAssign.observacion;
  delete formDataToAssign.observacionesFinal;
  delete formDataToAssign.observacionesRectificacion;

  if (activeDatosEtapas && activeDatosEtapas[etapaActualNombre]) {
    Object.assign(activeDatosEtapas[etapaActualNombre], formDataToAssign, {
      accion: resultadoGestion,
      usuario: usuario,
    });
  } else {
    activeDatosEtapas[etapaActualNombre] = {
      ...formDataToAssign,
      accion: resultadoGestion,
      usuario: usuario,
    };
  }

  const nuevaGestion = {
    fecha: fechaHoraActual,
    solicitud: solicitud,
    leadEtapaActual: nuevaEtapaFunnelBackend,
    accionRealizada: accionRealizadaParaBackend,
    productosGestion: productosAsignados,
    observacionesGestion:  currentLeadData.historiaGestiones,
    usuario: usuario,
    datosCompletosVida: productosAsignados === "Seguro de Vida" ? JSON.stringify(datosEtapasVida) : null,
    datosCompletosDesempleo: productosAsignados === "Seguro de Desempleo" ? JSON.stringify(datosEtapasDesempleo) : null,
    datosLeadGeneral: currentLeadData
  };

  let newEtapaIndexFrontend = currentEtapaIndex;

  switch (action) {
    case "advance":
      newEtapaIndexFrontend = Math.min(currentEtapaIndex + 1, etapaNombres.length - 1);
      break;
    case "retrocede":
      newEtapaIndexFrontend = Math.max(0, currentEtapaIndex - 1);
      break;
    case "reset_to_initial":
      newEtapaIndexFrontend = 0;
      break;
    case "complete_lead":
      showLoadingSpinner('Felicitaciones ...', 'La información está siendo guardada...');
      google.script.run
        .withSuccessHandler(function (response) {
          $('#modalGestionLead').modal('hide');
          reloadDataTable();
          hideLoadingSpinner();
        })
        .withFailureHandler(function (error) {
          hideLoadingSpinner();
          showWarningAlertbasic("Error al guardar la gestión: " + error.message);
          $('#modalGestionLead').modal('show');
        })
        .saveData(nuevaGestion);
      break;

    case "desist":
      const motivosNoVenta = [
        "No le interesa",
        "No Contesta",
        "No lo ve necesario",
        "No tomo el inmueble",
        "Cliente sin señal",
        "No tiene cuenta de ahorros autorizada",
        "Cuenta con otro seguro",
        "Cliente ocupado",
        "Edad no asegurable",
        "No conoce el inmueble",
        "Canon pago por tercero",
        "Evade ofrecimiento",
        "No quiere débitos automáticos",
        "cuelga y no deja hablar",
        "Tiene suficiente solvencia económica",
        "Declaración",
        "Contesta un tercero",
        "Cambio de inmueble",
        "No autoriza tratamiento de datos",
        "cliente no habla",
        "Evita asumir más gastos",
        "Contesta y Cuelga Inmediatamente",
        "Canon pago en sociedad",
        "Número equivocado",
        "Preguntas Sarlaft cliente sin CC",
        "Ya habia tomado inmueble, no se hace ofrecimiento",
        "No le gustan las pólizas",
        "No tiene tiempo o disponibilidad",
        "Nos llama",
        "No Le Interesa",
        "No",
        "Inmueble No Tiene Cobertura",
        "error formulario, no esta buscando arrendamiento",
        "Canon no asegurable",
        "Tiene otras polizas",
        "Póliza muy costosa",
        "Cliente no responde preguntas Sarlaft",
        "Paga canon por adelantado"
      ];

      const nombreCliente = $("#LeadNombre").text() || "cliente";
      $('#modalGestionLead').modal('hide');

      Swal.fire({
        title: 'Desistimiento de Gestión',
        width: 600,
        html: `
          <div style="text-align: left; margin-bottom: 1rem;">
            <p>Señor(a) <strong>${nombreCliente}</strong>, para finalizar puede continuar con el proceso de arrendamiento del inmueble comunicándose con su inmobiliaria.</p>
            <p>Por favor, seleccione el motivo por el cual se desiste la gestión.</p>
          </div>
          <div style="display: flex; flex-direction: column; align-items: flex-start; width: 100%;">
            <label for="motivo-select" style="font-weight: 600; margin-bottom: 0.5rem;">Motivo de No Venta:</label>
            <select id="motivo-select" class="swal2-select" style="width: 70%;">
              <option value="" disabled selected>Seleccione una razón</option>
              ${motivosNoVenta.map(m => `<option value="${m}">${m}</option>`).join('')}
            </select>
          </div>`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#dc3545',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Sí, desistir',
        cancelButtonText: 'Cancelar',
        preConfirm: () => {
          const motivo = document.getElementById('motivo-select').value;
          if (!motivo) {
            Swal.showValidationMessage('Debe seleccionar un motivo');
          }
          return motivo;
        }
      }).then((result) => {
        if (result.isConfirmed) {
          const motivoSeleccionado = result.value;

          nuevaGestion.accionRealizada = "DESISTIDO";
          nuevaGestion.observacionesGestion = motivoSeleccionado;

          showLoadingSpinner('Registrando Desistimiento');
          google.script.run
            .withSuccessHandler(() => {
              reloadDataTable();
              hideLoadingSpinner();
            })
            .withFailureHandler((error) => {
              hideLoadingSpinner();
              showWarningAlertbasic("Error al guardar la gestión: " + error.message);
              $('#modalGestionLead').modal('show');
            })
            .saveData(nuevaGestion);
        } else {
          $('#modalGestionLead').modal('show');
        }
      });

      break;

    case "stay":
      showLoadingSpinner('Guardando Gestión...', 'La información está siendo guardada...');
      google.script.run
        .withSuccessHandler(function (response) {
          reloadDataTable();
          $('#modalGestionLead').modal('hide');
          hideLoadingSpinner();
        })
        .withFailureHandler(function (error) {
          hideLoadingSpinner();
          showWarningAlertbasic("Error al guardar la gestión: " + error.message);
        })
        .saveData(nuevaGestion);
      break;

    default:
      break;
  }

  // Código que actualiza la interfaz después del switch si no fue desistimiento async
  currentForm[0].reset();
  $("#gestionEtapaBody").html("");
  currentEtapaIndex = newEtapaIndexFrontend;
  leadActualEtapaGuardada = etapaNombres[currentEtapaIndex]; // Actualizar la etapa guardada para el funnel
  renderEtapas(etapaNombres[currentEtapaIndex]);
  cargarHistorial();
}





function navigateToLead(direction, forceNavigation = false) {
  const currentForm = $("#gestionEtapaBody").find("form");
  const etapaActualNombre = etapaNombres[currentEtapaIndex];  // Obtener nombre etapa actual

  if (etapaActualNombre !== "Emisión de Póliza") {

    if (!forceNavigation && hasUnsavedData(currentForm)) {
      showWarningAlert("Hay cambios sin guardar en el formulario de la etapa actual. ¿Desea descartarlos y cargar el siguiente/anterior lead?", function (result) {
        if (result) {
          performActualLeadNavigation(direction);
        }
      });
      return;
    }
  }

  if (!forceNavigation) { // Solo guarda si no estamos forzando la navegación (e.g., después de una venta/desistimiento)
    saveCurrentFormToActiveDatosEtapas();
  }

  performActualLeadNavigation(direction);

  function performActualLeadNavigation(navDirection) {
    const currentFilteredTableData = table.rows({ filter: 'applied' }).data().toArray();
    let currentLeadRowIndexInFiltered = -1;
    if (currentLeadData && currentLeadData.numeroSolicitud) {
      for (let i = 0; i < currentFilteredTableData.length; i++) {
        if (currentFilteredTableData[i].numeroSolicitud === currentLeadData.numeroSolicitud) {
          currentLeadRowIndexInFiltered = i;
          break;
        }
      }
    }

    let nextIndexInFiltered = currentLeadRowIndexInFiltered;
    if (navDirection === 'next') {
      nextIndexInFiltered++;
    } else if (navDirection === 'prev') {
      nextIndexInFiltered--;
    }

    const modalGestionLeadElement = document.getElementById('modalGestionLead');
    const mainModalInstance = bootstrap.Modal.getInstance(modalGestionLeadElement);

    if (nextIndexInFiltered >= currentFilteredTableData.length) {
      if (mainModalInstance) {
        mainModalInstance.hide();
      }
      showWarningAlertbasic("No hay más leads pendientes para gestionar.");
      return;
    }

    if (nextIndexInFiltered < 0) {
      showWarningAlertbasic("Ya estás en el primer lead pendiente.");
      return;
    }

    const nextLeadSolicitudId = currentFilteredTableData[nextIndexInFiltered][2];

    // Ocultar el modal actual antes de intentar cargar el siguiente lead
    if (mainModalInstance) {
      mainModalInstance.hide();
    } else {
      // En caso de que la instancia no se encuentre, usamos jQuery para ocultar
      $('#modalGestionLead').modal('hide');
    }


    $('#modalGestionLead').one('hidden.bs.modal', function () {
      let targetRowNode = null;
      table.rows().every(function () {
        const rowData = this.data();
        if (rowData && rowData[2] === nextLeadSolicitudId) {
          targetRowNode = this.node();
          return false;
        }
      });

      if (targetRowNode) {
        $(targetRowNode).find('#update').click();
      } else {
        showErrorAlert("Error: No se pudo encontrar el siguiente lead en la tabla. Recargando la tabla completa.");
        reloadDataTable();
      }
    });
  }
}





function completeLead(reason) {
  saveCurrentFormToActiveDatosEtapas();
  $("#gestionEtapaBody").find("form").find('select[name="resultadoGestion"]').val(reason);
  const modalesSecundarios = [
    '#initialScriptModal', '#formularioDesempleoModal', '#declaracionAsegurabilidadIndModal',
    '#declaracionAsegurabilidad', '#formularioModal', '#autorizacionInfoGeneralModal',
    '#autorizacionDescuentoModal', '#agregarBeneficiariosModal', '#reiterarCoberturasIndModal',
    '#informacionActivacionPolizaModal', '#finalizarVentaModal', '#ventaExitosaModal'
  ];
  modalesSecundarios.forEach(modalId => {
    if ($(modalId).is(':visible')) {
      $(modalId).modal('hide');
    }
  });

  guardaEtapa();
}




function precargarCotizacion(cotizacion) {
  const formVida = $("#formPresentacionProductoVida");
  const formDesempleo = $("#formPresentacionProductoDesempleo");

  formVida.find('[name="periosidad"]').val("");
  formVida.find('[name="nPagosMensuales"]').val("");
  formVida.find('[name="admin"]').val("");
  formVida.find('[name="observacionesCotizacion"]').val("");

  formDesempleo.find('[name="admin"]').val("");
  formDesempleo.find('[name="observacionesCotizacion"]').val("");

  const cotizacionInterna = activeDatosEtapas ? activeDatosEtapas["Cotización y Pre-Asegurabilidad"] : null;

  if (!cotizacionInterna && !cotizacion) {
    $("#valorAseguradoVida").text("N/A");
    $("#primaVidaITP").text("N/A");
    $("#LeadInfoCanon").text("N/A");
    $("#valorAseguradoProteccionGastos").text("N/A");
    $("#primaProteccionGastosMensual").text("N/A");
    $("#fechaCotizacionVida").text("N/A");
    $("#fechaCotizacionDesempleo").text("N/A");
    return;
  }

  const dataToLoad = cotizacionInterna || cotizacion || {};

  $("#valorAseguradoVida").text(new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(dataToLoad.valorAseguradoVida || 0));
  $("#primaVidaITP").text(new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(dataToLoad.primaVidaITP || 0));
  const valorCanon = Number(currentLeadData.canon) || 0;
  $("#LeadInfoCanon").text(
    new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(Math.round(valorCanon))
  );

  $("#valorAseguradoProteccionGastos").text(new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(dataToLoad.valorAseguradoDesempleo || 0));
  $("#primaProteccionGastosMensual").text(new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(dataToLoad.primaDesempleo || 0));
  $("#fechaCotizacionVida").text(dataToLoad.fechaCotizacionVida || 'N/A');
  $("#fechaCotizacionDesempleo").text(getCurrentDateTimeFormatted().split(' ')[0] || 'N/A');

  if (productosAsignados === "Seguro de Vida") {
    formVida.find('[name="periosidad"]').val(dataToLoad.periosidad || "");
    formVida.find('[name="nPagosMensuales"]').val(dataToLoad.nPagosMensuales || "");
    formVida.find('[name="admin"]').val(dataToLoad.admin || "");
    formVida.find('[name="observacionesCotizacion"]').val(dataToLoad.observacionesCotizacion || "");
  } else if (productosAsignados === "Seguro de Desempleo") {
    formDesempleo.find('[name="admin"]').val(dataToLoad.admin || "");
    formDesempleo.find('[name="observacionesCotizacion"]').val(dataToLoad.observacionesCotizacion || "");
  }
}


function avanzarEtapa() {
  if (currentEtapaIndex < etapaNombres.length - 1) {
    currentEtapaIndex++;
    renderEtapas(etapaNombres[currentEtapaIndex]);
  } else {
    alert("Ya estás en la última etapa.");
  }
}

function retrocederEtapa() {
  if (currentEtapaIndex > 0) {
    currentEtapaIndex--;
    renderEtapas(etapaNombres[currentEtapaIndex]);
  } else {
    alert("Ya estás en la primera etapa.");
  }
}

function reloadDataTable() {
  showLoadingSpinner('cargando la informacion de gestion');
  google.script.run.withSuccessHandler(function(response) {
    hideLoadingSpinner();
    
    if (response.estado === "Autenticado") {
      $("#UserName").text(response.nombreAnalista);
      $("#Total_Solicitudes").text(response.totalSolicitudes);
      $("#Total_Gestionadas").text(response.totalGestionadas);
      $("#Total_Ventas").text(response.totalVentas);
      $("#Tasa_Conversion").text(response.totalConversion);
      $("#Tasa_Contactabilidad").text(response.contactabilidad + "%");
      $("#ProductoAsesor").text(response.expertise);
      
      if ($.fn.DataTable.isDataTable('#dataTable')) {
        table.destroy();
      }
      let dataSet = response.dataFront;
      initializeDataTable(dataSet);
    } else {
      console.error("No autenticado al recargar DataTable.");
      alert("Error: No estás autenticado para recargar datos.");
    }
  }).getDatauserPro();
}

function initializeDataTable(dataSet) {
    table = $("#dataTable").DataTable({
        columns: [
            { data: 'fechaIngreso', title: 'Fecha ingreso', visible: false },
            { data: 'poliza', title: 'Poliza', visible: true },
            { data: 'numeroSolicitud', title: 'Solicitud', visible: true },
            { data: 'nombre', title: 'Nombre', visible: true },
            { data: 'id', title: 'Identificacion', visible: false },
            { data: 'telefono', title: 'Telefono', visible: false },
            { data: 'correo', title: 'Correo', visible: false },
            { data: 'ciudad', title: 'Ciudad', visible: false },
            { data: 'direccion', title: 'Direccion', visible: false },
            { data: 'tipoInmueble', title: 'Inmueble', visible: false },
            { data: 'canon', title: 'Canon', visible: false },
            { data: 'fechaRadicacion', title: 'Fecha Radicacion', visible: false },
            { data: 'fechaAprobacion', title: 'Fecha Aprobacion', visible: true },
            { data: 'estado', title: 'Estado Negociacion', visible: false },
            { data: 'asesorAsignado', title: 'Asesor Asignado', visible: false },
            { data: 'etapaFunel', title: 'Etapa', visible: true },
            { data: 'estadoGestion', title: 'Estado', visible: true },
            {
                data: 'numeroSolicitud', // Usamos el numeroSolicitud para el render de la acción
                title: 'Acción',
                className: "text-center",
                render: function (data, type, row) {
                    return `<button type="button" alt="actualizar" id="update" class="btn btn-gestionar rounded-pill" data-id="${data}"><span class="btn-label"><i class="bi bi-pencil-square"></i></span>Gestionar</button>`;
                }
            }
        ],
        data: dataSet,
        scrollY: '400px',
        scrollCollapse: true,
        paging: true,
        order: [[12, 'desc']],
        language: {
            url: '//cdn.datatables.net/plug-ins/1.13.7/i18n/es-ES.json'
        },
        pageLength: 10
    });
}


function initializeDataTableRenovaciones(dataSet) {
    table = $("#dataTable").DataTable({
        columns: [
            { data: 'fechaIngreso', title: 'Fecha Ingreso', visible: true },
            { data: 'leadData.id', title: 'ID', visible: false },
            { data: 'leadData.mesVencimientoPoliza', title: 'Mes Vence', visible: true },
            { data: 'leadData.poliza', title: 'Póliza', visible: true },
            { data: 'leadData.asegurado', title: 'Asegurado', visible: true },
            { data: 'leadData.tipoDocumento', title: 'Tipo Documento', visible: false },
            { data: 'leadData.documento', title: 'Documento', visible: false },
            { data: 'leadData.vigencia', title: 'Vigencia', visible: false },
            { data: 'leadData.vencimiento', title: 'Vencimiento', visible: true },
            { data: 'leadData.dias', title: 'Días', visible: false },
            { data: 'leadData.meses', title: 'Meses', visible: false },
            { data: 'leadData.tasa', title: 'Tasa', visible: false },
            { data: 'leadData.canon', title: 'Canon', visible: false },
            { data: 'leadData.admon', title: 'Admon', visible: false },
            { data: 'leadData.valorAsegSep', title: 'Valor Aseg SEP', visible: false },
            { data: 'leadData.valorAsegDyf', title: 'Valor Aseg DYF', visible: false },
            { data: 'leadData.direccionRiesgo', title: 'Dirección Riesgo', visible: false },
            { data: 'leadData.solicitud', title: 'Solicitud', visible: false },
            { data: 'leadData.telefono1', title: 'Teléfono 1', visible: false },
            { data: 'leadData.celular', title: 'Celular', visible: false },
            { data: 'leadData.email', title: 'Email', visible: false },
            { data: 'leadData.destinoInmueble', title: 'Destino Inmueble', visible: false },
            { data: 'leadData.msgAvisoRenovacion', title: 'Msg Aviso Renovacion', visible: false },
            { data: 'leadData.msgGestion', title: 'Msg Gestion', visible: false },
            { data: 'leadData.segmento', title: 'Segmento', visible: false },
            { data: 'leadData.conversacionRenovacion', title: 'Conversación Renovación', visible: false },
            { data: 'leadData.ejecutivo', title: 'Ejecutivo', visible: false },
            { data: 'leadData.nombreBroker', title: 'Nombre Broker', visible: false },
            { data: 'leadData.correoBroker', title: 'Correo Broker', visible: false },
            { data: 'leadData.checkCorreoEnviado', title: 'Check Correo Enviado', visible: false },
            { data: 'leadData.nuevoCanon', title: 'Nuevo Canon', visible: false },
            { data: 'leadData.nuevaAdministracion', title: 'Nueva Administración', visible: false },
            { data: 'leadData.contacto', title: 'Contacto', visible: false },
            { data: 'leadData.validacionContacto', title: 'Validación Contacto', visible: false },
            { data: 'leadData.estadoCliente', title: 'Estado Cliente', visible: true },
            { data: 'leadData.motivoNoRenovacion', title: 'Motivo No Renovación', visible: false },
            { data: 'leadData.validacionRenovacion', title: 'Validación Renovación', visible: false },
            { data: 'leadData.validacionMotivosNoRenovacion', title: 'Validación Motivos No Renovación', visible: false },
            { data: 'leadData.sarlaft', title: 'SARLAFT', visible: false },
            { data: 'leadData.fechaUltimoSarlaft', title: 'Fecha Último Sarlaft', visible: false },
            { data: 'leadData.renovarSarlaft', title: 'Renovar Sarlaft', visible: false },
            {
                data: 'leadData.solicitud',
                title: 'Acción',
                className: "text-center",
                render: function (data, type, row) {
                    return `<button type="button" alt="actualizar" id="renovar" class="btn btn-gestionar rounded-pill" data-id="${data}"><span class="btn-label"><i class="bi bi-pencil-square"></i></span>Renovar</button>`;
                }
            }
        ],
        data: dataSet,
        scrollY: '400px',
        scrollCollapse: true,
        paging: true,
        order: [[8, 'desc']], // Ordenar por la columna de Vencimiento
        pageLength: 10
    });
}

function calcularEdad(fechaNacimiento) {
  const hoy = new Date();
  const nacimiento = new Date(fechaNacimiento);
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const mes = hoy.getMonth() - nacimiento.getMonth();
  const dia = hoy.getDate() - nacimiento.getDate();

  if (isNaN(nacimiento.getTime())) {
    return 'N/A';
  }

  if (mes < 0 || (mes === 0 && dia < 0)) {
    edad--;
  }

  if (edad < 18) {
    return 'Menor de Edad';
  } else if (edad > 79) {
    showWarningAlert("Atención: El cliente es mayor de 79 años. La gestión será desistida.", function (confirmed) {
      if (confirmed) {

        guardaEtapa(false, "desist");
      }
      $('#fechaNacimiento').val("0")
      $('#edad').text('N/A')
    });

    return edad;
  }
  else if (edad > 60 && productosAsignados === "Seguro de Vida") {
    showWarningAlertbasic("Atención: El cliente no es asegurable porque es mayor de 60 años. Ofrece el seguro de desempleo")
    $('#fechaNacimiento').val("0")
    $('#edad').text('N/A')


    // const productoOriginalDelLead = productosAsignados; // Esto es "Seguro de Vida"
    // showWarningAlert(`Atención: El cliente es mayor de 60 años. El producto asignado se cambiará de ${productoOriginalDelLead} a Seguro de Desempleo.`, function(confirmed) {
    //     if (confirmed) {
    //         const leadSolicitud = $("#LeadInfoSolicitud").text(); 
    //         currentLeadData[17] = "Seguro de Desempleo"; 
    //         productosAsignados = "Seguro de Desempleo"; 
    //         const modalGestionLeadElement = document.getElementById('modalGestionLead');
    //         const mainModalInstance = bootstrap.Modal.getInstance(modalGestionLeadElement);

    //         if (mainModalInstance) {
    //             mainModalInstance.hide();  
    //             $(modalGestionLeadElement).one('hidden.bs.modal', function () {
    //                 $(this).off('hidden.bs.modal');  
    //                 reloadDataTable(); 
    //                 table.rows().every(function() {
    //                     if (this.data()[2] === leadSolicitud) {
    //                         $(this.node()).find('.btn-actulizar').click(); 
    //                         return false; 
    //                     }
    //                 });
    //             });
    //         } else {
    //             reloadDataTable(); 
    //             table.rows().every(function() {
    //                 if (this.data()[2] === leadSolicitud) {
    //                     $(this.node()).find('.btn-actulizar').click();
    //                     return false; 
    //                 }
    //             });
    //         }
    //     }
    // });
  }
  return edad;
}

function validateAccountNumber() {
  const canalDescuento = $('#canalDescuento').val();
  const entidadBancaria = $('#entidadBancariaCuenta').val();
  const franquiciaDescuento = $('#franquiciaDescuento').val();

  const numeroCuenta = $('#numeroCuenta').val().replace(/[\s-]/g, '');
  const numeroCuentaLength = numeroCuenta.length;

  const $numeroCuentaInput = $('#numeroCuenta');
  const $numeroCuentaFeedback = $('#numeroCuentaFeedback');
  const $cuentaDigitosElement = $('#cuentaDigitos');


  let expectedLengths = [];
  let feedbackMessage = "";
  let isValid = true;
  let validationKey = "";

  $numeroCuentaInput.removeClass('is-invalid is-valid');
  $numeroCuentaFeedback.text('').removeClass('text-danger text-success text-muted');

  if (canalDescuento === "Tarjeta Credito") {
    if (entidadBancaria && accountLengthConfig[entidadBancaria] && accountLengthConfig[entidadBancaria]["TARJETA DE CREDITO"]) {
      expectedLengths = accountLengthConfig[entidadBancaria]["TARJETA DE CREDITO"];
      validationKey = `${entidadBancaria}-TARJETA DE CREDITO`;
    } else if (franquiciaDescuento && accountLengthConfig[franquiciaDescuento] && accountLengthConfig[franquiciaDescuento]["Tarjeta Credito"]) {
      expectedLengths = accountLengthConfig[franquiciaDescuento]["Tarjeta Credito"];
      validationKey = `${franquiciaDescuento}-Tarjeta Credito`;
    } else {
      expectedLengths = [16];
      validationKey = "Tarjeta Credito - Default (16)";
      if (!franquiciaDescuento) {
        isValid = false;
        feedbackMessage = "Por favor, seleccione la Franquicia de la tarjeta.";
      }
    }
  } else if (canalDescuento === "Cuenta Ahorros" || canalDescuento === "Cuenta Corriente") {
    if (entidadBancaria && accountLengthConfig[entidadBancaria] && accountLengthConfig[entidadBancaria][canalDescuento]) {
      expectedLengths = accountLengthConfig[entidadBancaria][canalDescuento];
      validationKey = `${entidadBancaria}-${canalDescuento}`;
    } else {
      isValid = false;
      feedbackMessage = "Seleccione la entidad bancaria y el tipo de cuenta.";
    }
  } else {
    isValid = false;
    feedbackMessage = "Seleccione el Canal de Descuento.";
  }

  if (isValid && expectedLengths.length > 0) {
    if (!expectedLengths.includes(numeroCuentaLength)) {
      isValid = false;
      if (expectedLengths.length === 1) {
        feedbackMessage = `Debe tener ${expectedLengths[0]} dígitos.`;
      } else {
        feedbackMessage = `Debe tener ${expectedLengths.join(' o ')} dígitos.`;
      }
    } else {
      feedbackMessage = "Número de dígitos correcto.";
    }
  } else if (isValid && expectedLengths.length === 0 && canalDescuento) {
    isValid = true;
    feedbackMessage = "No hay regla de longitud específica. Verifique manualmente.";
  }


  if (feedbackMessage) {
    if (isValid) {
      $numeroCuentaInput.addClass('is-valid');
      $cuentaDigitosElement.addClass('text-success').text(`${feedbackMessage} (Dígitos: ${numeroCuentaLength})`);
    } else {
      $numeroCuentaInput.addClass('is-invalid');
      $cuentaDigitosElement.addClass('text-danger').text(`${feedbackMessage} (Dígitos: ${numeroCuentaLength})`);
    }
  } else {

    if (numeroCuentaLength > 0) {
      $cuentaDigitosElement.text(`Dígitos: ${numeroCuentaLength}`);
      $cuentaDigitosElement.addClass('text-muted');
    } else {
      $cuentaDigitosElement.text('');
    }
  }

  return isValid;
}

function calcularIMCAsegurabilidad() {
  let peso = parseFloat($('#peso').val());
  let estatura = parseFloat($('#estatura').val());
  let imc;
  let asegurableStatus = "";
  if (!isNaN(peso) && !isNaN(estatura) && estatura > 0) {
    estatura = estatura / 100;
    imc = peso / (estatura * estatura);
    $('#imcCalculado').val(imc.toFixed(2));
    if (imc > 15 && imc < 30) {
      asegurableStatus = "ASEGURABLE";

    } else if (imc > 30 && imc < 31.00) {
      asegurableStatus = "ASEGURABLE CON CONSULTA MEDICA";
    } else {
      asegurableStatus = "NO ASEGURABLE";
    }
  } else {
    $('#imcCalculado').val("ingresa peso y estatura");
    asegurableStatus = "";
  }
  $('#asegurable').val(asegurableStatus);
}

$(document).on('input', '#peso, #estatura', calcularIMCAsegurabilidad);


function setupOtroFieldToggle(radioGroupName, textboxContainerId, textboxInputId) {
  const radioButtons = $(`input[name="${radioGroupName}"]`);
  const otroContainer = $(`#${textboxContainerId}`);
  const otroInput = $(`#${textboxInputId}`);

  function updateVisibility() {
    if ($(`input[name="${radioGroupName}"][value="otro"]`).is(':checked')) {
      otroContainer.show();
      otroInput.prop('required', true);
    } else {
      otroContainer.hide();
      otroInput.prop('required', false);
      otroInput.val('');
    }
  }

  radioButtons.on('change', updateVisibility);

  updateVisibility();
}



$(document).ready(function () {

  setFechaVigenciaLimits();
  calcularIMCAsegurabilidad();




  $('#otroSecuelas, #otroDiagnosticoEnfermedad').off('input').on('input', function () {
    const secuelasOtroMarcado = $('input[name="preguntaSecuelas"][value="otro"]').is(':checked');
    const diagnosticoOtroMarcado = $('input[name="preguntaDiagnosticoEnfermedad"][value="otro"]').is(':checked');

    if ((secuelasOtroMarcado && $('#otroSecuelas').val().trim() !== '') || (diagnosticoOtroMarcado && $('#otroDiagnosticoEnfermedad').val().trim() !== '')) {
      $('#programaCita').text('SÍ');
    } else {
      $('#programaCita').text('NO');
    }
  });

  $('input[name="preguntaSecuelas"], input[name="preguntaDiagnosticoEnfermedad"]').off('change').on('change', function () {
    const secuelasOtroMarcado = $('input[name="preguntaSecuelas"][value="otro"]').is(':checked');
    const diagnosticoOtroMarcado = $('input[name="preguntaDiagnosticoEnfermedad"][value="otro"]').is(':checked');

    if (secuelasOtroMarcado || diagnosticoOtroMarcado) {
      $('#programaCita').text('SÍ');
    } else {
      const secuelasNoOtro = $('input[name="preguntaSecuelas"][value="no"]').is(':checked') || $('input[name="preguntaSecuelas"][value="si"]').is(':checked');
      const diagnosticoNoOtro = $('input[name="preguntaDiagnosticoEnfermedad"][value="no"]').is(':checked') || $('input[name="preguntaDiagnosticoEnfermedad"][value="si"]').is(':checked');

      if (secuelasNoOtro && diagnosticoNoOtro) {
        $('#programaCita').text('NO');
      }
    }
  });


  $('#autorizacionInfoGeneralModal input[name="autorizaInfoGeneral"]').on('change', function () {
    if ($(this).val() === 'no' && $(this).is(':checked')) {
      showWarningAlert("Sr, para finalizar puede continuar con el proceso de arrendamiento del inmueble comunicándose con su inmobiliaria. ¿Desea desistir la gestión?", function (confirmed) {
        if (confirmed) {
          guardaEtapa(false, "No Asegurable");

        }
      });
    }
  });
  $('#reiterarCoberturasIndModal select[name="continuarInd"]').on('change', function () {
    if ($(this).val() === 'No') {
      const confirmClose = confirm("¿Está seguro de que desea desistir la gestión para este lead?");
      if (confirmClose) {

        $('#reiterarCoberturasIndModal').modal('hide');
        $('#modalGestionLead').modal('hide');
      }
    }
  });
  $('#frecuenciaDeporte').on('change', function () {
    const selectedValue = $(this).val();
    if (selectedValue === '6') {
      alert("Importante: La práctica frecuente de deportes extremos puede afectar la asegurabilidad. La solicitud podría requerir evaluación adicional.");
    }
  });
  $('#frecuenciaDeporte').on('change', function () {
    const selectedValue = $(this).val();
    if (selectedValue === '6') {
      const confirmAlerta = confirm("Ha indicado que practica deportes de alto riesgo más de 5 veces al año. ¿Desea continuar?");
      if (!confirmAlerta) {
        $(this).val('');
      }
    }
  });
  $('.wrapper').addClass('sidebar_minimize');
  let toggleButton = $('.toggle-sidebar');
  toggleButton.addClass('toggled');
  toggleButton.html('<i class="gg-more-vertical-alt"></i>');
  $('.sidebar').mouseenter(function () {
    if ($('.wrapper').hasClass('sidebar_minimize')) {
      $('.wrapper').addClass('sidebar_minimize_hover');
    }
  }).mouseleave(function () {
    $('.wrapper').removeClass('sidebar_minimize_hover');
  });
  toggleButton.on('click', function () {
    $('.wrapper').toggleClass('sidebar_minimize');
    $(this).toggleClass('toggled');
    if ($(this).hasClass('toggled')) {
      $(this).html('<i class="gg-more-vertical-alt"></i>');
    } else {
      $(this).html('<i class="gg-menu-right"></i>');
    }
  });
  $("#interfazGeneral").show();

  simulateProgress(5000, "#progressBar")
 
  google.script.run.withSuccessHandler(function(response){
    completeLoading()
    if (response.estado === "Autenticado"){
      if (response.expertise === "Seguro de Vida" || response.expertise === "Seguro de Desempleo") {
        

         $("#userStatusBadge").text(response.estado ? "Inactivo" : "Activo");
      $("#userStatusBadge").css("background-color", response.estado ? "#6b7280" : "#22c55e");
      $("#UserName").text(response.nombreAnalista);
      $("#Total_Solicitudes").text(response.totalSolicitudes);
      $("#Total_Gestionadas").text(response.totalGestionadas);
      $("#Total_Ventas").text(response.totalGestionadas);
      $("#Tasa_Conversion").text(response.totalConversion);
      $("#Tasa_Contactabilidad").text(response.contactabilidad + "%");
      $("#ProductoAsesor").text(response.expertise);

 
      let totalPositiveContacts = 0;
      let totalNegativeContacts = 0;

      let dataSetGestion = response.dataFront || [];

      // dataSetGestion.forEach(leadRow => {


      //   const gestionesHistoryString = leadRow.historiaGestiones;
      //   if (gestionesHistoryString && (gestionesHistoryString.trim().startsWith('[') || gestionesHistoryString.trim().startsWith('{'))) {
      //     let jsonString = gestionesHistoryString.trim();
      //     if (jsonString.startsWith(")]}',")) {
      //       jsonString = jsonString.substring(5);
      //     }
      //     try {
      //       const gestiones = JSON.parse(jsonString);
      //       gestiones.forEach(gestion => {
      //         let gestionStatus = gestion.accionRealizada;
      //         if (!gestionStatus && gestion['Contacto Inicial y Datos'] && gestion['Contacto Inicial y Datos'].resultadoGestion) {
      //           gestionStatus = gestion['Contacto Inicial y Datos'].resultadoGestion;
      //         }
      //         if (gestionStatus) {
      //           if (positiveActions.includes(gestionStatus)) {
      //             totalPositiveContacts++;
      //           } else if (negativeActions.includes(gestionStatus)) {
      //             totalNegativeContacts++;
      //           }
      //         }
      //       });
      //     } catch (e) {
      //     }
      //   } else {
      //   }
      // });
        if ($.fn.DataTable.isDataTable('#dataTable')) {
            table.destroy();
        }
        initializeDataTable(response.dataFront);

      }else if(response.expertise === "Renovations"){

      $("#userStatusBadge").text(response.estado ? "Inactivo" : "Activo");
      $("#userStatusBadge").css("background-color", response.estado ? "#6b7280" : "#22c55e");
      $("#UserName").text(response.nombreAnalista);
      $("#Total_Solicitudes").text(response.totalSolicitudes);
      $("#Total_Gestionadas").text(response.totalGestionadas);
      $("#Total_Ventas").text(response.totalGestionadas);
      $("#Tasa_Conversion").text(response.totalConversion);
      $("#Tasa_Contactabilidad").text(response.contactabilidad + "%");
      $("#ProductoAsesor").text(response.expertise);
      let totalPositiveContacts = 0;
      let totalNegativeContacts = 0;

      let dataSetGestion = response.dataFront || [];

           if ($.fn.DataTable.isDataTable('#dataTable')) {
            table.destroy();
        }

      initializeDataTableRenovaciones(response.dataFront);


      }

    }else{
      $("#page_not_found").show();

    }
  }).getDatauserPro()

  $(document).on("click", "#update", function () {
    let tableData = $(this).closest("tr");
    let rowData = table.row(tableData).data();
    currentLeadData = rowData;

    const rawDatosVida = currentLeadData.datosVida || "{}";
    const rawDatosDesempleo = currentLeadData.datosDesempleo || "{}";

    datosEtapasVida = {
        "Contacto Inicial y Datos": { nomAgt: '', emailCte: '', autorizaDatosPersonales: false, fechaNacimiento: '', tipoDocumento: '', observacionesPresentacion: '', genero: '' },
        "Cotización y Pre-Asegurabilidad": { periosidad: '', nPagosMensuales: '', admin: '', observacionesCotizacion: '', valorAseguradoVida: 0, primaVidaITP: 0, fechaCotizacionVida: '' },
        "Declaración de Asegurabilidad": { actividadesLicita: false, procesoPenal: false, frecuenciaDeportesAltoRiesgo: '', peso: '', estatura: '', imcCalculado: '', observacionImc: '', estadoAsegurabilidad: '', hipertensionArterial: false, colesterolTrigliceridosElevados: false, diabetes: false, enfermedadCoronariaInfarto: false, insuficienciaRenal: false, cancerTumores: false, derrameTrombosisCerebral: false, enfermedadesPsicologicasPsiquiatricas: false, sidaVih: false, pruebaVihPositiva: false, secuelasEnfermedadAccidente: '', diagnosticoEnfermedadFracturas: '', tratamientoAlcoholAlucinogenos: false, cirugiaProgramada: false, autorizacionInformacionMedica: false, fechaAsegurabilidad: '' },
        "Autorización de Descuento Débito": { canalDescuento: '', tipoDeCuenta: '', entidadBancaria: '', numeroCuentaDebito: '', fechaVencimientoTC: '', numeroCuotasTC: '', autorizaDescuentoAutomatico: false, entiendeMoraPrima: false, valorPrima: 0, fechaAutorizacionDebito: '', observacionesCierre: '' },
        "Beneficiarios y Autorizaciones": { nombreBeneficiario1: '', apellidoBeneficiario1: '', parentescoBeneficiario1: '', designacionBeneficiario1: 0, nombreBeneficiario2: '', apellidoBeneficiario2: '', parentescoBeneficiario2: '', designacionBeneficiario2: 0, nombreBeneficiario3: '', apellidoBeneficiario3: '', parentescoBeneficiario3: '', designacionBeneficiario3: 0, beneficiariosRegistrados: false, fechaRegistroBeneficiarios: '' },
        "Emisión de Póliza": { numeroCertificadoFinal: '', resultadoEmision: '', fechaVigenciaPoliza: '', polizaPrincipal: '', periodicidadPagoPoliza: 'MENSUAL', confirmacionVentaSegurosBolivar: false, liderClavo: '', certificado: '75272', observacionesEmision: '', fechaEmisionPoliza: '', estadoPoliza: '', numeroContrato: '' }
    };
    datosEtapasDesempleo = {
        "Contacto Inicial y Datos": { nomAgt: '', emailCte: '', autorizaDatosPersonales: false, tipoVinculacion: '', nombreEmpleador: '', confirmaCanon: '', canonArrendamiento: 0, costoProteccionMensual: 0, medioDebito: '', continuarVentaIndependiente: '', observacionesContacto: '' },
        "Cotización y Pre-Asegurabilidad": { valorAseguradoDesempleo: 0, primaDesempleo: 0, fechaCotizacionDesempleo: '', autorizaDatosInd: false, ocupacionLicitaInd: false, procesadoPenalInd: false, otraOcupacionInd: '', otraOcupacionIndText: '', observacionesCotizacion: '' },
        "Declaración de Asegurabilidad": { autorizaInfoGeneral: false, observacionesNegociacion: '' },
        "Autorización de Descuento Débito": { canalDescuento: '', tipoDeCuenta: '', entidadBancaria: '', numeroCuentaDebito: '', fechaVencimientoTC: '', numeroCuotasTC: '', valorPrima: 0, autorizaDescuentoAutomatico: false, entiendeMoraPrima: false, fechaAutorizacionDebito: '', observacionesCierre: '' },
        "Beneficiarios y Autorizaciones": { continuarReiteracionInd: '', observacionesRectificacion: '', fechaRectificacion: '' },
        "Emisión de Póliza": { confirmacionVentaActivacion: '', fechaActivacionPoliza: '', seccion: '', producto: '', polizaPrincipal: '', tomador: '', nitLibertador: '', tipoEnvio: '', periodicidadPagoPoliza: 'MENSUAL', formaCobroPoliza: 'AUTOMÁTICO', fechaInicioVigencia: '', fechaFinVigencia: '', agente: '', moneda: '', polizaRenovable: '', periodoFacturacion: '', numeroSolicitud: '', fechaIngresoContrato: '', duracionContratoMeses: '', codigoPromotor: '', subproducto: '', localidadRiesgo: '', actividadLaboral: '', codigoOcupacion: '', opcion: '', alternativa: '', beneficiariosInfo: '', tipoDocumentoCliente: '', numeroDocumentoCliente: '', primerNombreCliente: '', segundoNombreCliente: '', primerApellidoCliente: '', segundoApellidoCliente: '', sexoCliente: '', fechaNacimientoCliente: '', direccionCliente: '', ciudadCorrespondenciaCliente: '', telefonoCliente: '', celularCliente: '', ciudadResidenciaCliente: '', departamentoCliente: '', tipoContratoLaboral: '', reiterarCoberturas: '', numeroPoliza: '', observacionesFinal: '', certificado: '75272' }
    };


    productosAsignados = currentLeadData.productoAsignado;

    try {
        if (productosAsignados === "Seguro de Vida") {
            Object.assign(datosEtapasVida, currentLeadData.datosVida);
            activeDatosEtapas = datosEtapasVida;
            alert("vida")
        } else if (productosAsignados === "Seguro de Desempleo") {
            Object.assign(datosEtapasDesempleo, currentLeadData.datosDesempleo);
            activeDatosEtapas = datosEtapasDesempleo;
            alert("desempleo")
        } else if (currentLeadData.expertise === "Renovations"){
          alert("renovaciones")
        }else{
            console.warn("Especialidad activa del asesor no reconocida:", productosAsignados, "Inicializando datosEtapasVida por defecto.");
            activeDatosEtapas = datosEtapasVida;
        }
    } catch (e) {
        console.error("Error al asignar datos de etapas para el lead:", e);
        activeDatosEtapas = (productosAsignados === "Seguro de Vida") ? datosEtapasVida : datosEtapasDesempleo;
    }

    currentLeadIndexInTable = table.row(tableData).index();
    $("#LeadInfoDireccion").text(currentLeadData.direccion || 'N/A');
    $("#LeadInfoCiudad").text(currentLeadData.ciudad || 'N/A');
    $("#LeadInfoCorreo").text(currentLeadData.correo || 'N/A');
    $("#LeadInfoTelefono").text(currentLeadData.telefono || 'N/A');
    $("#LeadInfoIdentificacion").text((currentLeadData.tipoDocumento || '') + ' ' + (currentLeadData.id || 'N/A'));
    $("#cuota").text(currentLeadData.cuota || '0');
    $("#Inmobiliaria").text(currentLeadData.nombreInmobiliaria || 'No disponible');
    $("#LeadInfoNombre").text(currentLeadData.nombre || 'N/A');
    $("#LeadNombre").text(currentLeadData.nombre || 'N/A');
    $("#DLeadNombre").text(currentLeadData.nombre || 'N/A');
    $("#LeadInfoFechaAprobacion").text(currentLeadData.fechaAprobacion || 'N/A');
    $("#LeadInfoFechaRadicacion").text(currentLeadData.fechaRadicacion || 'N/A');

    const valorCanon = Number(currentLeadData.canon) || 0;
    $("#LeadInfoCanon").text(
        new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(Math.round(valorCanon))
    );

    $("#LeadInfoTipoInmueble").text(currentLeadData.tipoInmueble || 'N/A');
    $("#LeadInfoSolicitud").text(currentLeadData.numeroSolicitud || 'N/A');
    $("#LeadInfoPoliza").text(currentLeadData.poliza || 'N/A');

    leadActualEtapaGuardada = currentLeadData.etapaFunel || "Contacto Inicial y Datos";
    currentEtapaIndex = etapaNombres.indexOf(leadActualEtapaGuardada);
    if (currentEtapaIndex === -1) {
        currentEtapaIndex = 0;
        leadActualEtapaGuardada = etapaNombres[0];
    }

    renderEtapas(etapaNombres[currentEtapaIndex]);
    cargarHistorial();
    $("#modalGestionLead").modal("show");
});


$(document).on("click", "#renovar", function () {
    let tableData = $(this).closest("tr");
    let rowData = table.row(tableData).data();
    currentLeadData = rowData;

    // A diferencia de los otros leads, el lead de renovaciones tiene sus datos de cliente
    // anidados bajo la propiedad 'leadData'.
    const leadData = currentLeadData.leadData;

    // Asignar el tipo de producto
    productosAsignados = "Renovaciones";

    // Asignar los datos del lead a la primera etapa de forma predeterminada
    // Se ha limpiado el objeto de datos de etapa para renovaciones antes de la asignación
    datosEtapasRenovaciones = {
        "Contacto Inicial y Datos": { id: '', poliza: '', solicitud: '', asegurado: '', tipoDocumento: '', documento: '', vigencia: '', vencimiento: '', dias: '', meses: '', tasa: '', canon: '', admon: '', valorAsegSep: '', valorAsegDyf: '', direccionRiesgo: '', telefono1: '', celular: '', email: '', destinoInmueble: '', segmento: '', ejecutivo: '', nombreBroker: '', correoBroker: '', msgAvisoRenovacion: '', msgGestion: '', conversacionRenovacion: '', esArrendatarioFallecido: false, datosContactoActualizados: false, resultadoGestion: '', observaciones: '' },
        "Validaciones y Sarlaft": { mantieneMismoCanon: false, nuevoCanon: '', nuevaAdministracion: '', sarlaft: '', fechaUltimoSarlaft: '', renovarSarlaft: '', checkCorreoEnviado: '', linkSarlaftEnviado: false, contacto: '', validacionContacto: '', estadoCliente: '', motivoNoRenovacion: '', validacionRenovacion: '', validacionMotivosNoRenovacion: '', observacionesSarlaft: '' },
        "Envio a Emision": { confirmacionCliente: false, nuevaPolizaEmitida: false, fechaEmision: '', correoEmisionEnviado: false, estadoGestion: '', observacionesEmision: '' }
    };
    Object.assign(datosEtapasRenovaciones["Contacto Inicial y Datos"], leadData);
    activeDatosEtapas = datosEtapasRenovaciones;

    // Definir las etapas específicas para renovaciones
    const etapaNombresActual = ["Contacto Inicial y Datos", "Validaciones y Sarlaft", "Envio a Emision"];

    currentLeadIndexInTable = table.row(tableData).index();
    
    // Poblar la información del modal con los datos del lead de renovación
    $("#modalGestionRenovaciones #LeadNombreRenovaciones").text(leadData.asegurado || 'N/A');
    $("#modalGestionRenovaciones #LeadInfoNombreRenovaciones").text(leadData.asegurado || 'N/A');
    $("#modalGestionRenovaciones #LeadInfoIdentificacionRenovaciones").text((leadData.tipoDocumento || '') + ' ' + (leadData.documento || 'N/A'));
    $("#modalGestionRenovaciones #LeadInfoCorreoRenovaciones").text(leadData.email || 'N/A');
    $("#modalGestionRenovaciones #LeadInfoTelefonoRenovaciones").text(leadData.celular || 'N/A');
    $("#modalGestionRenovaciones #LeadInfoCelularRenovaciones").text(leadData.celular || 'N/A');
    $("#modalGestionRenovaciones #LeadInfoEjecutivoRenovaciones").text(leadData.ejecutivo || 'N/A');
    $("#modalGestionRenovaciones #LeadInfoPolizaRenovaciones").text(leadData.poliza || 'N/A');
    $("#modalGestionRenovaciones #LeadInfoSolicitudRenovaciones").text(leadData.solicitud || 'N/A');
    $("#modalGestionRenovaciones #LeadInfoVigenciaRenovaciones").text(leadData.vigencia || 'N/A');
    $("#modalGestionRenovaciones #LeadInfoVencimientoRenovaciones").text(leadData.vencimiento || 'N/A');
    $("#modalGestionRenovaciones #LeadInfoDiasRenovaciones").text(leadData.dias || 'N/A');
    $("#modalGestionRenovaciones #LeadInfoMesesRenovaciones").text(leadData.meses || 'N/A');
    $("#modalGestionRenovaciones #LeadInfoTasaRenovaciones").text(leadData.tasa || 'N/A');
    
    const valorCanon = typeof leadData.canon === 'string' ? Number(leadData.canon.replace(/[^0-9.-]+/g,"")) : Number(leadData.canon) || 0;
    $("#modalGestionRenovaciones #LeadInfoCanonRenovaciones").text(
        new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(Math.round(valorCanon))
    );

    // Lógica de etapas y visualización
    const leadEtapa = leadData.etapaFunel || etapaNombresActual[0];
    currentEtapaIndex = etapaNombresActual.indexOf(leadEtapa);
    if (currentEtapaIndex === -1) currentEtapaIndex = 0;

    renderEtapas(etapaNombresActual[currentEtapaIndex], '#modalGestionRenovaciones', etapaNombresActual);
    cargarHistorial();
    $("#modalGestionRenovaciones").modal("show");
});


  $('#btnAñadirLead').off('click').on('click', function () {
    const form = $('#formAñadirLead');
    if (form[0].checkValidity()) {
      const newLeadData = {
        NumPoliza: $('#NumPoliza').val(),
        NumSolicitud: $('#NumSolicitud').val(),
        NombreInquilino: $('#NombreInquilino').val(),
        TipoDocumentoInquilino: $('#TipoDocumentoInquilino').val(),
        NumInquilino: $('#NumInquilino').val(),
        CelularInquilino: $('#CelularInquilino').val(),
        CorreoInquilino: $('#CorreoInquilino').val(),
        CiudadInquilino: $('#CiudadInquilino').val(),
        DireccionInquilino: $('#DireccionInquilino').val(),
        TipoInmueble: $('#TipoInmueble').val(),
        Canon: $('#Canon').val(),
        Observaciones: $('#Observaciones').val()
      };
      google.script.run
        .withSuccessHandler(function (response) {
          alert('Lead añadido con éxito: ' + response);
          $('#modalAñadirLead').modal('hide');
          form[0].reset();
          reloadDataTable();
        })
        .withFailureHandler(function (error) {
          alert('Error al añadir lead: ' + error.message);
        })
        .addNewLead(newLeadData);
    } else {
      form[0].reportValidity();
    }
  });
});
function renderProductosAsignados(productos) {
  const contenedor = $("#productosPresentadosCards");
  contenedor.empty();
  const iconos = {
    "Seguro de Vida": { icon: "fa-heartbeat", color: "text-danger" },
    "Seguro de Desempleo": { icon: "fa-briefcase", color: "text-warning" },
  };

  const prod = productos
  const { icon, color } = iconos[prod] || { icon: "fa-question-circle", color: "text-muted" };
  let card = `
      <div class="col-12 mb-2">
      <div class="card p-3 shadow-sm border-start border-4 border-primary">
        <div class="d-flex flex-column align-items-center justify-content-center text-center">
          <i class="fas ${icon} fa-lg mb-2 ${color}"></i>
          <span class="fw-semibold text-primary" style="font-size: 1.25rem;">${prod}</span>
        </div>
      </div>
    </div>
      `
    ;
  contenedor.append(card);

}
let currentLoadingInterval = null;
function initAnimations() {
}

function completeLoading() {
  $("#loadingStatus").text("¡Listo para usar!");
  $("#progressBar").css("width", "100%");
  $("#progressText").text("100%");

  gsap.to("#loading-screen", {
    duration: 1.2,
    opacity: 0,
    scale: 0.95,
    ease: "power2.inOut",
    delay: 0.5,
    onComplete: () => {
      $("#loading-screen").hide();
      $('body').removeClass('loading');
      initAnimations();
    }
  });
}

function simulateProgress(time, progressBarElement) {
  let progress = 0;
  const totalDuration = Math.max(time, 100);
  const updatesToReach90 = 9;
  const intervalTime = totalDuration / updatesToReach90;

  const $progressBar = $(progressBarElement);

  if (!$progressBar || $progressBar.length === 0) {
    return null;
  }

  const intervalId = setInterval(() => {
    const swalPopup = Swal.getPopup();
    if (!swalPopup || !document.body.contains($progressBar[0]) || !swalPopup.contains($progressBar[0])) {
      clearInterval(intervalId);
      if (currentLoadingInterval === intervalId) {
        currentLoadingInterval = null;
      }
      return;
    }

    progress += 10;
    $progressBar.css('width', `${progress}%`).attr('aria-valuenow', progress);

    if (progress >= 90) {
      clearInterval(intervalId);
    }
  }, intervalTime);

  return intervalId;
} 

</script>