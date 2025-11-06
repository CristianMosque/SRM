function doGet(e) {
  let template = HtmlService.createTemplateFromFile("index").evaluate().setTitle("Citas y Daños").addMetaTag('viewport', 'width=device-width, initial-scale=1').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
  return template
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent()
}

const warehouse = SpreadsheetApp.openById("1tvKlQg0vT-67k8-l9KivumIhIFUff86nnaA60yMxx7k")
const usuariosSheet = warehouse.getSheetByName("Usuarios");
const citas = warehouse.getSheetByName("Citaciones");

function registrar(usuarioNuevo) {
  let data = usuariosSheet.getDataRange().getValues();
  let existingEmails = data.map(row => row[2]).slice(1);
  if (existingEmails.includes(usuarioNuevo.correoDeUsuario)) {
    throw new Error("El correo electrónico ya se encuentra registrado. Por favor, utiliza uno diferente.");
  }
let id = Utilities.getUuid();
  let newRow = [
    id,
    usuarioNuevo.nombreDeUsuario,
    usuarioNuevo.correoDeUsuario,
    usuarioNuevo.contrasenaDeUsuario,
    usuarioNuevo.rollDeUsuario,
    usuarioNuevo.estado,
    usuarioNuevo.curso
  ];

  usuariosSheet.appendRow(newRow);
}


function probarInicioSesion() {
  usuarioRegistrado = {
    correoDeUsuario: "citasydanos@gmail.com",
    contrasenaDeUsuario: "1234",
  }
  console.log(iniciaSesion(usuarioRegistrado))
}


function iniciaSesion(usuarioRegistrado) {
  let usuarios = warehouse.getSheetByName("Usuarios");
  let finder = usuarios.getRange("C1:C" + usuarios.getLastRow()).createTextFinder(usuarioRegistrado.correoDeUsuario).ignoreDiacritics(true).matchEntireCell(true).findNext();

  if (finder) {
    let rowIndex = finder.getRow();
    let rowData = usuarios.getRange(rowIndex, 1, 1, usuarios.getLastColumn()).getValues()[0];
    let password = usuarios.getRange(rowIndex, 4).getDisplayValue();

    if (password === usuarioRegistrado.contrasenaDeUsuario) {
      let usuarioData = {
        idUsuario: rowData[0],
        nombre: rowData[1],
        correo: rowData[2],
        rol: rowData[4],
        estado: rowData[5],
        curso: rowData[6]
      };
      return usuarioData;
    } else {
      return { estado: "Contraseña incorrecta" };
    }
  } else {
    return { estado: "No Autorizado" };
  }
}


function probarSavedata() {
  usuarioNuevo = {
    nombreDeUsuario: "Usurio Principa",
    correoDeUsuario: "citasydanos@gmail.com",
    contrasenaDeUsuario: "1234",
    rollDeUsuario: "profesor",
    estado: "Activo"
  }
  registrar(usuarioNuevo)
}

function getCitaciones() {
  let usuarios = warehouse.getSheetByName("Usuarios")
  let data = usuarios.getRange("A1:F" + usuarios.getLastRow()).getValues()

}


function saveReport(payload) {
  if (!payload) throw new Error('Payload vacío');

  var sheet = warehouse.getSheetByName('ReporteDaños');

  var now = new Date();
  var reportId = 'RPT-' + Utilities.formatDate(now, Session.getScriptTimeZone(), 'yyyyMMdd-HHmmss');

  // Obtener o crear carpeta padre "CitasYdaños"
  var parentFolders = DriveApp.getFoldersByName('CitasYdaños');
  var parentFolder = parentFolders.hasNext() ? parentFolders.next() : DriveApp.createFolder('CitasYdaños');

  // Crear carpeta para el reporte
  var reportFolder = parentFolder.createFolder(reportId);

  // Subir imágenes si existen
  var urls = [];
  if (payload.damagePhotos && Array.isArray(payload.damagePhotos)) {
    for (var i = 0; i < payload.damagePhotos.length; i++) {
      var img = payload.damagePhotos[i];
      try {
        var url = uploadBase64Image(img.base64, img.name || (reportId + '_' + (i + 1) + '.jpg'), reportFolder);
        if (url) urls.push(url);
      } catch (errImg) {
        Logger.log('Error subiendo imagen: ' + errImg);
        // continuar con las demás
      }
    }
  }

  var urlsString = urls.join(', ');

  var row = [
    reportId,
    Utilities.formatDate(now, Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss'),
    payload.studentId || '',
    payload.studentName || '',
    payload.course || '',
    payload.damageType || '',
    payload.damageLocation || '',
    payload.damageLat || '',
    payload.damageLon || '',
    payload.damageDescription || '',
    urlsString,
    'Abierto',
    '',
    '',
    ''
  ];

  sheet.appendRow(row);
  return { success: true, id: reportId };
}

/**
 * Sube una imagen base64 a la carpeta indicada (parentFolder debe ser un DriveApp Folder)
 * Devuelve la URL del archivo.
 */
function uploadBase64Image(base64, filename, parentFolder) {
  base64 = String(base64 || '').replace(/^data:[^;]+;base64,/, '').trim();
  if (!base64) throw new Error('Base64 vacío para ' + filename);

  var ext = (filename.split('.').pop() || '').toLowerCase();
  var mimeMap = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp' };
  var mimeType = mimeMap[ext] || 'image/jpeg';

  var bytes = Utilities.base64Decode(base64);
  var blob = Utilities.newBlob(bytes, mimeType, filename);

  var file = parentFolder.createFile(blob);
  try {
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } catch (e) {
    Logger.log('No se pudo cambiar permisos del archivo: ' + e);
  }
  return file.getUrl();
}


function saveCitation(data) {
  const citas = warehouse.getSheetByName("Citaciones");

  // Carpeta para adjuntos (ajusta con tu ID de carpeta real)
  const folderId = "1N0z-Nh2zMHDPvWNRVJOztThecz4wB6r4";
  const folder = DriveApp.getFolderById(folderId);

  // Generar ID único
  const idCita = Utilities.getUuid();
  const fechaCreacion = new Date();

  // Guardar adjuntos en Drive
  let urlsAdjuntos = [];
  if (data.attachments && Array.isArray(data.attachments)) {
    data.attachments.forEach((file) => {
      let blob = Utilities.newBlob(
        Utilities.base64Decode(file.content),
        file.type,
        file.name
      );
      let uploaded = folder.createFile(blob);
      urlsAdjuntos.push(uploaded.getUrl());
    });
  }


  // Obtener profesor desde sesión
  const profesorEmail = Session.getActiveUser().getEmail();

  // Insertar fila en hoja Citaciones
  citas.appendRow([
    idCita,                          // ID Cita
    data.citationDate || "",         // Fecha Cita
    data.citationTime || "",         // Hora Cita
    profesorEmail,                   // ID Profesor
    data.profesorNombre || "",       // Nombre Profesor (opcional si lo pasas en data)
    data.studentId || "",            // ID Estudiante
    data.studentName || "",          // Nombre Estudiante
    data.parentId || "",             // ID Padre
    data.parentName || "",           // Nombre Padre
    data.studentCourse || "",        // Curso
    data.citationReason || "",       // Motivo
    data.citationNotes || "",        // Notas
    "Pendiente",                     // Estado inicial
    fechaCreacion,                   // Fecha Creación
    fechaCreacion,                   // Fecha Actualización
    urlsAdjuntos.join(", ")          // URL Adjuntos
  ]);

  return {
    id: idCita,
    urls: urlsAdjuntos
  };
}




