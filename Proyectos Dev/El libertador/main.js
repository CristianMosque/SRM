/**
 * Sistema de Citas y Daños - Colegio OEA
 * Backend optimizado en Google Apps Script
 */

// ============================================
// CONFIGURACIÓN GLOBAL
// ============================================
const CONFIG = {
  SHEET_NAMES: {
    USUARIOS: 'Usuarios',
    CITACIONES: 'Citaciones',
    REPORTES: 'ReporteDaños',
    PADRES: 'PadresFamilia'
  },
  ESTADOS: {
    ACTIVO: 'activo',
    INACTIVO: 'inactivo',
    PENDIENTE: 'Pendiente',
    COMPLETADA: 'Completada',
    CANCELADA: 'Cancelada',
    ABIERTO: 'Abierto',
    EN_PROCESO: 'En Proceso',
    CERRADO: 'Cerrado'
  }
};

// ============================================
// PUNTO DE ENTRADA PRINCIPAL
// ============================================
function doGet() {
  return HtmlService.createTemplateFromFile('index')
    .evaluate()
    .setTitle('Sistema de Citas y Daños - Colegio OEA')
    .setFaviconUrl('https://www.gstatic.com/images/branding/product/1x/apps_script_48dp.png')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// ============================================
// INCLUIR ARCHIVOS HTML
// ============================================
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

// ============================================
// OBTENER SPREADSHEET Y HOJAS
// ============================================
function getSpreadsheet() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

function getSheet(sheetName) {
  const ss = getSpreadsheet();
  let sheet = ss.getSheetByName(sheetName);
  
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    initializeSheet(sheet, sheetName);
  }
  
  return sheet;
}

// ============================================
// INICIALIZAR HOJAS CON ENCABEZADOS
// ============================================
function initializeSheet(sheet, sheetName) {
  let headers = [];
  
  switch(sheetName) {
    case CONFIG.SHEET_NAMES.USUARIOS:
      headers = ['Id_Usuario', 'Nombre', 'Correo', 'Contraseña', 'Roll', 'Estado', 'Curso', 'FechaRegistro'];
      break;
    case CONFIG.SHEET_NAMES.CITACIONES:
      headers = ['ID_Cita', 'Fecha_Cita', 'Hora_Cita', 'ID_Profesor', 'Nombre_Profesor', 
                 'ID_Estudiante', 'Nombre_Estudiante', 'ID_Padre', 'Nombre_Padre', 'Curso', 
                 'Motivo', 'Notas', 'Estado', 'Fecha_Creacion', 'Fecha_Actualizacion', 'URL_Adjuntos'];
      break;
    case CONFIG.SHEET_NAMES.REPORTES:
      headers = ['ID_Reporte', 'Fecha_Reporte', 'ID_Estudiante', 'Nombre_Estudiante', 'Curso', 
                 'Daño', 'Ubicacion', 'Latitud', 'Longitud', 'Descripcion_Detallada', 
                 'URL_Fotos', 'Estado', 'Responsable_Asignado', 'Fecha_Cierre', 'Notas_Gestion'];
      break;
    case CONFIG.SHEET_NAMES.PADRES:
      headers = ['ID_Padre', 'Nombre_Completo', 'Correo', 'Telefono', 'ID_Estudiante_Asociado'];
      break;
  }
  
  if (headers.length > 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#049DD9').setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
  }
}

// ============================================
// AUTENTICACIÓN
// ============================================
function registerUser(userData) {
  try {
    const sheet = getSheet(CONFIG.SHEET_NAMES.USUARIOS);
    const data = sheet.getDataRange().getValues();
    
    // Verificar si el correo ya existe
    for (let i = 1; i < data.length; i++) {
      if (data[i][2] && data[i][2].toLowerCase() === userData.email.toLowerCase()) {
        return { success: false, message: 'El correo electrónico ya está registrado' };
      }
    }
    
    const newId = 'USR' + Date.now();
    const timestamp = new Date().toISOString();
    
    const newRow = [
      newId,
      userData.name,
      userData.email,
      userData.password, // En producción, usar hash
      userData.role,
      CONFIG.ESTADOS.ACTIVO,
      userData.course || '',
      timestamp
    ];
    
    sheet.appendRow(newRow);
    
    return {
      success: true,
      message: 'Usuario registrado exitosamente',
      user: {
        id: newId,
        name: userData.name,
        email: userData.email,
        role: userData.role,
        course: userData.course || ''
      }
    };
  } catch (error) {
    Logger.log('Error en registerUser: ' + error.toString());
    return { success: false, message: 'Error al registrar usuario: ' + error.message };
  }
}

function loginUser(email, password) {
  try {
    const sheet = getSheet(CONFIG.SHEET_NAMES.USUARIOS);
    const data = sheet.getDataRange().getValues();
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][2] && data[i][2].toLowerCase() === email.toLowerCase() && 
          data[i][3] === password && data[i][5] === CONFIG.ESTADOS.ACTIVO) {
        return {
          success: true,
          user: {
            id: data[i][0],
            name: data[i][1],
            email: data[i][2],
            role: data[i][4],
            course: data[i][6] || ''
          }
        };
      }
    }
    
    return { success: false, message: 'Credenciales incorrectas o cuenta inactiva' };
  } catch (error) {
    Logger.log('Error en loginUser: ' + error.toString());
    return { success: false, message: 'Error al iniciar sesión: ' + error.message };
  }
}

// ============================================
// GESTIÓN DE USUARIOS
// ============================================
function getAllStudents() {
  try {
    const sheet = getSheet(CONFIG.SHEET_NAMES.USUARIOS);
    const data = sheet.getDataRange().getValues();
    const students = [];
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][4] === 'estudiante' && data[i][5] === CONFIG.ESTADOS.ACTIVO) {
        students.push({
          id: data[i][0],
          name: data[i][1],
          email: data[i][2],
          course: data[i][6] || ''
        });
      }
    }
    
    return { success: true, students: students };
  } catch (error) {
    Logger.log('Error en getAllStudents: ' + error.toString());
    return { success: false, message: 'Error al obtener estudiantes: ' + error.message };
  }
}

function getStudentsByCourse(course) {
  try {
    const sheet = getSheet(CONFIG.SHEET_NAMES.USUARIOS);
    const data = sheet.getDataRange().getValues();
    const students = [];
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][4] === 'estudiante' && 
          data[i][5] === CONFIG.ESTADOS.ACTIVO && 
          data[i][6] === course) {
        students.push({
          id: data[i][0],
          name: data[i][1],
          email: data[i][2],
          course: data[i][6]
        });
      }
    }
    
    return { success: true, students: students };
  } catch (error) {
    Logger.log('Error en getStudentsByCourse: ' + error.toString());
    return { success: false, message: 'Error al obtener estudiantes: ' + error.message };
  }
}

// ============================================
// GESTIÓN DE PADRES
// ============================================
function getParentByStudentId(studentId) {
  try {
    const sheet = getSheet(CONFIG.SHEET_NAMES.PADRES);
    const data = sheet.getDataRange().getValues();
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][4] === studentId) {
        return {
          success: true,
          parent: {
            id: data[i][0],
            name: data[i][1],
            email: data[i][2],
            phone: data[i][3]
          }
        };
      }
    }
    
    return { success: false, message: 'No se encontró padre asociado' };
  } catch (error) {
    Logger.log('Error en getParentByStudentId: ' + error.toString());
    return { success: false, message: 'Error al buscar padre: ' + error.message };
  }
}

function registerParent(parentData) {
  try {
    const sheet = getSheet(CONFIG.SHEET_NAMES.PADRES);
    const data = sheet.getDataRange().getValues();
    
    // Verificar si ya existe un padre para este estudiante
    for (let i = 1; i < data.length; i++) {
      if (data[i][4] === parentData.studentId) {
        return { success: false, message: 'Ya existe un padre registrado para este estudiante' };
      }
    }
    
    const newId = 'PAD' + Date.now();
    
    const newRow = [
      newId,
      parentData.name,
      parentData.email,
      parentData.phone,
      parentData.studentId
    ];
    
    sheet.appendRow(newRow);
    
    return {
      success: true,
      message: 'Padre registrado exitosamente',
      parent: {
        id: newId,
        name: parentData.name,
        email: parentData.email,
        phone: parentData.phone
      }
    };
  } catch (error) {
    Logger.log('Error en registerParent: ' + error.toString());
    return { success: false, message: 'Error al registrar padre: ' + error.message };
  }
}

// ============================================
// GESTIÓN DE CITACIONES
// ============================================
function createCitation(citationData) {
  try {
    const sheet = getSheet(CONFIG.SHEET_NAMES.CITACIONES);
    const newId = 'CIT' + Date.now();
    const timestamp = new Date().toISOString();
    
    const newRow = [
      newId,
      citationData.date,
      citationData.time,
      citationData.teacherId,
      citationData.teacherName,
      citationData.studentId,
      citationData.studentName,
      citationData.parentId || '',
      citationData.parentName || '',
      citationData.course,
      citationData.reason,
      citationData.notes || '',
      CONFIG.ESTADOS.PENDIENTE,
      timestamp,
      timestamp,
      citationData.attachments || ''
    ];
    
    sheet.appendRow(newRow);
    
    return {
      success: true,
      message: 'Citación creada exitosamente',
      citation: { id: newId }
    };
  } catch (error) {
    Logger.log('Error en createCitation: ' + error.toString());
    return { success: false, message: 'Error al crear citación: ' + error.message };
  }
}

function getCitationsByStudent(studentId) {
  try {
    const sheet = getSheet(CONFIG.SHEET_NAMES.CITACIONES);
    const data = sheet.getDataRange().getValues();
    const citations = [];
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][5] === studentId) {
        citations.push({
          id: data[i][0],
          date: data[i][1],
          time: data[i][2],
          teacher: data[i][4],
          reason: data[i][10],
          notes: data[i][11],
          status: data[i][12]
        });
      }
    }
    
    return { success: true, citations: citations };
  } catch (error) {
    Logger.log('Error en getCitationsByStudent: ' + error.toString());
    return { success: false, message: 'Error al obtener citaciones: ' + error.message };
  }
}

function getCitationsByTeacher(teacherId) {
  try {
    const sheet = getSheet(CONFIG.SHEET_NAMES.CITACIONES);
    const data = sheet.getDataRange().getValues();
    const citations = [];
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][3] === teacherId) {
        citations.push({
          id: data[i][0],
          date: data[i][1],
          time: data[i][2],
          student: data[i][6],
          parent: data[i][8],
          course: data[i][9],
          reason: data[i][10],
          notes: data[i][11],
          status: data[i][12]
        });
      }
    }
    
    return { success: true, citations: citations };
  } catch (error) {
    Logger.log('Error en getCitationsByTeacher: ' + error.toString());
    return { success: false, message: 'Error al obtener citaciones: ' + error.message };
  }
}

function updateCitationStatus(citationId, newStatus) {
  try {
    const sheet = getSheet(CONFIG.SHEET_NAMES.CITACIONES);
    const data = sheet.getDataRange().getValues();
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === citationId) {
        sheet.getRange(i + 1, 13).setValue(newStatus);
        sheet.getRange(i + 1, 15).setValue(new Date().toISOString());
        return { success: true, message: 'Estado actualizado exitosamente' };
      }
    }
    
    return { success: false, message: 'Citación no encontrada' };
  } catch (error) {
    Logger.log('Error en updateCitationStatus: ' + error.toString());
    return { success: false, message: 'Error al actualizar estado: ' + error.message };
  }
}

function createBulkCitation(bulkData) {
  try {
    const studentsResult = getStudentsByCourse(bulkData.course);
    
    if (!studentsResult.success || studentsResult.students.length === 0) {
      return { success: false, message: 'No se encontraron estudiantes en ese curso' };
    }
    
    let createdCount = 0;
    
    studentsResult.students.forEach(student => {
      const citationData = {
        date: new Date().toISOString().split('T')[0],
        time: '08:00',
        teacherId: bulkData.teacherId,
        teacherName: bulkData.teacherName,
        studentId: student.id,
        studentName: student.name,
        parentId: '',
        parentName: '',
        course: bulkData.course,
        reason: bulkData.reason,
        notes: bulkData.message,
        attachments: ''
      };
      
      const result = createCitation(citationData);
      if (result.success) createdCount++;
    });
    
    return {
      success: true,
      message: `Se crearon ${createdCount} citaciones para el curso ${bulkData.course}`
    };
  } catch (error) {
    Logger.log('Error en createBulkCitation: ' + error.toString());
    return { success: false, message: 'Error al crear citaciones masivas: ' + error.message };
  }
}

// ============================================
// GESTIÓN DE REPORTES DE DAÑOS
// ============================================
function createDamageReport(reportData) {
  try {
    const sheet = getSheet(CONFIG.SHEET_NAMES.REPORTES);
    const newId = 'REP' + Date.now();
    const timestamp = new Date().toISOString();
    
    const newRow = [
      newId,
      timestamp,
      reportData.studentId,
      reportData.studentName,
      reportData.course,
      reportData.damageType,
      reportData.location,
      reportData.latitude || '',
      reportData.longitude || '',
      reportData.description,
      reportData.photos || '',
      CONFIG.ESTADOS.ABIERTO,
      '',
      '',
      ''
    ];
    
    sheet.appendRow(newRow);
    
    return {
      success: true,
      message: 'Reporte de daño creado exitosamente',
      report: { id: newId }
    };
  } catch (error) {
    Logger.log('Error en createDamageReport: ' + error.toString());
    return { success: false, message: 'Error al crear reporte: ' + error.message };
  }
}

function getReportsByStudent(studentId) {
  try {
    const sheet = getSheet(CONFIG.SHEET_NAMES.REPORTES);
    const data = sheet.getDataRange().getValues();
    const reports = [];
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][2] === studentId) {
        reports.push({
          id: data[i][0],
          date: data[i][1],
          damageType: data[i][5],
          location: data[i][6],
          description: data[i][9],
          status: data[i][11],
          responsible: data[i][12] || 'Sin asignar'
        });
      }
    }
    
    return { success: true, reports: reports };
  } catch (error) {
    Logger.log('Error en getReportsByStudent: ' + error.toString());
    return { success: false, message: 'Error al obtener reportes: ' + error.message };
  }
}

function getAllDamageReports() {
  try {
    const sheet = getSheet(CONFIG.SHEET_NAMES.REPORTES);
    const data = sheet.getDataRange().getValues();
    const reports = [];
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][0]) { // Si tiene ID
        reports.push({
          id: data[i][0],
          date: data[i][1],
          student: data[i][3],
          course: data[i][4],
          damageType: data[i][5],
          location: data[i][6],
          description: data[i][9],
          status: data[i][11],
          responsible: data[i][12] || 'Sin asignar'
        });
      }
    }
    
    return { success: true, reports: reports };
  } catch (error) {
    Logger.log('Error en getAllDamageReports: ' + error.toString());
    return { success: false, message: 'Error al obtener reportes: ' + error.message };
  }
}

function updateDamageReport(reportData) {
  try {
    const sheet = getSheet(CONFIG.SHEET_NAMES.REPORTES);
    const data = sheet.getDataRange().getValues();
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === reportData.id) {
        sheet.getRange(i + 1, 12).setValue(reportData.status);
        sheet.getRange(i + 1, 13).setValue(reportData.responsible || '');
        sheet.getRange(i + 1, 15).setValue(reportData.notes || '');
        
        if (reportData.status === CONFIG.ESTADOS.CERRADO) {
          sheet.getRange(i + 1, 14).setValue(new Date().toISOString());
        }
        
        return { success: true, message: 'Reporte actualizado exitosamente' };
      }
    }
    
    return { success: false, message: 'Reporte no encontrado' };
  } catch (error) {
    Logger.log('Error en updateDamageReport: ' + error.toString());
    return { success: false, message: 'Error al actualizar reporte: ' + error.message };
  }
}

// ============================================
// UTILIDADES
// ============================================
function uploadFile(base64Data, fileName, mimeType) {
  try {
    const blob = Utilities.newBlob(
      Utilities.base64Decode(base64Data),
      mimeType,
      fileName
    );
    
    const folder = DriveApp.getRootFolder();
    const file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    
    return {
      success: true,
      url: file.getUrl(),
      id: file.getId()
    };
  } catch (error) {
    Logger.log('Error en uploadFile: ' + error.toString());
    return { success: false, message: 'Error al subir archivo: ' + error.message };
  }
}
