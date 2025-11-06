function doGet(e) {
  let Template = HtmlService.createTemplateFromFile("Index").evaluate().setTitle("Cotizaciones El Libertador").setFaviconUrl("https://www.ellibertador.co/favicon.ico").addMetaTag('viewport', 'width=device-width, initial-scale=1');
  Template.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .setSandboxMode(HtmlService.SandboxMode.IFRAME)
    .addMetaTag(
      "viewport",
      'width=device-width,user-scalable=no,initial-scale=1,maximum-scale=1,minimum-scale=1"'
    );
  return Template;
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

const SheetConsolidado = SpreadsheetApp.openById("1oPlv7OhZMMYnNOqfprtmIEiZiOrKw8MAIAI5IDnGfXw").getSheetByName("Negocios Especiales Dev");
const SheetUsers = SpreadsheetApp.openById("1oPlv7OhZMMYnNOqfprtmIEiZiOrKw8MAIAI5IDnGfXw").getSheetByName("Table_Auto_Asignación");
const SheetAssignment = SpreadsheetApp.openById("1oPlv7OhZMMYnNOqfprtmIEiZiOrKw8MAIAI5IDnGfXw").getSheetByName("Table_Auto_Asignación");
const SheetAssignment2 = SpreadsheetApp.openById("1oPlv7OhZMMYnNOqfprtmIEiZiOrKw8MAIAI5IDnGfXw").getSheetByName("Tabla Asignación Usuarios");
const SheetDataBrokers = SpreadsheetApp.openById("1-kjFMrPk7y-H2eC8GNUDteqfZT8gKPzGI9qBotuUFj8").getSheetByName("Usuarios Brokers");
const SheetDataInmo = SpreadsheetApp.openById("1-kjFMrPk7y-H2eC8GNUDteqfZT8gKPzGI9qBotuUFj8").getSheetByName("Usuarios Inmo");
const FolderClientBrokers = DriveApp.getFolderById("1NSHQRVZNrVXNECL6deICapj0cEyvm4GH");
const FolderClientInmo = DriveApp.getFolderById("1daPpIAjygjCfN6BvO1ZErtuLJtraaw7o");
const SheetConsolidadoBrokers = SpreadsheetApp.openById("1IBl08te0QJ27DYU9qGZ3qVRlOowQxWbc1Cu_Eu32g_8").getSheetByName("Consolidado");
const FolderFiles = "1e05FPKAfrRnqBbUpOF1JP9ostCg2TsjC";
const SheetModelRequest = SpreadsheetApp.openById("1_wLIecCuAD-1UjezHdY-4eNi7yXgf9aMuhU-mUDR_Hc");


function SaveDataLeadCotizacion(form) {
  let LastRow = SheetConsolidado.getLastRow();
  let ValorCanon = String(form["Valor_Canon"]).split("$")[1].toString().split(",").join();
  ValorCanon = parseFloat(ValorCanon.replace(/\./g, ""));
  let ValorAmon;
  try {
    ValorAmon = String(form["Valor_Admon"]).split("$")[1].toString().split(",").join();
    ValorAmon = parseFloat(ValorAmon.replace(/\./g, ""));
  } catch (e) {
    ValorAmon = 0;
  }
  let FuncionarioBolivar = form["Funcionario_Bolivar"];
  let MesesVigencia = parseInt(String(form["Value_Selected_Vigencia"]).split(" ")[0]);
  let MesesString = form["Value_Selected_Vigencia"];
  let TypeInmueble = form["Destino_Inmueble"];
  let IdRefClient = "Ref" + LastRow;
  let ValorPoliza = ValuesCotizacion(ValorCanon, ValorAmon, FuncionarioBolivar, MesesVigencia);
  let TomadorPoliza = form["Tomador_Poliza"];
  SheetConsolidado.appendRow([new Date(), IdRefClient, "Propietario", String(form["Mail_Cliente_Cotizacion"]).toLowerCase(), String(form["Name_Cliente_Cotizacion"]).toUpperCase(), form["Id_Client_Cotizacion"], form["Tipo_Identificacion"], form["Phone_Cliente_Cotizacion"], form["City_Inmueble"], form["Tomador_Poliza"], form["Funcionario_Bolivar"], form["Destino_Inmueble"], form["Direccion_Inmueble_Cotizacion"], form["Valor_Canon"], form["Valor_Admon"], form["Valor_Total_Asegurar"], form["Value_Selected_Vigencia"], form["Fecha_Inicio_Poliza"], "¡Sí, deseo saber el valor de la póliza!", ValorPoliza[0], "", "", "", "", "Pendiente Zona Elección", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", form["Tipo_Comercio_Inmueble_Final"]]);
  return [ValorPoliza, MesesString, TypeInmueble, IdRefClient, TomadorPoliza];
}

function ValuesCotizacion(Canon, Admon, FuncionarioBolivar, MesesVigencia) {
  console.log([Canon, Admon, FuncionarioBolivar, MesesVigencia])
  let Tasa;
  if (FuncionarioBolivar == "Si") {
    Tasa = 0.03;
  } else if (FuncionarioBolivar == "No") {
    Tasa = 0.035;
  }
  let CanonAdmon = Canon + Admon;
  MesesVigencia = parseInt(MesesVigencia);
  let TotalAsegurado = CanonAdmon * MesesVigencia;
  let PrimaNeta = +TotalAsegurado * Tasa;
  let Iva19 = (PrimaNeta * 0.19);
  let PrimaPagar = parseInt(PrimaNeta + Iva19);
  return [PrimaPagar, TotalAsegurado]
}

function CalculatePrimaServicios(TypeInmueble, ValorServiciosAsegurado, IdRefClient) {
  let PrimaPagarServicios;
  let PrimaNetaServicios;
  if (TypeInmueble.includes("Vivienda")) {
    // var ValorRegalo = 1000000;
    if (ValorServiciosAsegurado < 90000000) {
      PrimaNetaServicios = ValorServiciosAsegurado * 0.05;
    } else {
      PrimaNetaServicios = 0;
    }
    let Iva19Servicios = (PrimaNetaServicios * 0.19);
    PrimaPagarServicios = parseInt(PrimaNetaServicios + Iva19Servicios);
  } else if (TypeInmueble.includes("Comercio")) {
    // var ValorRegalo = 2000000;
    if (ValorServiciosAsegurado < 180000000) {
      PrimaNetaServicios = ValorServiciosAsegurado * 0.05;
    } else {
      PrimaNetaServicios = 0;
    }
    let Iva19Servicios = (PrimaNetaServicios * 0.19);
    PrimaPagarServicios = parseInt(PrimaNetaServicios + Iva19Servicios);
  }
  let Rows = SheetConsolidado.getRange("B:B").createTextFinder(IdRefClient).ignoreDiacritics(true).matchEntireCell(true).findAll();
  for (let row of Rows) {
    SheetConsolidado.getRange("U" + row.getRow()).setValue(ValorServiciosAsegurado);
    SheetConsolidado.getRange("V" + row.getRow()).setValue(PrimaPagarServicios);
  }
  return PrimaPagarServicios;
}

function CalculatePrimaDanos(TypeInmueble, ValorDanosAsegurar, IdRefClient) {
  let PrimaNetaDanos = ValorDanosAsegurar * 0.05;
  let Iva19Danos = (PrimaNetaDanos * 0.19);
  let PrimaPagarDanos = parseInt(PrimaNetaDanos + Iva19Danos);
  let Rows = SheetConsolidado.getRange("B:B").createTextFinder(IdRefClient).ignoreDiacritics(true).matchEntireCell(true).findAll();
  for (let row of Rows) {
    SheetConsolidado.getRange("W" + row.getRow()).setValue(ValorDanosAsegurar);
    SheetConsolidado.getRange("X" + row.getRow()).setValue(PrimaPagarDanos);
  }
  return PrimaPagarDanos;
}

function UpdateStatusContactar(IdRefClient, TypeUpdate) {
  let DataRange = SheetAssignment.getRange("A2:B" + SheetAssignment.getLastRow()).getDisplayValues();
  DataRange = DataRange.sort(compareSecondColumn);
  let Assignment = DataRange[0][0];
  let TimePoliza;
  let NameClient;
  let Value_Poliza_Month = TypeUpdate[2];
  Logger.log(Assignment);
  let RowsAutoTable = SheetAssignment.createTextFinder(Assignment).ignoreDiacritics(true).matchEntireCell(true).findAll();
  let RowsAutoTable2 = SheetAssignment2.getRange("A:A").createTextFinder(Assignment).ignoreDiacritics(true).matchEntireCell(true).findPrevious().getRow();
  let WebHookUser = SheetAssignment2.getRange("D" + RowsAutoTable2).getDisplayValue();
  for (let row of RowsAutoTable) {
    let QAssignment = SheetAssignment.getRange("B" + row.getRow()).getValue() + 1;
    SheetAssignment.getRange("B" + row.getRow()).setValue(QAssignment);
  }
  if (TypeUpdate[0] === "Actualizar") {
    let Rows = SheetConsolidado.getRange("B:B").createTextFinder(IdRefClient).ignoreDiacritics(true).matchEntireCell(true).findAll();
    for (let row of Rows) {
      SheetConsolidado.getRange("Y" + row.getRow()).setValue("Pendiente Contactar Lead");
      SheetConsolidado.getRange("Z" + row.getRow()).setValue(Assignment);
      SheetConsolidado.getRange("AA" + row.getRow()).setValue(0);
      NameClient = SheetConsolidado.getRange("E" + row.getRow()).getValue();
      TimePoliza = SheetConsolidado.getRange("Q" + row.getRow()).getDisplayValue();
    }
  } else if (TypeUpdate[0] === "Actualizar Contacto") {
    let Rows = SheetConsolidado.getRange("B:B").createTextFinder(IdRefClient).ignoreDiacritics(true).matchEntireCell(true).findAll();
    for (let row of Rows) {
      SheetConsolidado.getRange("H" + row.getRow()).setValue(TypeUpdate[1]);
      SheetConsolidado.getRange("Y" + row.getRow()).setValue("Pendiente Contactar Lead");
      SheetConsolidado.getRange("Z" + row.getRow()).setValue(Assignment);
      SheetConsolidado.getRange("AA" + row.getRow()).setValue(0);
      NameClient = SheetConsolidado.getRange("E" + row.getRow()).getValue();
      TimePoliza = SheetConsolidado.getRange("Q" + row.getRow()).getDisplayValue();
    }
  }
  SendMssgUser(NameClient, Value_Poliza_Month, TimePoliza, WebHookUser)
  return "Update_CRM";
}

function UpdateStatusContactarBrokersInmo(IdRefClient, TypeUpdate) {
  let TimePoliza;
  let NameClient;
  let Value_Poliza_Month = TypeUpdate[2];
  if (TypeUpdate[0] === "Actualizar") {
    let Rows = SheetConsolidado.getRange("B:B").createTextFinder(IdRefClient).ignoreDiacritics(true).matchEntireCell(true).findAll();
    for (let row of Rows) {
      SheetConsolidado.getRange("Y" + row.getRow()).setValue("Pendiente Contactar Lead");
      SheetConsolidado.getRange("AA" + row.getRow()).setValue(0);
      NameClient = SheetConsolidado.getRange("E" + row.getRow()).getValue();
      TimePoliza = SheetConsolidado.getRange("Q" + row.getRow()).getDisplayValue();
    }
  } else if (TypeUpdate[0] === "Actualizar Contacto") {
    let Rows = SheetConsolidado.getRange("B:B").createTextFinder(IdRefClient).ignoreDiacritics(true).matchEntireCell(true).findAll();
    for (let row of Rows) {
      SheetConsolidado.getRange("H" + row.getRow()).setValue(TypeUpdate[1]);
      SheetConsolidado.getRange("Y" + row.getRow()).setValue("Pendiente Contactar Lead");
      SheetConsolidado.getRange("AA" + row.getRow()).setValue(0);
      NameClient = SheetConsolidado.getRange("E" + row.getRow()).getValue();
      TimePoliza = SheetConsolidado.getRange("Q" + row.getRow()).getDisplayValue();
    }
  }
  SendMssgUser(NameClient, Value_Poliza_Month, TimePoliza)
  return "Update_CRM";
}

function compareSecondColumn(a, b) {
  return a[1].localeCompare(b[1]);
}

function SendMssgUser(NameClient, Value_Poliza_Month, TimePoliza, WebHookUser) {
  Logger.log(NameClient + " - " + Value_Poliza_Month);
  let UrlWebhook = WebHookUser;
  // Crea el mensaje a través de tarjetas de HO Chat

  let message = {
    "cards": [
      {
        "header": {
          "title": "¡Asignación Lead!",
          "imageUrl": "https://cdn-icons-png.flaticon.com/512/12210/12210154.png",
          "imageStyle": "IMAGE"
        },
        "sections": [
          {
            "widgets": [
              {
                "textParagraph": {
                  "text": "Se te ha asignado un nuevo lead a tu bandeja de entrada."
                }
              }
            ]
          },
          {
            "header": "Detalles",
            "widgets": [
              {
                "keyValue": {
                  "topLabel": "Nombre Cliente",
                  "contentMultiline": true,
                  "content": NameClient,
                  "icon": "PERSON",
                }
              },
              {
                "keyValue": {
                  "topLabel": "Total Póliza Mensual",
                  "content": Value_Poliza_Month,
                  "icon": "DOLLAR"
                }
              },
              {
                "keyValue": {
                  "topLabel": "Vigencia Póliza",
                  "content": TimePoliza,
                  "icon": "INVITE"
                }
              }
            ]
          },
          {
            "widgets": [
              {
                "keyValue": {
                  "content": "<br/>",
                  "contentMultiline": true,
                  "iconUrl": "https://e7.pngegg.com/pngimages/714/635/png-clipart-logo-internet-brand-organization-graphics-crm-icon-blue-text-thumbnail.png",
                  "button": {
                    "textButton": {
                      "text": "Gestionar en CRM",
                      "onClick": {
                        "openLink": {
                          "url": "https://script.google.com/a/macros/serviciosbolivar.com/s/AKfycbxDdE3QOzZ2m8UykkCdnghcycIbbWyXfXCAM_ZQ-1ZyRADFU8ms9Qy4vWEOiUG-jDZ4/exec"
                        }
                      }
                    }
                  }
                }
              }
            ]
          }
        ]
      }
    ]
  };
  let opciones = {
    method: "POST",
    payload: JSON.stringify(message),
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    contentType: 'application/json',
    followRedirects: true,
    muteHttpExceptions: true
  };
  let respuesta = UrlFetchApp.fetch(UrlWebhook, opciones);
  console.info(respuesta.getContentText());
}

function ConsultIdClient(IdClient) {
  console.log(IdClient)
  let Rows = SheetConsolidado.getRange("F:F").createTextFinder(IdClient).ignoreDiacritics(true).matchEntireCell(true).findAll();
  if (Rows.length > 0) {
    let ArrayRequest = [];
    let CurrentStatus;
    for (let row of Rows) {
      CurrentStatus = SheetConsolidado.getRange("Y" + row.getRow()).getDisplayValue();
      if (CurrentStatus != "Expedido" && CurrentStatus != "Desistido") {
        let idRequest = SheetConsolidado.getRange("B" + row.getRow()).getDisplayValue();
        let addressRequest = SheetConsolidado.getRange("M" + row.getRow()).getDisplayValue();
        let typeBuilding = SheetConsolidado.getRange("L" + row.getRow()).getDisplayValue();
        let dataRequest = SheetConsolidado.getRange("A" + row.getRow() + ":AZ" + row.getRow()).getDisplayValues()[0];
        dataRequest = [7, 9, 11, 15, 16, 17, 19, 34, 35, 36, 37, 21, 23, 46].map(index => dataRequest[index]);
        console.log(dataRequest)
        let totalLength = addressRequest.length;
        let maxLength = 15;
        let stringVisible = 8;
        if (totalLength > maxLength) {
          addressRequest = addressRequest.slice(-maxLength); // Conservar solo los últimos 15 caracteres
          totalLength = addressRequest.length; // Actualizar la longitud total
        }
        if (totalLength <= stringVisible) {
          console.log(addressRequest);
        } else {
          let parteEnmascarada = '*'.repeat(totalLength - stringVisible);
          let parteVisible = addressRequest.slice(-stringVisible);
          addressRequest = parteEnmascarada + parteVisible;
        }
        ArrayRequest.push([idRequest, CurrentStatus, addressRequest, typeBuilding, dataRequest]);
      }
    }
    if (ArrayRequest.length > 0) {
      return ["Solicitudes_Pendientes", ArrayRequest];
    } else {
      return ["Sin_Solicitudes_Pendientes"];
    }
  } else {
    return ["No_Existe_Usuario"];
  }
}

function IdFindDocs(IdClient) {
  console.log(IdClient)
  let Rows = SheetConsolidado.getRange("F:F").createTextFinder(IdClient).ignoreDiacritics(true).matchEntireCell(true).findAll();
  if (Rows.length > 0) {
    let ArrayRequest = [];
    let CurrentStatus;
    for (let row of Rows) {
      CurrentStatus = SheetConsolidado.getRange("Y" + row.getRow()).getDisplayValue();
      if (CurrentStatus === "Pendiente Cargue Documental" || CurrentStatus === "Pendiente Corrección Documental" || CurrentStatus === "Pendiente Validación Documental") {
        let idRequest = SheetConsolidado.getRange("B" + row.getRow()).getDisplayValue();
        let addressRequest = SheetConsolidado.getRange("M" + row.getRow()).getDisplayValue();
        let typeBuilding = SheetConsolidado.getRange("L" + row.getRow()).getDisplayValue();
        let dataRequest = SheetConsolidado.getRange("A" + row.getRow() + ":AZ" + row.getRow()).getDisplayValues()[0];
        dataRequest = [7, 9, 11, 15, 16, 17, 19, 34, 35, 36, 37, 21, 23, 46].map(index => dataRequest[index]);
        console.log(dataRequest)
        let totalLength = addressRequest.length;
        let maxLength = 15;
        let stringVisible = 8;
        if (totalLength > maxLength) {
          addressRequest = addressRequest.slice(-maxLength); // Conservar solo los últimos 15 caracteres
          totalLength = addressRequest.length; // Actualizar la longitud total
        }
        if (totalLength <= stringVisible) {
          console.log(addressRequest);
        } else {
          let parteEnmascarada = '*'.repeat(totalLength - stringVisible);
          let parteVisible = addressRequest.slice(-stringVisible);
          addressRequest = parteEnmascarada + parteVisible;
        }
        ArrayRequest.push([idRequest, CurrentStatus, addressRequest, typeBuilding, dataRequest]);
      }
    }
    if (ArrayRequest.length > 0) {
      return ["Solicitudes_Pendientes", ArrayRequest];
    } else {
      return ["Sin_Solicitudes_Pendientes"];
    }
  } else {
    return ["No_Existe_Usuario"];
  }
}

function UpdateStatusSections(TypeBuildingLead, IdUniqueLead, StatusLanding) {
  Logger.log(TypeBuildingLead + " - " + IdUniqueLead + " - " + StatusLanding)
  let Rows = SheetConsolidado.getRange("B:B").createTextFinder(IdUniqueLead).ignoreDiacritics(true).matchEntireCell(true).findAll();
  for (let row of Rows) {
    Logger.log("")
    SheetConsolidado.getRange("Y" + row.getRow()).setValue(StatusLanding);
  }
}

function UpdateStatusUploadDocs(TypeBuildingLead, IdUniqueLead, StatusLanding) {
  let FolderFiles = "1e05FPKAfrRnqBbUpOF1JP9ostCg2TsjC";
  let PositionRow = SheetConsolidado.getRange("B:B").createTextFinder(IdUniqueLead).ignoreDiacritics(true).matchEntireCell(true).findAll()[0].getRow();
  let IdClient = SheetConsolidado.getRange("F" + PositionRow).getDisplayValue();
  let NewFolder = DriveApp.getFolderById(FolderFiles).createFolder(IdUniqueLead + " - " + IdClient);
  let NewFolderUrl = NewFolder.getUrl();
  let NewFolderId = NewFolder.getId();
  DriveApp.getFolderById(NewFolderId).createFolder("Documentos Corregidos");
  SheetConsolidado.getRange("AS" + PositionRow).setValue(NewFolderUrl);
  SheetConsolidado.getRange("Y" + PositionRow).setValue(StatusLanding);
}

function SaveFormUploadDocs(form) {
  let NewDate = Utilities.formatDate(new Date(), "America/Bogota", "dd/MM/yyyy HH:mm:ss");
  let PositionRow = SheetConsolidado.getRange("B:B").createTextFinder(form["IdUniqueLead"]).ignoreDiacritics(true).matchEntireCell(true).findAll()[0].getRow();
  let IdFolder = SheetConsolidado.getRange("AS" + PositionRow).getDisplayValue();
  if (IdFolder === "") {
    let IdClient = SheetConsolidado.getRange("F" + PositionRow).getDisplayValue();
    let newFolder = DriveApp.getFolderById(FolderFiles).createFolder(form["IdUniqueLead"] + " - " + IdClient).getUrl();
    SheetConsolidado.getRange("AS" + PositionRow).setValue(newFolder);
  }
  let TypeUser = SheetConsolidado.getRange("C" + PositionRow).getDisplayValue();
  IdFolder = IdFolder.toString().split("/")[5];
  let NewObject = new Object();
  let Assignment;
  if (TypeUser === "Propietario") {
    Assignment = "jeymmy.aristizabal@segurosbolivar.com";
  }
  SheetConsolidado.getRange("AI" + PositionRow).setValue(form["Name_Inquilino_Cotizacion"]);
  SheetConsolidado.getRange("AJ" + PositionRow).setValue(form["Id_Inquilino_Cotizacion"]);
  SheetConsolidado.getRange("AL" + PositionRow).setValue(form["Id_Estudio_Inquilino"]);
  SheetConsolidado.getRange("AM" + PositionRow).setValue(form["Tipo_Cuenta_Banco"]);
  SheetConsolidado.getRange("AN" + PositionRow).setValue(form["Number_Cuenta_Banco"]);
  SheetConsolidado.getRange("AP" + PositionRow).setValue(form["Name_Banco"]);
  SheetConsolidado.getRange("AQ" + PositionRow).setValue(form["Servicios_Seleccionados"]);
  SheetConsolidado.getRange("BC" + PositionRow).setValue(Assignment);
  if (form["Titular_Seleccionado"] === "Cuenta Propia") {
    let NameClient = SheetConsolidado.getRange("E" + PositionRow).getValue();
    SheetConsolidado.getRange("AO" + PositionRow).setValue(NameClient);
  } else {
    SheetConsolidado.getRange("AO" + PositionRow).setValue(form["Name_Titular_Cuenta"]);
  }
  if (form["TypeBuildingLead"] == "Persona natural") {
    let File1 = form["formFileCedula"];
    console.log(File1)
    let File2 = form["formFileCTL"];
    let File3 = form["formFileSARLAFT"];
    let RenameFile1 = "Cédula Cliente";
    let resource = {
      title: RenameFile1,
      parents: [{ id: IdFolder }]
    };
    let FileCedula = Drive.Files.insert(resource, File1, {
      convert: false
    });
    let idFileCedula = FileCedula.id;
    let RenameFile2 = "CTL";
    let resource2 = {
      title: RenameFile2,
      parents: [{ id: IdFolder }]
    };
    let FileCTL = Drive.Files.insert(resource2, File2, {
      convert: false
    });
    let idFileCTL = FileCTL.id;
    let RenameFile3 = "Formulario B-14";
    let resource3 = {
      title: RenameFile3,
      parents: [{ id: IdFolder }]
    };
    let FileSARLAFT = Drive.Files.insert(resource3, File3, {
      convert: false
    });
    let idFileSARLAFT = FileSARLAFT.id;
    NewObject.idCedula = idFileCedula
    NewObject.idCTL = idFileCTL
    NewObject.idSARLAFT = idFileSARLAFT
    NewObject = JSON.stringify(NewObject)
  } else {
    let File1 = form["formFileCedula"];
    let File2 = form["formFileCTL"];
    let File3 = form["formFileSARLAFT"];
    let File4 = form["formFileRUT"];
    let File5 = form["formFileCERTLEGAL"];
    let RenameFile1 = "Cédula Cliente";
    let resource = {
      title: RenameFile1,
      parents: [{ id: IdFolder }]
    };
    let FileCedula = Drive.Files.insert(resource, File1, {
      convert: false
    });
    let idFileCedula = FileCedula.id;
    let RenameFile2 = "CTL";
    let resource2 = {
      title: RenameFile2,
      parents: [{ id: IdFolder }]
    };
    let FileCTL = Drive.Files.insert(resource2, File2, {
      convert: false
    });
    let idFileCTL = FileCTL.id;
    let RenameFile3 = "Formulario B-14";
    let resource3 = {
      title: RenameFile3,
      parents: [{ id: IdFolder }]
    };
    let FileSARLAFT = Drive.Files.insert(resource3, File3, {
      convert: false
    });
    let idFileSARLAFT = FileSARLAFT.id;
    let RenameFile4 = "RUT";
    let resource4 = {
      title: RenameFile4,
      parents: [{ id: IdFolder }]
    };
    let FileRUT = Drive.Files.insert(resource4, File4, {
      convert: false
    });
    let idFileRUT = FileRUT.id;
    let RenameFile5 = "Certificado Existencia";
    let resource5 = {
      title: RenameFile5,
      parents: [{ id: IdFolder }]
    };
    let FileCERTLEGAL = Drive.Files.insert(resource5, File5, {
      convert: false
    });
    let idFileCERTLEGAL = FileCERTLEGAL.id;
    NewObject.idCedula = idFileCedula
    NewObject.idCTL = idFileCTL
    NewObject.idSARLAFT = idFileSARLAFT
    NewObject.idRUT = idFileRUT
    NewObject.idCERTLEGAL = idFileCERTLEGAL
    NewObject = JSON.stringify(NewObject)
  }
  SheetConsolidado.getRange("AT" + PositionRow).setValue(NewObject);
  SheetConsolidado.getRange("Y" + PositionRow).setValue("Pendiente Validación Documental");
  SheetConsolidado.getRange("AY" + PositionRow).setValue(NewDate);
  let RowsAutoTable = SheetAssignment2.getRange("A:A").createTextFinder(Assignment).ignoreDiacritics(true).matchEntireCell(true).findPrevious().getRow();
  let WebHookUser = SheetAssignment2.getRange("D" + RowsAutoTable).getDisplayValue();
  let NameClientValidation = SheetConsolidado.getRange("E" + PositionRow).getDisplayValue();
  let DateCargueDocs = SheetConsolidado.getRange("AY" + PositionRow).getDisplayValue();
  SendMssgUserDocs(NameClientValidation, DateCargueDocs, WebHookUser);
  return;
}

function CargarDocsCorregidos(form) {
  let NameFiles = form["length_Files_Correccion"].split(",");
  var Identificacion = form["Identificacion_Usuario_Correcion"];
  var rowRequest = SheetConsolidado.getRange("B:B").createTextFinder(Identificacion).ignoreDiacritics(true).matchEntireCell(true).findPrevious().getRow();
  let urlFolder = SheetConsolidado.getRange("AS" + rowRequest).getDisplayValue();
  let idsCurrentFiles = SheetConsolidado.getRange("AT" + rowRequest).getDisplayValue();
  let idFolder = urlFolder.split("/")[5];
  let ObjectDocs = JSON.parse(idsCurrentFiles);
  let lengthFiles = Object.keys(ObjectDocs).length;
  for (let i = 0; i < NameFiles.length; i++) {
    let Position = i + 1;
    let NameElementFile = "FileCorreccion" + Position;
    let ObjectFile = form[NameElementFile];
    let NameObject = NameFiles[i];
    console.log(NameObject)
    let NameFile = NameObject + " - Corregido";
    let MimeTypeFile = String(ObjectFile.name).split(".")[1].toUpperCase();
    let resource = {
      title: NameFile,
      mimeType: MimeTypeFile,
      parents: [{ id: idFolder }]
    };
    let idFile = Drive.Files.insert(resource, ObjectFile, {
      convert: false
    }).id;
    ObjectDocs[NameObject + ' Corregido'] = idFile;
  }
  SheetConsolidado.getRange("AT" + rowRequest).setValue(JSON.stringify(ObjectDocs));
  SheetConsolidado.getRange("Y" + rowRequest).setValue("Pendiente Validación Documental");
  SheetConsolidado.getRange("AZ" + rowRequest).setValue(new Date());
  let Assignment = SheetConsolidado.getRange("BC" + rowRequest).getDisplayValue();
  var RowsAutoTable = SheetAssignment2.getRange("A:A").createTextFinder(Assignment).ignoreDiacritics(true).matchEntireCell(true).findPrevious().getRow();
  let WebHookUser = SheetAssignment2.getRange("D" + RowsAutoTable).getDisplayValue();
  let NameClientValidation = SheetConsolidado.getRange("E" + rowRequest).getDisplayValue();
  let DateCargueDocs = SheetConsolidado.getRange("AZ" + rowRequest).getDisplayValue();
  SendMssgUserCorreccionDocs(NameClientValidation, DateCargueDocs, WebHookUser)
  return;
}

function CargarDocsCorregidosInmoBrokers(form) {
  let NameFiles = form["length_Files_Correccion2"].split(",");
  let idRequest = form["idRequest"];
  let rowRequest = SheetConsolidadoBrokers.getRange("C:C").createTextFinder(idRequest).findPrevious().getRow();
  let urlFolder = SheetConsolidadoBrokers.getRange("AY" + rowRequest).getDisplayValue();
  let idsCurrentFiles = SheetConsolidadoBrokers.getRange("AZ" + rowRequest).getDisplayValue();
  let idFolder = urlFolder.split("/")[5];
  let ObjectDocs = JSON.parse(idsCurrentFiles);
  let lengthFiles = Object.keys(ObjectDocs).length;
  for (let i = 0; i < NameFiles.length; i++) {
    let Position = i + 1;
    let NameElementFile = "FileCorreccion" + Position;
    let ObjectFile = form[NameElementFile];
    let NameObject = NameFiles[i];
    console.log(NameObject)
    let NameFile = NameObject + " - Corregido";
    let MimeTypeFile = String(ObjectFile.name).split(".")[1].toUpperCase();
    let resource = {
      title: NameFile,
      mimeType: MimeTypeFile,
      parents: [{ id: idFolder }]
    };
    let idFile = Drive.Files.insert(resource, ObjectFile, {
      convert: false
    }).id;
    if (i === 0) {
      ObjectDocs[lengthFiles] = {
        Tipo_Doc: NameObject + ' Corregido',
        IdFile: idFile
      }
    } else {
      ObjectDocs[lengthFiles + (Position - 1)] = {
        Tipo_Doc: NameObject + ' Corregido',
        IdFile: idFile
      }
    }
  }
  SheetConsolidadoBrokers.getRange("AZ" + rowRequest).setValue(JSON.stringify(ObjectDocs));
  SheetConsolidadoBrokers.getRange("BA" + rowRequest).setValue("Pendiente Validación Documental");
  return;
}

function ClienteAdquierePolizaLanding(TypeBuildingLead, IdRefClient) {
  let RowSolicitud = SheetConsolidado.getRange("B:B").createTextFinder(IdRefClient).ignoreDiacritics(true).matchEntireCell(true).findPrevious().getRow();
  let TipoUsuario = SheetConsolidado.getRange("C" + RowSolicitud).getDisplayValue();
  let UsuarioAsignado = SheetConsolidado.getRange("Z" + RowSolicitud).getDisplayValue();
  if (TipoUsuario === "Propietario" && UsuarioAsignado === "") {
    let DataRange = SheetAssignment.getRange("A2:B" + SheetAssignment.getLastRow()).getDisplayValues();
    DataRange = DataRange.sort((a, b) => a[1] - b[1]);
    let Assignment = DataRange[0][0];
    let RowsAutoTable = SheetAssignment.getRange("A:A").createTextFinder(Assignment).ignoreDiacritics(true).matchEntireCell(true).findPrevious().getRow();
    let RowsAutoTable2 = SheetAssignment2.getRange("A:A").createTextFinder(Assignment).ignoreDiacritics(true).matchEntireCell(true).findPrevious().getRow();
    let WebHookUser = SheetAssignment2.getRange("D" + RowsAutoTable2).getDisplayValue();
    let QAssignment = SheetAssignment.getRange("B" + RowsAutoTable).getValue() + 1;
    SheetAssignment.getRange("B" + RowsAutoTable).setValue(QAssignment);
    SheetConsolidado.getRange("Y" + RowSolicitud).setValue("Pendiente Seguimiento Inquilino");
    SheetConsolidado.getRange("Z" + RowSolicitud).setValue(Assignment);
    SheetConsolidado.getRange("AA" + RowSolicitud).setValue(0);
    let NameClient = SheetConsolidado.getRange("E" + RowSolicitud).getValue();
    let Value_Poliza_Month = SheetConsolidado.getRange("P" + RowSolicitud).getDisplayValue();
    let TimePoliza = SheetConsolidado.getRange("Q" + RowSolicitud).getDisplayValue();
    SendMssgUserAdquirir(NameClient, Value_Poliza_Month, TimePoliza, WebHookUser)
  } else {
    SheetConsolidado.getRange("Y" + RowSolicitud).setValue("Pendiente Seguimiento Inquilino");
    SheetConsolidado.getRange("AA" + RowSolicitud).setValue(0);
  }
}

function FindBrokerData(IdBroker) {
  try {
    let RowData = SheetDataBrokers.getRange("A:A").createTextFinder(IdBroker).matchEntireCell(true).ignoreDiacritics(true).findPrevious().getRow();
    let NameBroker = SheetDataBrokers.getRange("B" + RowData).getDisplayValue();
    let NameExecutive = SheetDataBrokers.getRange("E" + RowData).getDisplayValue();
    let MailBroker = SheetDataBrokers.getRange("D" + RowData).getDisplayValue();
    return ["Broker Autorizado", NameBroker, NameExecutive, IdBroker, MailBroker];
  }
  catch (e) {
    Logger.log(e);
    return ["No existe"];
  }
}

function FindInmobiliaria(IdPoliza) {
  try {
    let RowData = SheetDataInmo.getRange("B:B").createTextFinder(IdPoliza).matchEntireCell(true).ignoreDiacritics(true).findPrevious().getRow();
    let NameInmo = SheetDataInmo.getRange("C" + RowData).getDisplayValue();
    let MailInmoActive = SheetDataInmo.getRange("E" + RowData).getDisplayValue();
    return ["Inmobiliaria Autorizada", NameInmo, IdPoliza, MailInmoActive];
  }
  catch (e) {
    Logger.log(e);
    return ["No existe"];
  }
}

function FindIdRenovaciones() {
  let IdClient = "1023018112";
  let SheetHistoricoPolizas = SpreadsheetApp.openById("1fDj0oWb0miBkX8TxMUym_ZKVH8PCdzXMD0q-NhUjSdQ").getSheetByName("Histórico");
  let ColumnsData = ["C", "D", "H", "L", "M", "N", "P", "S", "T", "U", "V"];
  let ArrayData = [];
  let ArrayFilter = [];
  try {
    let RowHistorico = SheetHistoricoPolizas.getRange("F:F").createTextFinder(IdClient).ignoreDiacritics(true).matchEntireCell(true).findAll();
    for (let row of RowHistorico) {
      const rowNumber = row.getRow();
      const DataRow = ColumnsData.map(column => {
        return SheetHistoricoPolizas.getRange(column + rowNumber).getDisplayValue()
      });
      ArrayData.push(DataRow);
    }
    console.log(RowHistorico[0])
    ArrayFilter = ArrayData.filter(function (ArrayData) {
      return ArrayData[10] === "Pendiente";
    });
    if (ArrayFilter.length > 0) {
      return ["Existe Renovación", ArrayData];
    } else {
      return ["No Existe Renovación"];
    }
  } catch (e) {
    Logger.log(e);
    return ["No Existe Renovación"];
  }
}

// function FindOwnerRenovacion(IdOwner = "1023018112") {
//   let SheetHistoricoPolizas = SpreadsheetApp.openById("1fDj0oWb0miBkX8TxMUym_ZKVH8PCdzXMD0q-NhUjSdQ").getSheetByName("Histórico");
//   let ColumnsData = ["S", "T"];
//   let ArrayData = [];
//   let ArrayFilter = [];
//   try {
//     let RowHistorico = SheetHistoricoPolizas.getRange("F2:F").createTextFinder(IdOwner).ignoreDiacritics(true).matchEntireCell(true).findPrevious().getRow();
//     const DataRow = ColumnsData.map(column => {
//       return SheetHistoricoPolizas.getRange(column + RowHistorico).getDisplayValue();
//     });
//     ArrayData.push(DataRow);
//     let Phone = ArrayData[0][0];
//     let Email = ArrayData[0][1];
//     // let CodeOTP = generateAndStoreOTP();
//     // SendWppOTPAutenticate(Phone, CodeOTP,)
//     return ["Existe Renovación", Phone, Email];
//   } catch (e) {
//     Logger.log(e);
//     return ["No Existe Renovación"];
//   }
// }

// const sheetRenovations = SpreadsheetApp.openById("1wxqoUCggSYXE0vOUHdgLnwDYfBnlATeyfTZ8CgQQEY4").getSheetByName("Renovations")

// function FindOwnerRenovacion(IdOwner = "1023018112") {
//   let data = sheetRenovations.getRange("A2:G" + sheetRenovations.getLastRow()).getValues()
//   let result = []
//   data.forEach(row => {
//     try {

//       let leadData = JSON.parse(row[1])
//       let estadoGestion = row[4]
//       if (String(leadData.documento).trim() === String(IdOwner).trim()&&
//         estadoGestion.toLowerCase() === "pendiente renovacion") {
//         result.push(leadData);
//       }
//     } catch (e) {
//       Logger.log("Error al parsear fila: " + e);
//     }
//   })
//   if (result.length === 0) {
//     console.log("No Existe Renovación")
//     return ["No existen registros para la cédula " + IdOwner];
//   }
//   console.log(result)
//   return ["Existe Renovación",result];
// }

// function FindBrokerInmobiRenovacion(IdClient = "19386253"){
//     let data = sheetRenovations.getRange("A2:G" + sheetRenovations.getLastRow()).getValues()
//   let result = []
//   data.forEach(row => {
//     try {

//       let leadData = JSON.parse(row[1])
//       let estadoGestion = row[4]
//       if (String(leadData.IdBrIn).trim() === String(IdClient).trim()&&
//         estadoGestion.toLowerCase() === "pendiente renovacion") {
//         result.push(leadData);
//       }
//     } catch (e) {
//       Logger.log("Error al parsear fila: " + e);
//     }
//   })
//   if (result.length === 0) {
//     console.log("No Existe Renovación")
//     return ["No existen registros para la cédula " + IdClient];
//   }
//   console.log(result)
//   return ["Existe Renovación",result];
// }

// function generateAndStoreOTP() {
//   const CodeOTP = Math.floor(100000 + Math.random() * 900000).toString();
//   const encryptedOTP = EncryptOTP256(CodeOTP);
//   const cache = CacheService.getUserCache();
//   cache.put(encryptedOTP, encryptedOTP, 15);
//   return CodeOTP;
// }

// function validateOTP(userOTP) {
//   const encryptedUserOTP = EncryptOTP256(userOTP);
//   const cache = CacheService.getUserCache();
//   const storedEncryptedOTP = cache.get(encryptedUserOTP);
//   if (storedEncryptedOTP && storedEncryptedOTP === encryptedUserOTP) {
//     Logger.log("OTP válido");
//     return true;
//   } else {
//     Logger.log("OTP no válido o expirado");
//     return false;
//   }
// }

// function EncryptOTP256(str) {
//   const rawHash = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, str);
//   const hash = rawHash.map(function (byte) {
//     return (byte + 256).toString(16).slice(-2);
//   }).join('');
//   return hash;
// }

/* ========================================
   RENOVACIONES - BACKEND (Google Apps Script)
   ======================================== */

const sheetRenovations = SpreadsheetApp.openById("1wxqoUCggSYXE0vOUHdgLnwDYfBnlATeyfTZ8CgQQEY4").getSheetByName("Renovations");

// ========================================
// GENERAR Y ENVIAR OTP
// ========================================
function generarYEnviarOTP(tipo, identificacion) {
  try {
    // Buscar usuario en base de datos según tipo
    let datosUsuario = buscarUsuarioPorId(tipo, identificacion);

    if (!datosUsuario) {
      return {
        success: false,
        message: "No se encontró un usuario registrado con esa identificación"
      };
    }

    // Generar código OTP
    const codigoOTP = Math.floor(100000 + Math.random() * 900000).toString();

    // Encriptar y guardar en caché (15 minutos)
    const encryptedOTP = EncryptOTP256(codigoOTP);
    const cache = CacheService.getUserCache();
    cache.put(encryptedOTP, encryptedOTP, 900); // 15 minutos

    // Enviar OTP por email/SMS
    const emailEnviado = enviarOTPPorEmail(datosUsuario.email, codigoOTP, datosUsuario.nombre);

    if (emailEnviado) {
      return {
        success: true,
        message: "Código OTP enviado exitosamente"
      };
    } else {
      return {
        success: false,
        message: "Error al enviar el código OTP"
      };
    }

  } catch (error) {
    Logger.log("Error en generarYEnviarOTP: " + error);
    return {
      success: false,
      message: "Error del sistema: " + error.toString()
    };
  }
}

// ========================================
// VALIDAR OTP
// ========================================
function validarOTP(codigoIngresado) {
  try {
    const encryptedUserOTP = EncryptOTP256(codigoIngresado);
    const cache = CacheService.getUserCache();
    const storedEncryptedOTP = cache.get(encryptedUserOTP);

    if (storedEncryptedOTP && storedEncryptedOTP === encryptedUserOTP) {
      Logger.log("OTP válido");
      // Eliminar OTP del caché después de validación exitosa
      cache.remove(encryptedUserOTP);
      return { valid: true };
    } else {
      Logger.log("OTP no válido o expirado");
      return { valid: false };
    }
  } catch (error) {
    Logger.log("Error en validarOTP: " + error);
    return { valid: false };
  }
}

// ========================================
// ENCRIPTAR OTP CON SHA-256
// ========================================
function EncryptOTP256(str) {
  const rawHash = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, str);
  const hash = rawHash.map(function (byte) {
    return (byte + 256).toString(16).slice(-2);
  }).join('');
  return hash;
}

// ========================================
// BUSCAR PROPIETARIO PARA RENOVACIÓN
// ========================================
function FindOwnerRenovacion(idOwner) {
  try {
    let data = sheetRenovations.getRange("A2:G" + sheetRenovations.getLastRow()).getValues();
    let result = [];

    data.forEach(row => {
      try {
        let leadData = JSON.parse(row[1]);
        let estadoGestion = row[4];

        if (String(leadData.documento).trim() === String(idOwner).trim() &&
          estadoGestion.toLowerCase() === "pendiente renovacion") {
          result.push(leadData);
        }
      } catch (e) {
        Logger.log("Error al parsear fila: " + e);
      }
    });

    if (result.length === 0) {
      Logger.log("No Existe Renovación para: " + idOwner);
      return ["No Existe Renovación"];
    }

    Logger.log("Pólizas encontradas: " + result.length);
    return ["Existe Renovación", result];

  } catch (error) {
    Logger.log("Error en FindOwnerRenovacion: " + error);
    throw new Error("Error al buscar renovaciones: " + error.toString());
  }
}

// ========================================
// BUSCAR BROKER PARA RENOVACIÓN
// ========================================
function FindBrokerRenovacion(idBroker) {
  try {
    let data = sheetRenovations.getRange("A2:G" + sheetRenovations.getLastRow()).getValues();
    let result = [];

    data.forEach(row => {
      try {
        let leadData = JSON.parse(row[1]);
        let estadoGestion = row[4];

        // Buscar por IdBrIn (ID del Broker/Inmobiliaria)
        if (String(leadData.IdBrIn).trim() === String(idBroker).trim() &&
          estadoGestion.toLowerCase() === "pendiente renovacion") {
          result.push(leadData);
        }
      } catch (e) {
        Logger.log("Error al parsear fila: " + e);
      }
    });

    if (result.length === 0) {
      Logger.log("No Existe Renovación para broker: " + idBroker);
      return ["No Existe Renovación"];
    }

    Logger.log("Pólizas encontradas para broker: " + result.length);
    return ["Existe Renovación", result];

  } catch (error) {
    Logger.log("Error en FindBrokerRenovacion: " + error);
    throw new Error("Error al buscar renovaciones: " + error.toString());
  }
}

// ========================================
// BUSCAR INMOBILIARIA PARA RENOVACIÓN
// ========================================
function FindInmobiliariaRenovacion(idInmobiliaria) {
  try {
    let data = sheetRenovations.getRange("A2:G" + sheetRenovations.getLastRow()).getValues();
    let result = [];

    data.forEach(row => {
      try {
        let leadData = JSON.parse(row[1]);
        let estadoGestion = row[4];

        // Buscar por IdBrIn cuando el segmento es INMOBILIARIA
        if (String(leadData.IdBrIn).trim() === String(idInmobiliaria).trim() &&
          estadoGestion.toLowerCase() === "pendiente renovacion" &&
          leadData.segmento && leadData.segmento.toUpperCase() === "INMOBILIARIA") {
          result.push(leadData);
        }
      } catch (e) {
        Logger.log("Error al parsear fila: " + e);
      }
    });

    if (result.length === 0) {
      Logger.log("No Existe Renovación para inmobiliaria: " + idInmobiliaria);
      return ["No Existe Renovación"];
    }

    Logger.log("Pólizas encontradas para inmobiliaria: " + result.length);
    return ["Existe Renovación", result];

  } catch (error) {
    Logger.log("Error en FindInmobiliariaRenovacion: " + error);
    throw new Error("Error al buscar renovaciones: " + error.toString());
  }
}

// ========================================
// GUARDAR RENOVACIÓN EN BASE DE DATOS
// ========================================
function guardarRenovacion(datosRenovacion, documentos) {
  console.log('Iniciando guardarRenovacion con datos:', datosRenovacion);
  console.log('Documentos:', documentos);

  try {
    // Validaciones iniciales
    if (!datosRenovacion || !datosRenovacion.polizaAnterior) {
      return { success: false, message: "Datos de renovación incompletos: falta polizaAnterior" };
    }

    const sheet = SpreadsheetApp.openById("1wxqoUCggSYXE0vOUHdgLnwDYfBnlATeyfTZ8CgQQEY4").getSheetByName("Renovations");
    if (!sheet) {
      return { success: false, message: "No se pudo acceder a la hoja de renovaciones" };
    }

    const data = sheet.getRange("A2:G" + sheet.getLastRow()).getValues();

    let fila = data.findIndex(r => {
      try {
        const parsed = JSON.parse(r[1]);
        return parsed.poliza == datosRenovacion.polizaAnterior;
      } catch (e) {
        Logger.log("Error parseando fila: " + e);
        return false;
      }
    });

    if (fila === -1) {
      return { success: false, message: "No se encontró la póliza anterior: " + datosRenovacion.polizaAnterior };
    }

    fila += 2; // Ajustar por el offset de A2

    const valorF = sheet.getRange(fila, 6).getValue();

    // Procesar documentos si existen
    let urls = [];
    if (documentos && documentos.length > 0) {
      urls = guardarDocumentosEnDrive(documentos, datosRenovacion.polizaAnterior);
    }

    // Crear objeto con los nuevos datos
    const nuevosDatos = {
      tipoDocumento: datosRenovacion.tipoDocumento || '',
      documento: datosRenovacion.documento || '',
      asegurado: datosRenovacion.asegurado || '',
      email: datosRenovacion.email || '',
      celular: datosRenovacion.celular || '',
      direccionRiesgo: datosRenovacion.direccionRiesgo || '',
      destinoInmueble: datosRenovacion.destinoInmueble || '',
      poliza: datosRenovacion.poliza || '',
      canonFinal: datosRenovacion.canonFinal || 0,
      admonFinal: datosRenovacion.admonFinal || 0,
      valorAsegSepFinal: datosRenovacion.valorAsegSepFinal || 0,
      valorAsegDyfFinal: datosRenovacion.valorAsegDyfFinal || 0,
      vigencia: datosRenovacion.vigencia || '',
      vencimiento: datosRenovacion.vencimiento || '',
      sarlaftEstado: datosRenovacion.sarlaftEstado || '',
      sarlaftFecha: datosRenovacion.sarlaftFecha || '',
      tipoRenovacion: datosRenovacion.tipoRenovacion || 'nueva',
      mesesVigenciaNuevo: datosRenovacion.mesesVigenciaNuevo || 12,
      fechaInicioNuevo: datosRenovacion.fechaInicioNuevo || '',
      cotizacionTotal: datosRenovacion.cotizacionTotal || 0,
      pazSalvo: datosRenovacion.pazSalvo || '',
      mismoInquilino: datosRenovacion.mismoInquilino || '',
      estadoInmueble: datosRenovacion.estadoInmueble || '',
      comentarios: datosRenovacion.comentarios || '',
      nombreActualizado: datosRenovacion.nombreActualizado || '',
      emailActualizado: datosRenovacion.emailActualizado || '',
      telefonoActualizado: datosRenovacion.telefonoActualizado || '',
      celularActualizado: datosRenovacion.celularActualizado || '',
      direccionActualizada: datosRenovacion.direccionActualizada || '',
      ciudadActualizada: datosRenovacion.ciudadActualizada || '',
      departamentoActualizado: datosRenovacion.departamentoActualizado || '',
      polizaAnterior: datosRenovacion.polizaAnterior,
      fechaRegistro: new Date().toISOString(),
      documentos: urls
    };

    let objFinal;

    // Si NO hay datos previos en columna F, guardar objeto completo
    if (!valorF || valorF.toString().trim() === "") {
      objFinal = nuevosDatos;
    } else {
      // Si HAY datos previos, parsear y fusionar
      try {
        const objetoExistente = JSON.parse(valorF);

        // Fusionar: mantener valores existentes, agregar solo los faltantes
        objFinal = { ...objetoExistente };

        // Agregar solo campos que NO existen o están vacíos/null/undefined
        for (let campo in nuevosDatos) {
          if (nuevosDatos.hasOwnProperty(campo)) {
            // Solo agregar si el campo no existe o está vacío en el objeto existente
            if (objFinal[campo] === undefined ||
                objFinal[campo] === null ||
                objFinal[campo] === "") {
              objFinal[campo] = nuevosDatos[campo];
            }
          }
        }

        // Caso especial para documentos: agregar nuevos documentos al array existente
        if (urls.length > 0) {
          if (objFinal.documentos && Array.isArray(objFinal.documentos)) {
            objFinal.documentos = [...objFinal.documentos, ...urls];
          } else {
            objFinal.documentos = urls;
          }
        }

      } catch (parseError) {
        Logger.log("Error parseando datos existentes: " + parseError);
        // Si hay error al parsear, usar objeto nuevo completo
        objFinal = nuevosDatos;
      }
    }

    // Guardar objeto final en columna F
    sheet.getRange(fila, 6).setValue(JSON.stringify(objFinal));
    sheet.getRange(fila, 5).setValue("Autogestion OK");

    // Enviar email de confirmación
    try {
      enviarEmailConfirmacionRenovacion(datosRenovacion);
    } catch (emailError) {
      Logger.log("Error enviando email de confirmación: " + emailError);
      // No fallar la renovación por error de email
    }

    return { success: true, message: "Renovación procesada exitosamente" };

  } catch (error) {
    Logger.log("Error general en guardarRenovacion: " + error);
    return { success: false, message: "Error interno del servidor: " + error.toString() };
  }
}

// ========================================
// GUARDAR DOCUMENTOS EN GOOGLE DRIVE
// ========================================
function guardarDocumentosEnDrive(documentos, numeroPoliza) {
  try {
    // ⚠️ CONFIGURAR: Reemplazar con el ID real de la carpeta raíz de renovaciones
    const FOLDER_ID_RENOVACIONES = "TU_ID_CARPETA_RENOVACIONES";

    // Si no hay ID configurado, no procesar documentos
    if (FOLDER_ID_RENOVACIONES === "TU_ID_CARPETA_RENOVACIONES") {
      Logger.log("Advertencia: ID de carpeta de renovaciones no configurado");
      return [];
    }

    // Crear carpeta para la póliza si no existe
    const carpetaRaiz = DriveApp.getFolderById(FOLDER_ID_RENOVACIONES);
    const nombreCarpeta = "Renovacion_" + numeroPoliza;

    let carpetaPoliza;
    const carpetas = carpetaRaiz.getFoldersByName(nombreCarpeta);

    if (carpetas.hasNext()) {
      carpetaPoliza = carpetas.next();
    } else {
      carpetaPoliza = carpetaRaiz.createFolder(nombreCarpeta);
    }

    // Guardar cada documento
    let urls = [];

    documentos.forEach((doc, index) => {
      try {
        const blob = Utilities.newBlob(Utilities.base64Decode(doc.contenido), doc.tipo, doc.nombre);
        const archivo = carpetaPoliza.createFile(blob);
        urls.push(archivo.getUrl());
      } catch (docError) {
        Logger.log("Error procesando documento " + doc.nombre + ": " + docError);
      }
    });

    return urls;

  } catch (error) {
    Logger.log("Error en guardarDocumentosEnDrive: " + error);
    return [];
  }
}

// ========================================
// ENVIAR OTP POR EMAIL
// ========================================
function enviarOTPPorEmail(email, codigo, nombre) {
  try {
    const asunto = "🔐 Código de Verificación - Renovación de Póliza";
    const cuerpo = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #152440; color: white; padding: 20px; text-align: center;">
          <h2>Código de Verificación</h2>
        </div>
        <div style="padding: 30px; background-color: #f8f9fa;">
          <p>Hola <strong>${nombre}</strong>,</p>
          <p>Has solicitado renovar una póliza. Tu código de verificación es:</p>
          <div style="background-color: #F3525A; color: white; font-size: 32px; font-weight: bold; text-align: center; padding: 20px; margin: 20px 0; border-radius: 10px;">
            ${codigo}
          </div>
          <p><strong>Este código expira en 15 minutos.</strong></p>
          <p>Si no solicitaste este código, por favor ignora este mensaje.</p>
          <hr>
          <p style="font-size: 12px; color: #666;">Este es un mensaje automático, por favor no responder.</p>
        </div>
      </div>
    `;

    MailApp.sendEmail({
      to: email,
      subject: asunto,
      htmlBody: cuerpo
    });

    return true;
  } catch (error) {
    Logger.log("Error al enviar OTP por email: " + error);
    return false;
  }
}

// ========================================
// ENVIAR EMAIL DE CONFIRMACIÓN
// ========================================


function enviarEmailConfirmacionRenovacion(datos) {
  try {
    const asunto = "✅ Solicitud de Renovación Recibida - Póliza " + datos.polizaAnterior;
    const cuerpo = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #28a745; color: white; padding: 20px; text-align: center;">
          <h2>✅ Solicitud de Renovación Recibida</h2>
        </div>
        <div style="padding: 30px; background-color: #f8f9fa;">
          <p>Estimado/a <strong>${datos.asegurado}</strong>,</p>
          <p>Hemos recibido su solicitud de renovación de póliza con los siguientes datos:</p>
          
          <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
            <tr style="background-color: #152440; color: white;">
              <td style="padding: 10px;"><strong>Póliza Anterior:</strong></td>
              <td style="padding: 10px;">${datos.polizaAnterior}</td>
            </tr>
            <tr>
              <td style="padding: 10px; background-color: #e9ecef;"><strong>Dirección:</strong></td>
              <td style="padding: 10px; background-color: #e9ecef;">${datos.direccion}</td>
            </tr>
            <tr>
              <td style="padding: 10px;"><strong>Nuevo Canon:</strong></td>
              <td style="padding: 10px;">$${datos.nuevoCanon.toLocaleString('es-CO')}</td>
            </tr>
            <tr>
              <td style="padding: 10px; background-color: #e9ecef;"><strong>Vigencia:</strong></td>
              <td style="padding: 10px; background-color: #e9ecef;">${datos.mesesVigencia} meses</td>
            </tr>
            <tr>
              <td style="padding: 10px;"><strong>Valor Estimado:</strong></td>
              <td style="padding: 10px; font-weight: bold; color: #28a745;">$${datos.cotizacionTotal.toLocaleString('es-CO')}</td>
            </tr>
          </table>
          
          <p>Nuestro equipo revisará la información y se pondrá en contacto con usted en las próximas 24-48 horas.</p>
          <p><strong>Importante:</strong> Este valor es una cotización estimada. El valor final puede variar.</p>
          
          <hr>
          <p style="font-size: 12px; color: #666;">
            Si tiene alguna pregunta, puede contactarnos al correo desarrollocrmlibertador@ellibertador.co
          </p>
        </div>
      </div>
    `;

    MailApp.sendEmail({
      to: datos.email,
      subject: asunto,
      htmlBody: cuerpo
    });

    return true;
  } catch (error) {
    Logger.log("Error al enviar email de confirmación: " + error);
    return false;
  }
}

// ========================================
// ACTUALIZAR SARLAFT
// ========================================
function actualizarSarlaft(documento) {
  try {
    // Aquí implementarías la lógica para actualizar SARLAFT
    // Esto depende de tu integración con el sistema SARLAFT

    // Por ahora, simulamos una actualización exitosa
    Logger.log("Actualizando SARLAFT para documento: " + documento);

    // Buscar y actualizar en la hoja
    let data = sheetRenovations.getRange("A2:G" + sheetRenovations.getLastRow()).getValues();

    for (let i = 0; i < data.length; i++) {
      try {
        let leadData = JSON.parse(data[i][1]);

        if (String(leadData.documento) === String(documento)) {
          leadData.sarlaft = "VIGENTE";
          leadData.fechaUltimoSarlaft = new Date().toISOString();

          sheetRenovations.getRange(i + 2, 2).setValue(JSON.stringify(leadData));
        }
      } catch (e) {
        Logger.log("Error al actualizar SARLAFT: " + e);
      }
    }

    return {
      success: true,
      message: "SARLAFT actualizado exitosamente"
    };

  } catch (error) {
    Logger.log("Error en actualizarSarlaft: " + error);
    return {
      success: false,
      message: "Error al actualizar SARLAFT: " + error.toString()
    };
  }
}

// ========================================
// FUNCIÓN AUXILIAR: BUSCAR USUARIO
// ========================================
function buscarUsuarioPorId(tipo = "propietario", identificacion = "1023018112") {
  try {
    let data = sheetRenovations.getRange("A2:G" + sheetRenovations.getLastRow()).getValues();

    for (let i = 0; i < data.length; i++) {
      try {
        let leadData = JSON.parse(data[i][1]);

        if (tipo === "propietario" && String(leadData.documento) === String(identificacion)) {
          return {
            email: leadData.email,
            nombre: leadData.asegurado,
            celular: leadData.celular
          };
        } else if ((tipo === "broker" || tipo === "inmobiliaria") && String(leadData.IdBrIn) === String(identificacion)) {
          return {
            email: leadData.EmailBrIn,
            nombre: leadData.NombreBrIn,
            celular: ""
          };
        }
      } catch (e) {
        Logger.log("Error al buscar usuario: " + e);
      }
    }

    return null;
  } catch (error) {
    Logger.log("Error en buscarUsuarioPorId: " + error);
    return null;
  }
}


function SendWppOTPAutenticate(PhoneClient, NameClient, OTPNumber) {
  const myHeaders = {
    "Content-Type": "application/json",
    "Authorization": "Basic THVpc2FfU2FudG9zX01rdDpCb2xpMjAyMnZhci4="
  }
  const raw = JSON.stringify({
    "from": "573144352014",
    "to": "573223616683",
    "messageId": "a28dd97c-1ffb-4fcf-99f1-0b557ed381da",
    "content": {
      "text": "Hola"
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

  let Response = UrlFetchApp.fetch("https://qgmx9r.api.infobip.com/whatsapp/1/message/text", requestOptions);
  Logger.log(Response);
}

function RemovePrimaServicios(IdRefClient) {
  let RowRemove = SheetConsolidado.getRange("B:B").createTextFinder(IdRefClient).ignoreDiacritics(true).matchEntireCell(true).findPrevious().getRow();
  let ValuePoliza = SheetConsolidado.getRange("T" + RowRemove).getValue();
  let ValuePolizaDanos = SheetConsolidado.getRange("X" + RowRemove).getValue();
  SheetConsolidado.getRange("U" + RowRemove).clearContent();
  SheetConsolidado.getRange("V" + RowRemove).clearContent();
  return [ValuePoliza, ValuePolizaDanos];
}

function RemovePrimaDanosFaltantes(IdRefClient) {
  let RowRemove = SheetConsolidado.getRange("B:B").createTextFinder(IdRefClient).ignoreDiacritics(true).matchEntireCell(true).findPrevious().getRow();
  let ValuePoliza = SheetConsolidado.getRange("T" + RowRemove).getValue();
  let ValuePolizaServicios = SheetConsolidado.getRange("U" + RowRemove).getValue();
  SheetConsolidado.getRange("W" + RowRemove).clearContent();
  SheetConsolidado.getRange("X" + RowRemove).clearContent();
  return [ValuePoliza, ValuePolizaServicios];
}

function SendMssgUserAdquirir(NameClient, Value_Poliza_Month, TimePoliza, WebHookUser) {
  Logger.log(NameClient + " - " + Value_Poliza_Month);
  let UrlWebhook = WebHookUser;
  let message = {
    "cards": [
      {
        "header": {
          "title": "¡Cliente Desea Adquirir Póliza!",
          "imageUrl": "https://cdn-icons-png.flaticon.com/512/12210/12210154.png",
          "imageStyle": "IMAGE"
        },
        "sections": [
          {
            "widgets": [
              {
                "textParagraph": {
                  "text": "Se te ha asignado un nuevo lead a tu bandeja de seguimiento, este cliente tiene un interés genuino y desea adquirir póliza."
                }
              }
            ]
          },
          {
            "header": "Detalles",
            "widgets": [
              {
                "keyValue": {
                  "topLabel": "Nombre Cliente",
                  "contentMultiline": true,
                  "content": NameClient,
                  "icon": "PERSON",
                }
              },
              {
                "keyValue": {
                  "topLabel": "Total Póliza Mensual",
                  "content": Value_Poliza_Month,
                  "icon": "DOLLAR"
                }
              },
              {
                "keyValue": {
                  "topLabel": "Vigencia Póliza",
                  "content": TimePoliza,
                  "icon": "INVITE"
                }
              }
            ]
          },
          {
            "widgets": [
              {
                "keyValue": {
                  "content": "<br/>",
                  "contentMultiline": true,
                  "iconUrl": "https://e7.pngegg.com/pngimages/714/635/png-clipart-logo-internet-brand-organization-graphics-crm-icon-blue-text-thumbnail.png",
                  "button": {
                    "textButton": {
                      "text": "Gestionar en CRM",
                      "onClick": {
                        "openLink": {
                          "url": "https://script.google.com/a/macros/serviciosbolivar.com/s/AKfycbxDdE3QOzZ2m8UykkCdnghcycIbbWyXfXCAM_ZQ-1ZyRADFU8ms9Qy4vWEOiUG-jDZ4/exec"
                        }
                      }
                    }
                  }
                }
              }
            ]
          }
        ]
      }
    ]
  };

  //Opciones de envío HTTP
  let opciones = {
    method: "POST",
    payload: JSON.stringify(message),
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    contentType: 'application/json',
    followRedirects: true,
    muteHttpExceptions: true
  };

  //Envía el mansaje a la url especificada con las opciones HTTP creadas
  let respuesta = UrlFetchApp.fetch(UrlWebhook, opciones);
  console.info(respuesta.getContentText());
}

function SendMssgUserDocs(NameClientValidation, DateCargueDocs, WebHookUser) {
  Logger.log(NameClientValidation + " - " + DateCargueDocs);
  let UrlWebhook = WebHookUser;
  let message = {
    "cards": [
      {
        "header": {
          "title": "¡Validación de Documentos!",
          "imageUrl": "https://cdn-icons-png.flaticon.com/512/12210/12210154.png",
          "imageStyle": "IMAGE"
        },
        "sections": [
          {
            "widgets": [
              {
                "textParagraph": {
                  "text": "El siguiente cliente ha cargado los documentos y se te han asignado en el CRM, puedes inciar con la validación."
                }
              }
            ]
          },
          {
            "header": "Detalles",
            "widgets": [
              {
                "keyValue": {
                  "topLabel": "Nombre Cliente",
                  "contentMultiline": true,
                  "content": NameClientValidation,
                  "icon": "PERSON",
                }
              },
              {
                "keyValue": {
                  "topLabel": "Fecha Cargue Docs",
                  "content": DateCargueDocs,
                  "icon": "INVITE"
                }
              }
            ]
          },
          {
            "widgets": [
              {
                "keyValue": {
                  "content": "<br/>",
                  "contentMultiline": true,
                  "iconUrl": "https://e7.pngegg.com/pngimages/714/635/png-clipart-logo-internet-brand-organization-graphics-crm-icon-blue-text-thumbnail.png",
                  "button": {
                    "textButton": {
                      "text": "Gestionar en CRM",
                      "onClick": {
                        "openLink": {
                          "url": "https://script.google.com/a/macros/segurosbolivar.com/s/AKfycbxFS61f9WBmbrHnCgXoCUgIfSqvahtTWqMveOzeL9k1n70Y42vVedDg5jUDFetYIYIn/exec"
                        }
                      }
                    }
                  }
                }
              }
            ]
          }
        ]
      }
    ]
  };
  let opciones = {
    method: "POST",
    payload: JSON.stringify(message),
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    contentType: 'application/json',
    followRedirects: true,
    muteHttpExceptions: true
  };
  let respuesta = UrlFetchApp.fetch(UrlWebhook, opciones);
  console.info(respuesta.getContentText());
}

function SendMssgUserCorreccionDocs(NameClientValidation, DateCargueDocs, WebHookUser) {
  Logger.log(NameClientValidation + " - " + DateCargueDocs);
  let UrlWebhook = WebHookUser;
  let message = {
    "cards": [
      {
        "header": {
          "title": "¡Validación Corrección de Documentos!",
          "imageUrl": "https://cdn-icons-png.flaticon.com/512/12210/12210154.png",
          "imageStyle": "IMAGE"
        },
        "sections": [
          {
            "widgets": [
              {
                "textParagraph": {
                  "text": "El siguiente cliente ha cargado los documentos corregidos, puedes inciar con la validación desde el CRM."
                }
              }
            ]
          },
          {
            "header": "Detalles",
            "widgets": [
              {
                "keyValue": {
                  "topLabel": "Nombre Cliente",
                  "contentMultiline": true,
                  "content": NameClientValidation,
                  "icon": "PERSON",
                }
              },
              {
                "keyValue": {
                  "topLabel": "Fecha Cargue Docs",
                  "content": DateCargueDocs,
                  "icon": "INVITE"
                }
              }
            ]
          },
          {
            "widgets": [
              {
                "keyValue": {
                  "content": "<br/>",
                  "contentMultiline": true,
                  "iconUrl": "https://e7.pngegg.com/pngimages/714/635/png-clipart-logo-internet-brand-organization-graphics-crm-icon-blue-text-thumbnail.png",
                  "button": {
                    "textButton": {
                      "text": "Gestionar en CRM",
                      "onClick": {
                        "openLink": {
                          "url": "https://script.google.com/a/macros/segurosbolivar.com/s/AKfycbxFS61f9WBmbrHnCgXoCUgIfSqvahtTWqMveOzeL9k1n70Y42vVedDg5jUDFetYIYIn/exec"
                        }
                      }
                    }
                  }
                }
              }
            ]
          }
        ]
      }
    ]
  };
  let options = {
    method: "POST",
    payload: JSON.stringify(message),
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    contentType: 'application/json',
    followRedirects: true,
    muteHttpExceptions: true
  };
  let response = UrlFetchApp.fetch(UrlWebhook, options);
  return response.getContentText();
}

function ExtractInfoCTL(File) {
  let FileExtract;
  if (File.length > 0) {
    for (var i = 0; i < File.length; i++) {
      let file = File[i];
      let decodedData = Utilities.base64Decode(file.blob); // Decodificar la cadena base64
      FileExtract = Utilities.newBlob(decodedData, 'application/octet-stream', file.fileName);
    }
  }
  let ResponseModel = ModelExtractDataCTL(FileExtract);
  console.log(ResponseModel)
  SheetModelRequest.getSheetByName("response_Success").appendRow([new Date(), JSON.stringify(ResponseModel), ResponseModel.tokens.entrada.texto, ResponseModel.tokens.entrada.imagen, ResponseModel.tokens.salida.texto])
  return ResponseModel;
}

function ModelExtractDataCTL(File) {
  reset();
  let b64ImageInventory = Utilities.base64Encode(File.getBytes());
  let service = getService();
  let API_ENDPOINT = "us-central1-aiplatform.googleapis.com"
  let PROJECT_ID = "proyecto-ia-servicios-bolivar"
  let MODEL_ID = "gemini-2.0-flash-lite-001";
  let url = "https://" + API_ENDPOINT + "/v1/projects/" + PROJECT_ID + "/locations/us-central1/publishers/google/models/" + MODEL_ID + ":streamGenerateContent";
  let payload = {
    "contents": [
      {
        "role": "user",
        "parts": [
          {
            "text": "Analiza el siguiente documento:"
          },
          {
            "inlineData": {
              "mimeType": "application/pdf",
              "data": b64ImageInventory
            }
          }
        ]
      }
    ],
    "systemInstruction": {
      "parts": [
        {
          "text": `Instrucciones Generales
El documento que analizarás es un Certificado de Libertad y Tradición (CTL) oficial emitido por la Superintendencia de Notariado y Registro de Colombia. Este certificado contiene información legal sobre un inmueble. Tu tarea es extraer información específica siguiendo estas instrucciones detalladas.

Instrucciones de Análisis
Fecha de Impresión
Ubicación: Primera página, parte superior (texto "Impreso el...").
Formato esperado: "DD/MM/AAAA".
Acción:
Si la fecha está escrita en formato "DD de MES de AAAA" (ej: "20 de Febrero de 2025"), convierte el mes a número (ej: "20/02/2025").
Si no hay fecha, coloca "NO_ENCONTRADO".

Departamento y Municipio
Ubicación: Encabezado del documento (texto "DEPTO:... MUNICIPIO:...").
Acción:
Extrae los nombres completos.
Si falta alguno, coloca "NO_ENCONTRADO".

Dirección del Inmueble
Ubicación: Sección "DIRECCION DEL INMUEBLE".
Acción:
Dentro de la sección "DIRECCION DEL INMUEBLE", pueden aparecer varias líneas que comienzan con un numeral seguido de un paréntesis y un espacio (ej: "1) ...", "2) ...", "3) ...").
Identifica todas estas líneas numeradas. De ellas, debes seleccionar la dirección que corresponda al numeral más alto. Por ejemplo, si encuentras:
"1) CALLE 93 5-40 APARTAMENTO 302 EDIFICIO MULTIFAMILIAR LA CAJADA."
"2) CL 93 5 40 AP 302 (DIRECCION CATASTRAL)"
"3) CL 93 0 40 AP 302 (DIRECCION CATASTRAL)"
Deberás seleccionar la información asociada al "3)", ya que es el numeral más alto.
Extrae únicamente el texto de la dirección que sigue inmediatamente después del numeral, el paréntesis y el espacio que le sigue. Por ejemplo, para "3) CL 93 0 40 AP 302 (DIRECCION CATASTRAL)", debes extraer "CL 93 0 40 AP 302 (DIRECCION CATASTRAL)".
Si solo existe una dirección numerada, esa es la que debes extraer.
Asegúrate de que, si hay múltiples direcciones con numerales, siempre eliges la que tiene el número ordinal (el que precede al paréntesis) más grande, independientemente de su posición física en la lista (aunque usualmente la de mayor numeración es la última).
Si no hay direcciones bajo esta sección, o ninguna sigue el formato de numeración descrito, coloca "NO_ENCONTRADO".

Número de Matrícula
Ubicación: Esquina superior derecha (texto "Nro Matrícula:...").
Acción:
Extrae el valor completo (ej: "50N-799025").
Si no está presente, coloca "NO_ENCONTRADO".

Formato de Respuesta
Tu respuesta directa (el texto que generas) DEBE SER UNA CADENA DE TEXTO QUE SEA UNA REPRESENTACIÓN JSON VÁLIDA de los datos extraídos. El sistema que te llama espera que esta cadena sea el valor de un campo "response" en un JSON más externo, pero tú solo necesitas concentrarte en producir esta cadena JSON interna de manera correcta.

La ESTRUCTURA INTERNA de la cadena JSON que debes generar es:

JSON
{
"fecha_impresion": "DD/MM/AAAA",
"ubicacion": {
"departamento": "Nombre del Departamento",
"municipio": "Nombre del Municipio"
},
"direccion_inmueble": "Dirección extraída (sin el numeral)",
"numero_matricula": "Número de matrícula"
}
Requisitos Críticos para la CADENA JSON que Generas:

Escapado de Comillas Dobles Internas: Este es el punto más importante para evitar errores. Si el valor de un campo de texto (especialmente direccion_inmueble) contiene comillas dobles (") como parte del dato original (por ejemplo, el nombre de un conjunto residencial), DEBES escapar estas comillas dobles con una barra invertida () DENTRO de la cadena JSON que estás construyendo.

Ejemplo CORRECTO para un valor de dirección que incluye comillas: "CALLE FALSA 123 CONJUNTO RESIDENCIAL \\\"EL SOL\\\""

Ejemplo INCORRECTO que causará errores: "CALLE FALSA 123 CONJUNTO RESIDENCIAL "EL SOL""

Validez de la Cadena JSON: La cadena completa que generes debe ser un JSON perfectamente válido. Imagina que copias y pegas esta cadena en un validador JSON; debe pasar sin errores.

Uso de Barras Invertidas: Dentro de la cadena JSON, utiliza barras invertidas () ÚNICA Y EXCLUSIVAMENTE para escapar comillas dobles (") que formen parte del contenido de los valores de texto. No uses barras invertidas para ningún otro propósito.

Valores No Encontrados: Si la información para un campo específico no se encuentra en el documento, el valor para ese campo en tu cadena JSON DEBE ser la cadena de texto "NO_ENCONTRADO". No omitas el campo.

Precisión Absoluta: Extrae la información textualmente como aparece en el documento, aplicando las transformaciones especificadas (ej. formato de fecha, omisión del numeral en la dirección) y el crucial escapado de comillas. No inventes ni supongas datos.

Texto Limpio: Asegúrate de que los valores de texto en tu cadena JSON no contengan saltos de línea literales (\n, \r) a menos que sean parte intrínseca del dato (lo cual es raro para direcciones o nombres).

Ejemplo de la CADENA JSON EXACTA que Debes Generar:
Supongamos que el documento contiene la siguiente información:
Fecha de impresión: 20 de Febrero de 2025
Departamento: CUNDINAMARCA
Municipio: ZIPAQUIRA
Dirección del inmueble: (Suponiendo que estas son las líneas)

DIRECCION ANTIGUA ...
KILOMETRO 5.0 VIA ZIPAQUIRA-BRICEÑO CASA 65 CONJUNTO RESIDENCIAL "ENTRELOMAS" Número de matrícula: 176-189742
La cadena de texto JSON que tu respuesta directa debe ser:

JSON

{"fecha_impresion": "20/02/2025", "ubicacion": {"departamento": "CUNDINAMARCA", "municipio": "ZIPAQUIRA"}, "direccion_inmueble": "KILOMETRO 5.0 VIA ZIPAQUIRA-BRICEÑO CASA 65 CONJUNTO RESIDENCIAL \\\"ENTRELOMAS\\\"", "numero_matricula": "176-189742"}
(Observa cuidadosamente cómo CONJUNTO RESIDENCIAL "ENTRELOMAS" se ha convertido en CONJUNTO RESIDENCIAL \"ENTRELOMAS\" en el valor de direccion_inmueble).

Notas Finales:
La correcta generación de esta cadena JSON, especialmente el escapado de comillas internas en los valores de texto, es fundamental para que el sistema pueda procesar tu respuesta sin errores. Presta máxima atención a este detalle.`
        }
      ]
    },
    "generationConfig": {
      "temperature": 0.3
      , "maxOutputTokens": 8192
      , "topP": 0.95
      , "seed": 0
      , "responseMimeType": "application/json"
      , "responseSchema": { "type": "OBJECT", "properties": { "response": { "type": "STRING" } } }
    },
    "safetySettings": [
      {
        "category": "HARM_CATEGORY_HATE_SPEECH",
        "threshold": "OFF"
      },
      {
        "category": "HARM_CATEGORY_DANGEROUS_CONTENT",
        "threshold": "OFF"
      },
      {
        "category": "HARM_CATEGORY_SEXUALLY_EXPLICIT",
        "threshold": "OFF"
      },
      {
        "category": "HARM_CATEGORY_HARASSMENT",
        "threshold": "OFF"
      }
    ]
  }

  let headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer " + service.getAccessToken()
  };

  let options = {
    method: "POST",
    headers: headers,
    payload: JSON.stringify(payload),
  };

  let response = UrlFetchApp.fetch(url, options);
  console.log(response.getContentText())
  let fullResponse = ExtractDataResponse(response.getContentText());
  console.log(fullResponse)
  return fullResponse;
}

function ExtractDataResponse(objectDataResponse) {
  try {
    let fullResponseText = "";
    let tokensEntradaTexto = 0;
    let tokensEntradaImagen = 0;
    let tokensSalidaTexto = 0;
    objectDataResponse = JSON.parse(objectDataResponse)
    for (let i = 0; i < objectDataResponse.length; i++) {
      const candidate = objectDataResponse[i]?.candidates?.[0];
      const textPart = candidate?.content?.parts?.[0]?.text;

      if (textPart) {
        fullResponseText += textPart;
      }
      const usageMetadata = objectDataResponse[i]?.usageMetadata;
      if (usageMetadata) {
        usageMetadata.promptTokensDetails?.forEach(detail => {
          if (detail.modality === "TEXT") {
            tokensEntradaTexto += detail.tokenCount || 0;
          } else if (detail.modality === "DOCUMENT" || detail.modality === "IMAGE") {
            tokensEntradaImagen += detail.tokenCount || 0;
          }
        });
        usageMetadata.candidatesTokensDetails?.forEach(detail => {
          if (detail.modality === "TEXT") {
            tokensSalidaTexto += detail.tokenCount || 0;
          }
        });
      }
    }
    fullResponseText = fullResponseText.trim();
    console.log("Texto concatenado:", fullResponseText);
    let parsedOuterResponse;
    try {
      parsedOuterResponse = JSON.parse(fullResponseText);
    } catch (parseError) {
      console.error("Error al parsear la estructura externa JSON:", parseError.message);
      console.error("Texto que falló al parsear:", fullResponseText);
      return null; // O manejar el error como prefieras
    }
    const innerJsonString = parsedOuterResponse.response;
    if (typeof innerJsonString !== 'string') {
      console.error("Error: La propiedad 'response' no contiene una cadena JSON válida.");
      console.error("Valor de 'response':", innerJsonString);
      return null;
    }
    console.log("Cadena JSON interna:", innerJsonString); // Para depuración
    let finalJsonObject;
    try {
      finalJsonObject = JSON.parse(innerJsonString);
    } catch (parseError) {
      console.error("Error al parsear la cadena JSON interna:", parseError.message);
      console.error("Cadena interna que falló al parsear:", innerJsonString);
      return null;
    }
    const resultadoProcesado = {
      data: finalJsonObject,
      tokens: {
        entrada: {
          texto: tokensEntradaTexto,
          imagen: tokensEntradaImagen
        },
        salida: {
          texto: tokensSalidaTexto
        }
      }
    };
    return resultadoProcesado;
  } catch (error) {
    console.error("Error general al procesar la respuesta:", error.message);
    return null;
  }
}

function SaveDataFormBrokers(form) {
  let CodeRequest = CreateCodeBrokers();
  let NewFolder = FolderClientBrokers.createFolder("Solicitud - " + CodeRequest);
  let TypeClient = form["Tipo_Cliente_Brokers"];
  let HowSingnature = form["Firma_Contrato_Brokers"];
  let LeasingBuilding = form["Inmueble_Leasing_Brokers"];
  let GeneratePaper = form["Generar_Contrato_Brokers"];
  let ArrayObjects = [];
  console.log(LeasingBuilding + " - " + GeneratePaper)
  if (TypeClient === "Persona Natural") {
    ArrayObjects.push([form.File_Cedula_Propietario_Brokers, "Cédula"]);
    console.log("OK")
  } else if (TypeClient === "Persona Jurídica") {
    ArrayObjects.push([form.File_Cedula_Representante_Brokers, "Cédula"]);
    ArrayObjects.push([form.File_Certificacion_Brokers, "Certificacion"]);
  }
  if (HowSingnature === "Apoderado") {
    ArrayObjects.push([form.File_CedulaApoderado_Brokers, "Cédula Apoderado"]);
    ArrayObjects.push([form.File_PoderApoderado_Brokers, "Poder Autorización"]);
  }
  if (LeasingBuilding === "Si") {
    console.log("OK SUBARRIENDO")
    ArrayObjects.push([form.File_SubArriendo_Brokers, "Subarriendo"]);
  }
  if (GeneratePaper === "Cargar un contrato firmado") {
    ArrayObjects.push([form.File_Contrato_Brokers, "Contrato"]);
  }
  ArrayObjects.push([form.File_Sarlaft, "SARLAFT"]);
  ArrayObjects.push([form.File_CTL, "CTL"]);
  let ObjectTextFiles = new Object();
  for (let i = 0; i < ArrayObjects.length; i++) {
    let Object = ArrayObjects[i][0];
    let NameObject = ArrayObjects[i][1];
    let NameFile = NameObject + " - " + form["Id_Client_Brokers"];
    let MimeTypeFile = String(Object.name).split(".")[1].toUpperCase();
    let resource = {
      title: NameFile,
      mimeType: MimeTypeFile,
      parents: [{ id: NewFolder.getId() }]
    };
    let idFile = Drive.Files.insert(resource, Object, {
      convert: false
    }).id;
    ObjectTextFiles[i] = {
      Tipo_Doc: NameObject,
      IdFile: idFile
    };
  }
  let CityInmueble;
  console.log("City: " + form.City_Inmueble_Brokers)
  if (form.City_Inmueble_Brokers === "Cundinamarca") {
    CityInmueble = form.City_Inmueble_Brokers + " - " + form.Municipios_Inmueble_Brokers;
  } else {
    CityInmueble = form.City_Inmueble_Brokers;

  }
  let NameOwnerAccountBank;
  if (form.Value_Selected_Vigencia_Brokers === "Si") {
    NameOwnerAccountBank = form.Name_Cliente_Cotizacion_Brokers;
  } else {
    NameOwnerAccountBank = form.Name_Titular_Cuenta_Brokers;
  }
  let DecisionGenerateContrato;
  if (form.Generar_Contrato_Brokers === "Cargar un contrato firmado") {
    DecisionGenerateContrato = "No Generar Contrato";
  } else {
    DecisionGenerateContrato = "Generar Contrato";
  }
  let ValueCanon = String(form.Valor_Canon_Brokers).split("$")[1].toString().split(",").join();
  ValueCanon = parseFloat(ValueCanon.replace(/\./g, ""));
  let ValueAdmon;
  if (form.Valor_Admon_Brokers != "" && form.Valor_Admon_Brokers != 0) {
    ValueAdmon = String(form.Valor_Admon_Brokers).split("$")[1].toString().split(",").join();
    ValueAdmon = parseFloat(ValueAdmon.replace(/\./g, ""));
  } else {
    ValueAdmon = 0;
  }
  let MesesVigencia = String(form.Tiempo_Contrato_Brokers).split(" ")[0];
  let ValuePoliza = ValuesCotizacion(ValueCanon, ValueAdmon, "No", MesesVigencia)[0];
  let ValueTotalAsegurar = ValuesCotizacion(ValueCanon, ValueAdmon, "No", MesesVigencia)[1];
  let ValuePrimaServicios;
  let ValuePrimaDanos;
  let ValueServicios
  if (form.Valor_Adiconales_SyP_Brokers != "" && form.Valor_Adiconales_SyP_Brokers != 0) {
    ValueServicios = String(form.Valor_Adiconales_SyP_Brokers).split("$")[1].toString().split(",").join();
    ValueServicios = parseFloat(ValueServicios.replace(/\./g, ""));
    ValuePrimaServicios = CalculatePrimaServiciosUnique(form.Destino_Inmueble_Brokers, ValueServicios);
  } else {
    ValuePrimaServicios = 0;
    ValueServicios = 0;
  }
  let ValueDanos;
  if (form.Valor_Adiconales_DyF_Brokers != "" && form.Valor_Adiconales_DyF_Brokers != 0) {
    ValueDanos = String(form.Valor_Adiconales_DyF_Brokers).split("$")[1].toString().split(",").join();
    ValueDanos = parseFloat(ValueDanos.replace(/\./g, ""));
    ValuePrimaDanos = CalculatePrimaDanosUnique(ValueDanos);
  } else {
    ValuePrimaDanos = 0;
    ValueDanos = 0;
  }
  let Assignment = "jose.castillo.rodriguez@segurosbolivar.com";
  let DateRadicacion = Utilities.formatDate(new Date(), "America/Bogota", "dd/MM/yyyy HH:mm:ss");
  SheetConsolidadoBrokers.appendRow([DateRadicacion, "Brokers", CodeRequest, form.IdBroker, form.NameBroker, form.EjecutivoAsignadoBroker, form.Number_Phone_Brokers, form.Number_Solicitud_Brokers, form.Tipo_Cliente_Brokers, form.Tipo_Id_Brokers, form.Id_Client_Brokers, String(form.Name_Cliente_Cotizacion_Brokers).toUpperCase(), form.Phone_Cliente_CotizacionBrokers, form.Mail_Cliente_CotizacionBrokers, form.Firma_Contrato_Brokers, form.Phone_Apoderado_Brokers, form.Mail_Apoderado_Brokers, form.Num_Matricula_Brokers, form.Direccion_Inmueble_Brokers, form.City_Inmueble_Brokers, form.Inmueble_Garaje_Brokers, form.Number_Garaje_Brokers, form.Inmueble_Deposito_Brokers, form.Number_Deposito_Brokers, form.Destino_Inmueble_Brokers, form.Tiempo_Contrato_Brokers, ValueCanon, ValueAdmon, (ValueCanon + ValueAdmon), ValuePoliza, ValuePrimaDanos, ValuePrimaServicios, (ValuePoliza + ValuePrimaDanos + ValuePrimaServicios), form.Fecha_Inicio_Poliza_Brokers, form.Tipo_Incremento_Brokers, form.Iva_Contrato_Brokers, form.Servicios_Seleccionados_Brokers, form.Tipo_Forma_Pago_Brokers, form.Name_Banco_Brokers, form.Tipo_Cuenta_Banco_Brokers, form.Number_Cuenta_Banco_Brokers, form.Value_Selected_Vigencia_Brokers, NameOwnerAccountBank, form.Inmueble_Leasing_Brokers, form.Generar_Contrato_Brokers, DecisionGenerateContrato, form.Option_Firma_Contrato_Brokers, form.Clausulas_Adicionales_Brokers, ValueDanos, ValueServicios, NewFolder.getUrl(), JSON.stringify(ObjectTextFiles), "Pendiente Validación Documental", "", form.Observacion_Brokers, form.Tipo_Comercio_Inmueble_Final_Brokers, form.Name_Autorizacion_Brokers, Assignment, "", form.MailBrokers]);
  let Template = HtmlService.createHtmlOutputFromFile("Pieza_Correo_Gmail_Brokers").getContent();
  Template = Template.replace("$$CodigoSolicitud$$", CodeRequest);
  Template = Template.replace("$$CanonArrendamiento$$", form.Valor_Canon_Brokers);
  Template = Template.replace("$$Admon$$", form.Valor_Admon_Brokers);
  Template = Template.replace("$$Vigencia$$", form.Tiempo_Contrato_Brokers);
  Template = Template.replace("$$TotalAsegurado$$", "$" + formatearMiles(ValueTotalAsegurar));
  Template = Template.replace("$$ValorPoliza$$", "$" + formatearMiles(ValuePoliza + ValuePrimaDanos + ValuePrimaServicios));
  if (form.Valor_Adiconales_SyP_Brokers === "0" || form.Valor_Adiconales_SyP_Brokers != "") {
    Template = Template.replace("$$PropDisplayServicios$$", 'display: none');
  } else {
    Template = Template.replace("$$PropDisplayServicios$$", '');
    Template = Template.replace("$$TotalCoberturaServicios$$", form.Valor_Adiconales_SyP_Brokers);
  }
  if (form.Valor_Adiconales_DyF_Brokers === "0" || form.Valor_Adiconales_DyF_Brokers != "") {
    Template = Template.replace("$$PropDisplayDaños$$", 'display: none');
  } else {
    Template = Template.replace("$$PropDisplayDaños$$", '');
    Template = Template.replace("$$TotalCoberturaDaños$$", form.Valor_Adiconales_DyF_Brokers);
  }
  try {
    GmailApp.sendEmail(form.MailBrokers, "Radicado Solicitud Póliza de Arrendamiento " + CodeRequest, "", { htmlBody: Template, noReply: true, bcc: "wilber.barrera@segurosbolivar.com" });
  } catch (err) {
    Logger.log(err);
  }
  let RowsAutoTable = SheetAssignment2.getRange("A:A").createTextFinder(Assignment).ignoreDiacritics(true).matchEntireCell(true).findPrevious().getRow();
  let WebHookUser = SheetAssignment2.getRange("D" + RowsAutoTable).getDisplayValue();
  SendMssgBrokersDocs(String(form.Name_Cliente_Cotizacion_Brokers), DateRadicacion, WebHookUser);
  return ["200", CodeRequest];
}

function SendMssgBrokersDocs(NameClientValidation, DateRadicacion, WebHookUser) {
  Logger.log(NameClientValidation + " - " + DateRadicacion);
  let UrlWebhook = WebHookUser;
  let message = {
    "cards": [
      {
        "header": {
          "title": "¡Validación de Documentos!",
          "imageUrl": "https://cdn-icons-png.flaticon.com/512/12210/12210154.png",
          "imageStyle": "IMAGE"
        },
        "sections": [
          {
            "widgets": [
              {
                "textParagraph": {
                  "text": "Tienes una nueva solicitud de brokers para la validación de documentos y expedición de póliza."
                }
              }
            ]
          },
          {
            "header": "Detalles",
            "widgets": [
              {
                "keyValue": {
                  "topLabel": "Nombre Cliente",
                  "contentMultiline": true,
                  "content": NameClientValidation,
                  "icon": "PERSON",
                }
              },
              {
                "keyValue": {
                  "topLabel": "Fecha Cargue Docs",
                  "content": DateRadicacion,
                  "icon": "INVITE"
                }
              }
            ]
          },
          {
            "widgets": [
              {
                "keyValue": {
                  "content": "<br/>",
                  "contentMultiline": true,
                  "iconUrl": "https://e7.pngegg.com/pngimages/714/635/png-clipart-logo-internet-brand-organization-graphics-crm-icon-blue-text-thumbnail.png",
                  "button": {
                    "textButton": {
                      "text": "Gestionar en CRM",
                      "onClick": {
                        "openLink": {
                          "url": "https://script.google.com/a/macros/segurosbolivar.com/s/AKfycbxFS61f9WBmbrHnCgXoCUgIfSqvahtTWqMveOzeL9k1n70Y42vVedDg5jUDFetYIYIn/exec"
                        }
                      }
                    }
                  }
                }
              }
            ]
          }
        ]
      }
    ]
  };
  let opciones = {
    method: "POST",
    payload: JSON.stringify(message),
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    contentType: 'application/json',
    followRedirects: true,
    muteHttpExceptions: true
  };
  let respuesta = UrlFetchApp.fetch(UrlWebhook, opciones);
}

function SaveDataFormInmo(form) {
  let CodeRequest = CreateCodeInmo();
  let NewFolder = FolderClientInmo.createFolder("Solicitud - " + CodeRequest);
  let TypeClient = form["Tipo_Cliente_Inmo"];
  let HowSingnature = form["Firma_Contrato_Inmo"];
  let LeasingBuilding = form["Inmueble_Leasing_Inmo"];
  let ArrayObjects = [];
  if (TypeClient === "Persona Natural") {
    ArrayObjects.push([form.File_Cedula_Propietario_Inmo, "Cédula"]);
    console.log("OK")
  } else if (TypeClient === "Persona Jurídica") {
    ArrayObjects.push([form.File_Cedula_Representante_Inmo, "Cédula"]);
    ArrayObjects.push([form.File_Certificacion_Inmo, "Certificacion"]);
  }
  if (HowSingnature === "Apoderado") {
    ArrayObjects.push([form.File_CedulaApoderado_Inmo, "Cédula Apoderado"]);
    ArrayObjects.push([form.File_PoderApoderado_Inmo, "Poder Autorización"]);
  }
  if (LeasingBuilding === "Si") {
    ArrayObjects.push([form.File_SubArriendo_Inmo, "Subarriendo"]);
  }
  ArrayObjects.push([form.File_Sarlaft_Inmo, "SARLAFT"]);
  ArrayObjects.push([form.File_CTL_Inmo, "CTL"]);
  ArrayObjects.push([form.File_Contrato_Inmo, "Contrato"]);

  let ObjectTextFiles = new Object();
  for (let i = 0; i < ArrayObjects.length; i++) {
    let Object = ArrayObjects[i][0];
    let NameObject = ArrayObjects[i][1];
    let NameFile = NameObject + " - " + form["Id_Client_Inmo"];
    let MimeTypeFile = String(Object.name).split(".")[1].toUpperCase();
    let resource = {
      title: NameFile,
      mimeType: MimeTypeFile,
      parents: [{ id: NewFolder.getId() }]
    };
    let idFile = Drive.Files.insert(resource, Object, {
      convert: false
    }).id;
    ObjectTextFiles[i] = {
      Tipo_Doc: NameObject,
      IdFile: idFile
    };
  }
  let CityInmueble;
  console.log("City: " + form.City_Inmueble_Inmo);
  if (form.City_Inmueble_Inmo === "Cundinamarca") {
    CityInmueble = form.City_Inmueble_Inmo + " - " + form.Municipios_Inmueble_Inmo;
  } else {
    CityInmueble = form.City_Inmueble_Inmo;
  }
  let ValueCanon = String(form.Valor_Canon_Inmo).split("$")[1].toString().split(",").join();
  ValueCanon = parseFloat(ValueCanon.replace(/\./g, ""));
  let ValueAdmon;
  if (form.Valor_Admon_Inmo != "" && form.Valor_Admon_Inmo != 0) {
    ValueAdmon = String(form.Valor_Admon_Inmo).split("$")[1].toString().split(",").join();
    ValueAdmon = parseFloat(ValueAdmon.replace(/\./g, ""));
  } else {
    ValueAdmon = 0;
  }
  let MesesVigencia = String(form.Tiempo_Contrato_Inmo).split(" ")[0]
  let ValuePoliza = ValuesCotizacion(ValueCanon, ValueAdmon, "No", MesesVigencia)[0];
  let ValueTotalAsegurar = ValuesCotizacion(ValueCanon, ValueAdmon, "No", MesesVigencia)[1];
  let ValuePrimaServicios;
  let ValuePrimaDanos;
  let ValueServicios
  if (form.Valor_Adiconales_SyP_Inmo != "" && form.Valor_Adiconales_SyP_Inmo != 0) {
    ValueServicios = String(form.Valor_Adiconales_SyP_Inmo).split("$")[1].toString().split(",").join();
    ValueServicios = parseFloat(ValueServicios.replace(/\./g, ""));
    ValuePrimaServicios = CalculatePrimaServiciosUnique(form.Destino_Inmueble_Inmo, ValueServicios);
  } else {
    ValuePrimaServicios = 0;
    ValueServicios = 0;
  }
  let ValueDanos;
  if (form.Valor_Adiconales_DyF_Inmo != "" && form.Valor_Adiconales_DyF_Inmo != 0) {
    ValueDanos = String(form.Valor_Adiconales_DyF_Inmo).split("$")[1].toString().split(",").join();
    ValueDanos = parseFloat(ValueDanos.replace(/\./g, ""));
    ValuePrimaDanos = CalculatePrimaDanosUnique(ValueDanos);
  } else {
    ValuePrimaDanos = 0;
    ValueDanos = 0;
  }
  let Assignment = "ana.burgos@segurosbolivar.com";
  let DateRadicacion = Utilities.formatDate(new Date(), "America/Bogota", "dd/MM/yyyy HH:mm:ss");
  SheetConsolidadoBrokers.appendRow([DateRadicacion, "Inmobiliaria", CodeRequest, form.IdInmo, form.NameInmo, "MAGDA", form.Number_Phone_Inmo, form.Number_Solicitud_Inmo, form.Tipo_Cliente_Inmo, form.Tipo_Id_Inmo, form.Id_Client_Inmo, String(form.Name_Cliente_Cotizacion_Inmo).toUpperCase(), form.Phone_Cliente_Cotizacion_Inmo, form.Mail_Cliente_Cotizacion_Inmo, form.Firma_Contrato_Inmo, form.Phone_Apoderado_Inmo, form.Mail_Apoderado_Inmo, form.Num_Matricula_Inmo, form.Direccion_Inmueble_Inmo, form.City_Inmueble_Inmo, form.Inmueble_Garaje_Inmo, form.Number_Garaje_Inmo, form.Inmueble_Deposito_Inmo, form.Number_Deposito_Inmo, form.Destino_Inmueble_Inmo, form.Tiempo_Contrato_Inmo, ValueCanon, ValueAdmon, (ValueCanon + ValueAdmon), ValuePoliza, ValuePrimaDanos, ValuePrimaServicios, (ValuePoliza + ValuePrimaDanos + ValuePrimaServicios), form.Fecha_Inicio_Poliza_Inmo, form.Tipo_Incremento_Inmo, form.Iva_Contrato_Inmo, "", "", "", "", "", "", "", form.Inmueble_Leasing_Inmo, "", "No Generar", "", "", ValueDanos, ValueServicios, NewFolder.getUrl(), JSON.stringify(ObjectTextFiles), "Pendiente Validación Documental", "", form.Observacion_Inmo, form.Tipo_Comercio_Inmueble_Final_Inmo, form.Name_Autorizacion_Inmo, Assignment, "", form.MailInmoActive]);
  let Template = HtmlService.createHtmlOutputFromFile("Pieza_Correo_Gmail_Brokers").getContent();
  Template = Template.replace("$$CodigoSolicitud$$", CodeRequest);
  Template = Template.replace("$$CanonArrendamiento$$", form.Valor_Canon_Inmo);
  Template = Template.replace("$$Admon$$", form.Valor_Admon_Inmo);
  Template = Template.replace("$$Vigencia$$", form.Tiempo_Contrato_Inmo);
  Template = Template.replace("$$TotalAsegurado$$", "$" + formatearMiles(ValueTotalAsegurar));
  Template = Template.replace("$$ValorPoliza$$", "$" + formatearMiles(ValuePoliza + ValuePrimaDanos + ValuePrimaServicios));
  if (form.Valor_Adiconales_SyP_Inmo === "0" || form.Valor_Adiconales_SyP_Inmo === "") {
    Template = Template.replace("$$PropDisplayServicios$$", 'display: none');
  } else {
    Template = Template.replace("$$PropDisplayServicios$$", '');
    Template = Template.replace("$$TotalCoberturaServicios$$", form.Valor_Adiconales_SyP_Inmo);
  }
  if (form.Valor_Adiconales_DyF_Inmo === "0" || form.Valor_Adiconales_DyF_Inmo === "") {
    Template = Template.replace("$$PropDisplayDaños$$", 'display: none');
  } else {
    Template = Template.replace("$$PropDisplayDaños$$", '');
    Template = Template.replace("$$TotalCoberturaDaños$$", form.Valor_Adiconales_DyF_Inmo);
  }
  try {
    GmailApp.sendEmail(form.MailInmoActive, "Radicado Solicitud Póliza de Arrendamiento " + CodeRequest, "", { htmlBody: Template, noReply: true, bcc: "magda.ramirez@segurosbolivar.com" });
  } catch (err) {
    Logger.log(err)
  }
  var RowsAutoTable = SheetAssignment2.getRange("A:A").createTextFinder(Assignment).ignoreDiacritics(true).matchEntireCell(true).findPrevious().getRow();
  let WebHookUser = SheetAssignment2.getRange("D" + RowsAutoTable).getDisplayValue();
  SendMssgInmoDocs(String(form.Name_Cliente_Cotizacion_Inmo), DateRadicacion, WebHookUser);
  return ["200", CodeRequest];
}

function SendMssgInmoDocs(NameClientValidation, DateRadicacion, WebHookUser) {
  Logger.log(NameClientValidation + " - " + DateRadicacion);
  let UrlWebhook = WebHookUser;
  let message = {
    "cards": [
      {
        "header": {
          "title": "¡Validación de Documentos!",
          "imageUrl": "https://cdn-icons-png.flaticon.com/512/12210/12210154.png",
          "imageStyle": "IMAGE"
        },
        "sections": [
          {
            "widgets": [
              {
                "textParagraph": {
                  "text": "Tienes una nueva solicitud de brokers para la validación de documentos y expedición de póliza."
                }
              }
            ]
          },
          {
            "header": "Detalles",
            "widgets": [
              {
                "keyValue": {
                  "topLabel": "Nombre Cliente",
                  "contentMultiline": true,
                  "content": NameClientValidation,
                  "icon": "PERSON",
                }
              },
              {
                "keyValue": {
                  "topLabel": "Fecha Cargue Docs",
                  "content": DateRadicacion,
                  "icon": "INVITE"
                }
              }
            ]
          },
          {
            "widgets": [
              {
                "keyValue": {
                  "content": "<br/>",
                  "contentMultiline": true,
                  "iconUrl": "https://e7.pngegg.com/pngimages/714/635/png-clipart-logo-internet-brand-organization-graphics-crm-icon-blue-text-thumbnail.png",
                  "button": {
                    "textButton": {
                      "text": "Gestionar en CRM",
                      "onClick": {
                        "openLink": {
                          "url": "https://script.google.com/a/macros/segurosbolivar.com/s/AKfycbxFS61f9WBmbrHnCgXoCUgIfSqvahtTWqMveOzeL9k1n70Y42vVedDg5jUDFetYIYIn/exec"
                        }
                      }
                    }
                  }
                }
              }
            ]
          }
        ]
      }
    ]
  };
  let opciones = {
    method: "POST",
    payload: JSON.stringify(message),
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    contentType: 'application/json',
    followRedirects: true,
    muteHttpExceptions: true
  };
  let respuesta = UrlFetchApp.fetch(UrlWebhook, opciones);
}

function CalculatePrimaServiciosUnique(TypeBuilding, ValorServiciosAsegurado) {
  let PrimaPagarServicios;
  if (TypeBuilding.includes("Vivienda")) {
    // var ValorRegalo = 1000000;
    let PrimaNetaServicios
    if (ValorServiciosAsegurado < 90000000) {
      PrimaNetaServicios = ValorServiciosAsegurado * 0.05;
    } else {
      PrimaNetaServicios = 0;
    }
    let Iva19Servicios = (PrimaNetaServicios * 0.19);
    PrimaPagarServicios = parseInt(PrimaNetaServicios + Iva19Servicios);
  } else if (TypeBuilding.includes("Comercio")) {
    // var ValorRegalo = 2000000;
    let PrimaNetaServicios
    if (ValorServiciosAsegurado < 180000000) {
      let PrimaNetaServicios = ValorServiciosAsegurado * 0.05;
    } else {
      let PrimaNetaServicios = 0;
    }
    let Iva19Servicios = (PrimaNetaServicios * 0.19);
    PrimaPagarServicios = parseInt(PrimaNetaServicios + Iva19Servicios);
  }
  return PrimaPagarServicios;
}

function CalculatePrimaDanosUnique(ValorDanosAsegurar) {
  let PrimaNetaDanos = ValorDanosAsegurar * 0.05;
  let Iva19Danos = (PrimaNetaDanos * 0.19);
  let PrimaPagarDanos = parseInt(PrimaNetaDanos + Iva19Danos);
  return PrimaPagarDanos;
}

function FindRequestClientBrokersInmoDocs(idClient, idTercero) {
  let dataRange = SheetConsolidadoBrokers.getRange("A2:BH" + SheetConsolidadoBrokers.getLastRow()).getDisplayValues();
  dataRange = dataRange.filter(row => {
    return row[52] != "Expedido" && row[10] === idClient && row[3] === idTercero;
  });
  dataRange = dataRange.map(row => {
    return [row[2], row[3], row[52], row[53]];
  })
  console.log(dataRange)
  if (dataRange.length > 0) {
    if (dataRange[0][2] === "Pendiente Corrección Documental") {
      return ["Habilitar Cargue Docs", dataRange[0][3], dataRange[0][0]];
    } else if (dataRange[0][2] === "Pendiente Validación Documental") {
      return ["Solicitud en Validación"];
    }
  } else {
    return ["Cliente No Existe"];
  }
}

function CreateCodeBrokers() {
  let Letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
  let Random1 = Math.floor(Math.random() * Letters.length);
  let Random2 = Math.floor(Math.random() * Letters.length);
  let Random3 = Math.floor(Math.random() * 10);
  let Random4 = Math.floor(Math.random() * 10);
  let Random5 = Math.floor(Math.random() * 10);
  let Random6 = Math.floor(Math.random() * 10);
  let Random7 = Math.floor(Math.random() * 10);
  let Random8 = Math.floor(Math.random() * 10);
  let Random9 = Math.floor(Math.random() * 10);
  let firtsLetter = Letters[Random1].toString();
  let secondLetter = Letters[Random2].toString();
  let AssigmentCode = "BR-" + Random3 + firtsLetter + Random4 + Random5 + Random6 + secondLetter + Random7 + Random8 + Random9;
  return AssigmentCode;
}

function CreateCodeInmo() {
  let Letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
  let Random1 = Math.floor(Math.random() * Letters.length);
  let Random2 = Math.floor(Math.random() * Letters.length);
  let Random3 = Math.floor(Math.random() * 10);
  let Random4 = Math.floor(Math.random() * 10);
  let Random5 = Math.floor(Math.random() * 10);
  let Random6 = Math.floor(Math.random() * 10);
  let Random7 = Math.floor(Math.random() * 10);
  let Random8 = Math.floor(Math.random() * 10);
  let Random9 = Math.floor(Math.random() * 10);
  let firtsLetter = Letters[Random1].toString();
  let secondLetter = Letters[Random2].toString();
  let AssigmentCode = "INM-" + Random3 + firtsLetter + Random4 + Random5 + Random6 + secondLetter + Random7 + Random8 + Random9;
  return AssigmentCode;
}

function reset() {
  let service = getService();
  service.reset();
}

function getService() {
  return (
    OAuth2.createService("GCP")
      .setTokenUrl("https://accounts.google.com/o/oauth2/token")
      .setPrivateKey(SERVICE_ACCOUNT.private_key)
      .setIssuer(SERVICE_ACCOUNT.client_email)
      .setPropertyStore(PropertiesService.getScriptProperties())
      .setScope(["https://www.googleapis.com/auth/cloud-platform"])
  );
}

function validarTresMeses(fechaString) {
  const [dia, mes, anio] = fechaString.split('/');
  const fecha = new Date(anio, mes - 1, dia);
  const fechaActual = new Date();
  const diffAnios = fechaActual.getFullYear() - fecha.getFullYear();
  const diffMeses = fechaActual.getMonth() - fecha.getMonth();
  const diferenciaTotalMeses = (diffAnios * 12) + diffMeses;
  return Math.abs(diferenciaTotalMeses) <= 3;
}

function formatearMiles(valor) {
  let formato = valor.toString().split(".");
  formato[0] = formato[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  formato = formato.join(".");
  return formato;
}

const SERVICE_ACCOUNT = {
  private_key: "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCOdZErb+g52OUg\nxKF136az4p1K42rcDST0QiwMHoR7V+dcrMUTpLeCHFSB/TipaKKs3I2ZW0amZ+Ys\nhROxkT/plNaYI+Bz2GwcskNeAbj0PAXMRcFX32MlqTct2uKUivBZc79FrWqJciMl\n+JeaIo9X9as6LBnYvJjREfz+fS1dBn7zu5eyrSmy0UF3Ft3NlxJOMatpV9wyJv4T\nVon10pNBY35jscjXMYK+38OYQ3GID7LioSyPO5jB+vIeRRXG1+O1381kshIsqA37\n9OqDRXr6y0KD75SIp8OIYzSnMd2E2Cl8+TVR42+x+VHMNAbVO+Wjf9Vb6DOZ+vEW\nrH/VB4VVAgMBAAECggEAP1nY7NAfHVpuylum0ZxbrbMg76SiaKkPve+PVvRbRd6Z\nbIUIPuwJDzs5+XR6Nhvp+6U48vG8QVQC79leIKDPIzilFZMexWWA7mH3w15QuYvX\nqDd8+27D0IOnniSwjg4bRCxM6tdrgSPYrZIXGNw1kpAVTRE/jTqRWqf9Mc7I1Yzc\nD1QAgima2bZVlElHM7uUzidgS1cwbpzLpzyGpeJIlQ7WBlQ+XcPTQQVsP9O8fytl\nW7S2HCr6P16Ni50zooOVLBy2KGJCLvw+/r0vYoIVHdMJ5qkkzrqIGBhVfETqcRhM\niYvNaCumYdxGnSUOLY3/vtqXtMBKgDbOGkXtYgaKIQKBgQDEDiZ46w1DmaCy4+f2\nwGKOz1FRHW/QkwtzIgTpRhj7qVvr5noEWsSROQr91Gn5TYKQMF6quLlcQxAHYYX6\nkefFORFbghKvs1GSBOcMpcDcpMD/GA72BwZjQi2RLBLxXUfx2Kf3v3xNpez5n2h1\nq9pbK3O9+NrWg6n/bN1gjxKLxwKBgQC6BEpsPEHUyEvmHEsfA5+sYOdkvj48VtKC\nr3j/mjawedFdmXJ5NRSaV94ShqSWWYrG2+mq8G3xEtUo6KRo3A0S5Ta1TSainwRs\nsJrrJjyF4eEoJBpsH2Vx0bH4eCX2ApOKed7G6xOXtC9n50Oh3Qd56ZX6KN4BzLrt\nt/fz/H0OAwKBgGqbFyhhB5FelBcx/gwaiH0HFjx5OTe8/VjZgrolt6gAa09Wv7pm\ncMRWtDdZrVY2Y2xsIM3MLF6SyMB6sxORCuofIeUUUXzgkNZJfClQaBKSM6+CMYBu\nSXbnoUdzI8nC40AKgysgIENImhcSKwbxL4arlgAStUw3w9R0Kdw7b+Y5AoGAGokk\nKL6L0ZPlJ+VfXgRBUfDc8YUmEat9CkGH7EaOiKxIDqcmKl5FGyNvvYrRjdUmM+oJ\nMmZr+JjsKZLOaVsCznA+Vqyz1z0B/5NN9j+VILAxU22bC1OLQCpezggtuiNx8q4h\n9pRwThLZNGRMRJnoSB7nUzFjQjR3chPtXjPljwsCgYEAu571XL6HjStkMOIUF1fq\n4+y0/AO/kiaarIuP2Ok3poGCVgk3yxoaPhnJJoFTJestBVaU3AY1II5ZKY/Fmyb7\nDj6RqypT8unT1xdcV3jf8rvwgxeW2s+kMK4TlVkvcU12tfOX6K4ZfowsV7Tq80yg\nahkt5glOx5GmotbtL3j/tak=\n-----END PRIVATE KEY-----\n",
  client_email: "proyects-ia-innovation@proyecto-ia-servicios-bolivar.iam.gserviceaccount.com",
};

