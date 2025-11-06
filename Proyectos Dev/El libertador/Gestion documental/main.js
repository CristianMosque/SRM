

// ========================================
// CONFIRMAR RENOVACIÓN
// ========================================
$("#btnConfirmarRenovacion").click(function() {
  // Validar campos requeridos
  if (!$("#nuevoCanon").val() || !$("#nuevaAdmon").val() || !$("#nuevosServicios").val() || 
      !$("#mesesVigencia").val() || !$("#fechaInicioVigencia").val() || !$("#pazSalvoModal").val()) {
    Swal.fire({
      title: 'Campos Incompletos',
      text: 'Por favor complete todos los campos obligatorios (*)',
      icon: 'warning',
      confirmButtonText: 'Entendido',
      customClass: {
        confirmButton: 'Style_Button_Swal_Green2'
      }
    });
    return;
  }
  
  // Validar documentos
  if (!$("#documentosRenovacion")[0].files.length) {
    Swal.fire({
      title: 'Documentos Requeridos',
      text: 'Debe cargar al menos un documento de identidad',
      icon: 'warning',
      confirmButtonText: 'Entendido',
      customClass: {
        confirmButton: 'Style_Button_Swal_Green2'
      }
    });
    return;
  }
  
  Swal.fire({
    title: '¿Confirmar Renovación?',
    html: `
      <p>Está a punto de confirmar la renovación de la póliza <strong>${polizaSeleccionada.poliza}</strong></p>
      <p class="mb-0"><strong>Valor estimado:</strong> ${$("#cotizacionTotalFinal").text()}</p>
    `,
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Sí, Renovar',
    cancelButtonText: 'Cancelar',
    customClass: {
      confirmButton: 'Style_Button_Swal_Green2',
      cancelButton: 'Style_Button_Swal_Red',
    },
    reverseButtons: true
  }).then((result) => {
    if (result.isConfirmed) {
      procesarRenovacion();
    }
  });
});

// ========================================
// PROCESAR RENOVACIÓN
// ========================================
function procesarRenovacion() {
  $("#overlay").show();
  
  // Recopilar datos
  const datosRenovacion = {
    polizaAnterior: polizaSeleccionada.poliza,
    asegurado: polizaSeleccionada.asegurado,
    documento: polizaSeleccionada.documento,
    tipoDocumento: polizaSeleccionada.tipoDocumento,
    direccion: polizaSeleccionada.direccionRiesgo,
    destino: polizaSeleccionada.destinoInmueble,
    nuevoCanon: parsearMoneda($("#nuevoCanon").val()),
    nuevaAdmon: parsearMoneda($("#nuevaAdmon").val()),
    nuevosServicios: parsearMoneda($("#nuevosServicios").val()),
    nuevosDyF: parsearMoneda($("#nuevosDyF").val()) || 0,
    mesesVigencia: parseInt($("#mesesVigencia").val()),
    fechaInicio: $("#fechaInicioVigencia").val(),
    pazSalvo: $("#pazSalvoModal").val(),
    comentarios: $("#comentariosModal").val(),
    cotizacionTotal: parsearMoneda($("#cotizacionTotalFinal").text()),
    tipoUsuario: tipoUsuario,
    identificacionUsuario: identificacionUsuario,
    emailUsuario: polizaSeleccionada.email,
    telefonoUsuario: polizaSeleccionada.celular || polizaSeleccionada.telefono1
  };
  
  // Subir documentos primero
  subirDocumentosRenovacion(datosRenovacion);
}

// ========================================
// SUBIR DOCUMENTOS
// ========================================
function subirDocumentosRenovacion(datosRenovacion) {
  const archivos = $("#documentosRenovacion")[0].files;
  
  if (archivos.length === 0) {
    guardarRenovacionEnBD(datosRenovacion, []);
    return;
  }
  
  const promises = [];
  
  for (let i = 0; i < archivos.length; i++) {
    const archivo = archivos[i];
    const reader = new FileReader();
    
    const promise = new Promise((resolve) => {
      reader.onload = function(e) {
        resolve({
          nombre: archivo.name,
          contenido: e.target.result.split(',')[1], // Base64
          tipo: archivo.type
        });
      };
      reader.readAsDataURL(archivo);
    });
    
    promises.push(promise);
  }
  
  Promise.all(promises).then((archivosBase64) => {
    guardarRenovacionEnBD(datosRenovacion, archivosBase64);
  });
}

// ========================================
// GUARDAR EN BASE DE DATOS
// ========================================
function guardarRenovacionEnBD(datosRenovacion, documentos) {
  google.script.run
    .withFailureHandler(manejarError)
    .withSuccessHandler(function(response) {
      $("#overlay").hide();
      
      if (response.success) {
        $("#modalRenovacionPoliza").modal('hide');
        
        Swal.fire({
          title: '✅ Renovación Exitosa',
          html: `
            <p>La renovación de la póliza <strong>${polizaSeleccionada.poliza}</strong> ha sido procesada exitosamente.</p>
            <p class="mb-0"><small>Recibirá un correo con los detalles en las próximas horas.</small></p>
          `,
          icon: 'success',
          confirmButtonText: 'Entendido',
          customClass: {
            confirmButton: 'Style_Button_Swal_Green2'
          }
        }).then(() => {
          // Recargar página o volver al inicio
          location.reload();
        });
      } else {
        Swal.fire({
          title: 'Error al Procesar',
          text: response.message,
          icon: 'error',
          confirmButtonText: 'Entendido',
          customClass: {
            confirmButton: 'Style_Button_Swal_Green2'
          }
        });
      }
    })
    .guardarRenovacion(datosRenovacion, documentos);
}

// ========================================
// ACTUALIZAR SARLAFT
// ========================================
$("#btnActualizarSarlaftModal").click(function() {
  Swal.fire({
    title: 'Actualizar SARLAFT',
    text: '¿Desea actualizar el SARLAFT para este propietario?',
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Sí, Actualizar',
    cancelButtonText: 'Cancelar',
    customClass: {
      confirmButton: 'Style_Button_Swal_Green2',
      cancelButton: 'Style_Button_Swal_Red',
    },
    reverseButtons: true
  }).then((result) => {
    if (result.isConfirmed) {
      $("#overlay").show();
      
      google.script.run
        .withFailureHandler(manejarError)
        .withSuccessHandler(function(response) {
          $("#overlay").hide();
          
          if (response.success) {
            $("#estadoSarlaftModal").removeClass("bg-danger").addClass("bg-success").text("VIGENTE");
            $("#fechaSarlaftModal").text(formatearFecha(new Date()));
            
            Swal.fire({
              title: 'SARLAFT Actualizado',
              text: 'El SARLAFT ha sido actualizado exitosamente',
              icon: 'success',
              timer: 1500,
              showConfirmButton: false
            });
          } else {
            Swal.fire({
              title: 'Error',
              text: response.message,
              icon: 'error',
              confirmButtonText: 'Entendido'
            });
          }
        })
        .actualizarSarlaft(polizaSeleccionada.documento);
    }
  });
});

// ========================================
// BOTÓN VOLVER AL INICIO
// ========================================
$("#btnVolverInicio").click(function() {
  $("#Seccion_DataTable_Polizas").hide();
  $("#Seccion_Seleccion_Inicial").show();
  
  if (dataTablePolizas) {
    dataTablePolizas.destroy();
    dataTablePolizas = null;
  }
  
  polizaSeleccionada = null;
  tipoUsuario = null;
  identificacionUsuario = null;
});

// ========================================
// UTILIDADES
// ========================================
function formatearFecha(fechaStr) {
  try {
    const fecha = new Date(fechaStr);
    const dia = fecha.getDate().toString().padStart(2, '0');
    const mes = (fecha.getMonth() + 1).toString().padStart(2, '0');
    const año = fecha.getFullYear();
    return `${dia}/${mes}/${año}`;
  } catch {
    return fechaStr;
  }
}

function formatearMoneda(valor) {
  if (!valor) return "$0";
  return "$" + Number(valor).toLocaleString('es-CO');
}

function parsearMoneda(textoMoneda) {
  if (!textoMoneda) return 0;
  return Number(textoMoneda.toString().replace(/[$,]/g, ''));
}

function formatNumberInput(input) {
  let valor = input.value.replace(/[$,]/g, '');
  if (!isNaN(valor) && valor !== '') {
    input.value = formatearMoneda(valor);
  }
}

function validateNumericInput(event) {
  const char = String.fromCharCode(event.which);
  if (!/[0-9]/.test(char)) {
    event.preventDefault();
  }
}

function manejarError(error) {
  $("#overlay").hide();
  
  if (String(error).includes("NetworkError")) {
    Swal.fire({
      title: 'Error de Conexión 🛜',
      icon: 'error',
      html: 'Verifica la conexión a internet.',
      confirmButtonText: 'Cerrar',
      customClass: {
        confirmButton: 'Style_Button_Swal_Green2'
      }
    });
  } else {
    Swal.fire({
      title: 'Error de Ejecución',
      icon: 'error',
      html: `Presentamos fallas en este momento, estamos trabajando para solucionarlo lo más pronto posible.<br> Error: <b>${error}</b>`,
      confirmButtonText: 'Cerrar',
      customClass: {
        confirmButton: 'Style_Button_Swal_Green2'
      }
    });
  }
}