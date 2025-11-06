// const DataRenovations = Renovations.getSheetByName("Propietarios");
// const WareHouseRenovations = Renovations.getSheetByName("Renovations");
// const GestionRenovaciones = Renovations.getSheetByName("JSON");
// const LogsEnvios = Renovations.getSheetByName("LogEnvios");
// const LogErrores = Renovations.getSheetByName("LogErrores");


function procesarComunicacionesDiarias() {
  
  const data = GestionRenovaciones.getRange("A2:H" + GestionRenovaciones.getLastRow()).getDisplayValues();
  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const timestamp = new Date();
  
  console.log('=== INICIO PROCESO ===');
  console.log('Total de registros:', data.length);
  console.log('Fecha de ejecución:', today);

  const grupoInmobiliarias = {};
  const grupoBrokers = {};
  const grupoPropietarios = {};
  const registrosActualizados = [];

  // Sanitizador de JSON
  const sanitizeJSON = (str) => {
    return str.replace(/NaN/g, 'null').replace(/undefined/g, 'null');
  };

  // Procesar cada registro
  for (let i = 0; i < data.length; i++) {
    let rowNum = i + 2;
    let dataPoliza = data[i][1];
    let segmento = data[i][3];
    let state = data[i][4];
    let journeyLead = data[i][7];

    if (!journeyLead || !dataPoliza || state !== "Pendiente Renovacion") continue;

    try {
      const cliente = JSON.parse(sanitizeJSON(dataPoliza));
      const journey = JSON.parse(sanitizeJSON(journeyLead));

      const comunicacionesHoy = [];
      const comunicacionesAtrasadas = [];
      let journeyModificado = false;

      // Procesar cada etapa del journey
      journey.JorneyComunicaciones.forEach(etapa => {
        const fechaEtapa = etapa.fecha.slice(0, 10);
        const esPendiente = typeof etapa.estado === 'string' && 
                           (etapa.estado.includes('PendienteEnvio') || 
                            etapa.estado.includes('PendienteEnvio/Transicion'));
        
        if (!esPendiente) return;

        const tieneTansicion = etapa.estado.includes('Transicion');

        if (fechaEtapa === today) {
          comunicacionesHoy.push({
            etapa: etapa.etapa,
            nombre: etapa.nombre,
            fecha: etapa.fecha,
            tipoMensaje: etapa.tipoMensaje,
            destinatario: etapa.destinatario,
            estadoOriginal: etapa.estado
          });
          
          etapa.estado = 'Enviado' + (tieneTansicion ? '/Transicion' : '');
          journeyModificado = true;
          
        } else if (fechaEtapa < today) {
          comunicacionesAtrasadas.push({
            etapa: etapa.etapa,
            nombre: etapa.nombre,
            fecha: etapa.fecha,
            tipoMensaje: etapa.tipoMensaje,
            destinatario: etapa.destinatario,
            estadoOriginal: etapa.estado,
            diasAtrasada: Math.floor((new Date(today) - new Date(fechaEtapa)) / (1000 * 60 * 60 * 24))
          });
          
          etapa.estado = 'Vencido' + (tieneTansicion ? '/Transicion' : '');
          journeyModificado = true;
        }
      });

      if (comunicacionesHoy.length > 0 || comunicacionesAtrasadas.length > 0) {
        
        if (journeyModificado) {
          const journeyActualizado = JSON.stringify(journey);
          GestionRenovaciones.getRange(rowNum, 8).setValue(journeyActualizado);
          registrosActualizados.push(rowNum);
        }

        const resumenPoliza = {
          fila: rowNum,
          asegurado: cliente.ASEGURADO || null,
          poliza: cliente.POLIZA || null,
          telefono: cliente.TELEFONO || null,
          celular: cliente.CELULAR || null,
          email: cliente.EMAIL || null,
          destino: cliente.DESTINO || null,
          segmento: segmento || 'SIN SEGMENTO',
          inmobiliariaBroker: cliente.NOMBRE_INMOBILIARIA_BROKER || null,
          comunicacionesHoy: comunicacionesHoy,
          comunicacionesAtrasadas: comunicacionesAtrasadas
        };

        switch (segmento) {
          case "INMOBILIARIA":
            const keyInmo = resumenPoliza.inmobiliariaBroker || 'INMOBILIARIA_DESCONOCIDA';
            grupoInmobiliarias[keyInmo] = grupoInmobiliarias[keyInmo] || [];
            grupoInmobiliarias[keyInmo].push(resumenPoliza);
            break;

          case "BROKER":
            const keyBroker = resumenPoliza.inmobiliariaBroker || 'BROKER_DESCONOCIDO';
            grupoBrokers[keyBroker] = grupoBrokers[keyBroker] || [];
            grupoBrokers[keyBroker].push(resumenPoliza);
            break;

          default:
            const keyProp = resumenPoliza.asegurado || 'PROPIETARIO_DESCONOCIDO';
            grupoPropietarios[keyProp] = grupoPropietarios[keyProp] || [];
            grupoPropietarios[keyProp].push(resumenPoliza);
        }
      }
      
    } catch (error) {
      console.error('Error en fila', rowNum, ':', error.message);
    }
  }

  console.log('\n=== RESUMEN DE PROCESAMIENTO ===');
  console.log('Registros actualizados:', registrosActualizados.length);
  
  console.log('\n--- INMOBILIARIAS ---');
  Object.keys(grupoInmobiliarias).forEach(inmo => {
    console.log(`\n${inmo}:`);
    grupoInmobiliarias[inmo].forEach(poliza => {
      console.log(`  Póliza: ${poliza.poliza} - ${poliza.asegurado}`);
      console.log(`  Comunicaciones HOY:`, poliza.comunicacionesHoy.map(c => `${c.tipoMensaje} (${c.nombre})`));
      console.log(`  Comunicaciones ATRASADAS:`, poliza.comunicacionesAtrasadas.map(c => `${c.tipoMensaje} (${c.nombre}) - ${c.diasAtrasada} días`));
    });
  });

  console.log('\n--- BROKERS ---');
  Object.keys(grupoBrokers).forEach(broker => {
    console.log(`\n${broker}:`);
    grupoBrokers[broker].forEach(poliza => {
      console.log(`  Póliza: ${poliza.poliza} - ${poliza.asegurado}`);
      console.log(`  Comunicaciones HOY:`, poliza.comunicacionesHoy.map(c => `${c.tipoMensaje} (${c.nombre})`));
      console.log(`  Comunicaciones ATRASADAS:`, poliza.comunicacionesAtrasadas.map(c => `${c.tipoMensaje} (${c.nombre}) - ${c.diasAtrasada} días`));
    });
  });

  console.log('\n--- PROPIETARIOS ---');
  Object.keys(grupoPropietarios).forEach(prop => {
    console.log(`\n${prop}:`);
    grupoPropietarios[prop].forEach(poliza => {
      console.log(`  Póliza: ${poliza.poliza}`);
      console.log(`  Comunicaciones HOY:`, poliza.comunicacionesHoy.map(c => `${c.tipoMensaje} (${c.nombre})`));
      console.log(`  Comunicaciones ATRASADAS:`, poliza.comunicacionesAtrasadas.map(c => `${c.tipoMensaje} (${c.nombre}) - ${c.diasAtrasada} días`));
    });
  });

  guardarLogsEnvios(LogsEnvios, grupoInmobiliarias, grupoBrokers, grupoPropietarios, timestamp, today);

  console.log('\n=== PROCESO COMPLETADO ===');
  return { grupoInmobiliarias, grupoBrokers, grupoPropietarios };
}

function guardarLogsEnvios(sheet, inmobiliarias, brokers, propietarios, timestamp, fecha) {
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, 11).setValues([[
      'Timestamp', 'Fecha Proceso', 'Segmento', 'Nombre', 'Póliza', 'Asegurado', 
      'Tipo Comunicación', 'Tipo Mensaje', 'Etapa', 'Estado Original', 'Días Atraso'
    ]]);
    sheet.getRange(1, 1, 1, 11).setFontWeight('bold').setBackground('#4285f4').setFontColor('#ffffff');
  }

  const logs = [];

  Object.keys(inmobiliarias).forEach(key => {
    inmobiliarias[key].forEach(poliza => {
      poliza.comunicacionesHoy.forEach(com => {
        logs.push([
          timestamp, fecha, 'INMOBILIARIA', key, poliza.poliza, poliza.asegurado,
          'HOY', com.tipoMensaje, com.etapa, com.estadoOriginal, 0
        ]);
      });
      poliza.comunicacionesAtrasadas.forEach(com => {
        logs.push([
          timestamp, fecha, 'INMOBILIARIA', key, poliza.poliza, poliza.asegurado,
          'ATRASADA', com.tipoMensaje, com.etapa, com.estadoOriginal, com.diasAtrasada
        ]);
      });
    });
  });

  Object.keys(brokers).forEach(key => {
    brokers[key].forEach(poliza => {
      poliza.comunicacionesHoy.forEach(com => {
        logs.push([
          timestamp, fecha, 'BROKER', key, poliza.poliza, poliza.asegurado,
          'HOY', com.tipoMensaje, com.etapa, com.estadoOriginal, 0
        ]);
      });
      poliza.comunicacionesAtrasadas.forEach(com => {
        logs.push([
          timestamp, fecha, 'BROKER', key, poliza.poliza, poliza.asegurado,
          'ATRASADA', com.tipoMensaje, com.etapa, com.estadoOriginal, com.diasAtrasada
        ]);
      });
    });
  });

  Object.keys(propietarios).forEach(key => {
    propietarios[key].forEach(poliza => {
      poliza.comunicacionesHoy.forEach(com => {
        logs.push([
          timestamp, fecha, 'PROPIETARIO', key, poliza.poliza, poliza.asegurado,
          'HOY', com.tipoMensaje, com.etapa, com.estadoOriginal, 0
        ]);
      });
      poliza.comunicacionesAtrasadas.forEach(com => {
        logs.push([
          timestamp, fecha, 'PROPIETARIO', key, poliza.poliza, poliza.asegurado,
          'ATRASADA', com.tipoMensaje, com.etapa, com.estadoOriginal, com.diasAtrasada
        ]);
      });
    });
  });

  if (logs.length > 0) {
    const startRow = sheet.getLastRow() + 1;
    sheet.getRange(startRow, 1, logs.length, 11).setValues(logs);
    console.log(`\n✅ Se guardaron ${logs.length} registros en "logs envios"`);
  }
}

// // ===== FUNCIÓN PARA ENVIAR WHATSAPP =====
// function enviarWhatsAppMasivo() {
//   const resultado = procesarComunicacionesDiarias();
  
//   // Enviar a PROPIETARIOS
//   Object.keys(resultado.grupoPropietarios).forEach(propietario => {
//     const polizas = resultado.grupoPropietarios[propietario];
//     const celular = polizas[0].celular;
    
//     if (!celular) {
//       console.log(`⚠️ ${propietario} no tiene celular registrado`);
//       return;
//     }
    
//     const mensaje = construirMensajePropietario(propietario, polizas);
//     enviarWhatsApp(celular, mensaje);
//   });

//   // Enviar a INMOBILIARIAS
//   Object.keys(resultado.grupoInmobiliarias).forEach(inmobiliaria => {
//     const polizas = resultado.grupoInmobiliarias[inmobiliaria];
//     const mensaje = construirMensajeInmobiliaria(inmobiliaria, polizas);
//     // Aquí necesitarías el celular de contacto de la inmobiliaria
//     console.log('Mensaje para inmobiliaria:', inmobiliaria, mensaje);
//   });

//   // Enviar a BROKERS
//   Object.keys(resultado.grupoBrokers).forEach(broker => {
//     const polizas = resultado.grupoBrokers[broker];
//     const mensaje = construirMensajeBroker(broker, polizas);
//     // Aquí necesitarías el celular de contacto del broker
//     console.log('Mensaje para broker:', broker, mensaje);
//   });
// }

// function construirMensajePropietario(nombre, polizas) {
//   let mensaje = `Hola ${nombre} 👋\n\n`;
//   mensaje += `Tenemos información importante sobre ${polizas.length > 1 ? 'tus pólizas' : 'tu póliza'}:\n\n`;
  
//   polizas.forEach(poliza => {
//     mensaje += `📋 Póliza: ${poliza.poliza}\n`;
//     mensaje += `🏠 Destino: ${poliza.destino}\n\n`;
    
//     if (poliza.comunicacionesHoy.length > 0) {
//       poliza.comunicacionesHoy.forEach(com => {
//         mensaje += `⏰ ${com.tipoMensaje}: ${com.nombre}\n`;
//       });
//     }
    
//     if (poliza.comunicacionesAtrasadas.length > 0) {
//       poliza.comunicacionesAtrasadas.forEach(com => {
//         mensaje += `⚠️ URGENTE - ${com.tipoMensaje} (${com.diasAtrasada} días de atraso)\n`;
//       });
//     }
//     mensaje += '\n';
//   });
  
//   mensaje += 'Por favor contáctanos para gestionar la renovación.\n';
//   mensaje += '📞 [TU TELÉFONO]\n';
//   mensaje += '📧 [TU EMAIL]';
  
//   return mensaje;
// }

// function construirMensajeInmobiliaria(nombre, polizas) {
//   let mensaje = `Hola equipo de ${nombre} 👋\n\n`;
//   mensaje += `Resumen de pólizas pendientes de gestión:\n\n`;
  
//   const porTipo = {};
//   polizas.forEach(p => {
//     [...p.comunicacionesHoy, ...p.comunicacionesAtrasadas].forEach(com => {
//       porTipo[com.tipoMensaje] = (porTipo[com.tipoMensaje] || 0) + 1;
//     });
//   });
  
//   Object.keys(porTipo).forEach(tipo => {
//     mensaje += `• ${tipo}: ${porTipo[tipo]} pólizas\n`;
//   });
  
//   mensaje += `\nTotal pólizas: ${polizas.length}\n\n`;
//   mensaje += 'Revisa el detalle en tu panel de gestión.';
  
//   return mensaje;
// }

// function construirMensajeBroker(nombre, polizas) {
//   return construirMensajeInmobiliaria(nombre, polizas); // Mismo formato
// }

// function enviarWhatsApp(celular, mensaje) {
//   // Aquí integras con tu API de WhatsApp (Twilio, Meta, etc.)
//   console.log(`📱 Enviando WhatsApp a ${celular}:`);
//   console.log(mensaje);
//   console.log('---');
  
//   // Ejemplo con UrlFetchApp (necesitas configurar tu API)
//   /*
//   const url = 'https://tu-api-whatsapp.com/send';
//   const payload = {
//     to: celular,
//     message: mensaje
//   };
  
//   UrlFetchApp.fetch(url, {
//     method: 'post',
//     contentType: 'application/json',
//     payload: JSON.stringify(payload)
//   });
//   */
// }