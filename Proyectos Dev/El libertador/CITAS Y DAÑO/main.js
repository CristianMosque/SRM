<script>
    // Asegúrate de que el documento esté listo antes de ejecutar el código.
    $(function() {

        // Función para mostrar mensajes de retroalimentación
        const messageBox = $('<div id="messageBox" class="p-3 my-4 rounded-md border hidden" role="alert"></div>');
        $('form#registerForm').before(messageBox);
        
        function showMessage(message, isError = false) {
            messageBox.text(message);
            messageBox.removeClass("hidden bg-red-100 border-red-400 text-red-700 bg-green-100 border-green-400 text-green-700").hide();
        
            if (isError) {
                messageBox.addClass("bg-red-100 border-red-400 text-red-700");
            } else {
                messageBox.addClass("bg-green-100 border-green-400 text-green-700");
            }
        
            messageBox.slideDown();
        
            setTimeout(() => {
                messageBox.slideUp();
            }, 5000);
        }

        // Lógica para mostrar/ocultar las vistas (login/registro)
        const loginTab = $('#loginTab');
        const registerTab = $('#registerTab');
        const loginForm = $('#loginForm');
        const registerForm = $('#registerForm');

        function showForm(formToShow, formToHide, activeTab, inactiveTab) {
            formToShow.show();
            formToHide.hide();
            activeTab.removeClass('tab-inactive-btn').addClass('tab-active-btn');
            inactiveTab.removeClass('tab-active-btn').addClass('tab-inactive-btn');
            messageBox.hide();
        }

        // Lógica para mostrar/ocultar los campos de curso del formulario de registro
        function updateRoleFieldsVisibility() {
            const role = $('input[name="role"]:checked').val();
            if (role === 'estudiante') {
                $('#studentCourseSection').removeClass('hidden');
                $('#teacherSpecificFields').addClass('hidden');
                $('#studentCourse').attr('required', true);
                $('#teacherCourse').removeAttr('required');
            } else if (role === 'profesor') {
                $('#studentCourseSection').addClass('hidden');
                $('#teacherSpecificFields').removeClass('hidden');
                $('#teacherCourse').attr('required', true);
                $('#studentCourse').removeAttr('required');
            } else if (role === 'funcionario') {
                $('#studentCourseSection').addClass('hidden');
                $('#teacherSpecificFields').addClass('hidden');
                $('#studentCourse').removeAttr('required');
                $('#teacherCourse').removeAttr('required');
            }
        }

        // Inicializar la visibilidad de los campos al cargar la página
        updateRoleFieldsVisibility();

        // Manejar los eventos de clic en las pestañas
        loginTab.on('click', function() {
            showForm(loginForm, registerForm, loginTab, registerTab);
        });

        registerTab.on('click', function() {
            showForm(registerForm, loginForm, registerTab, loginTab);
            // Actualizar la visibilidad al mostrar el formulario de registro
            updateRoleFieldsVisibility(); 
        });

        $('input[name="role"]').on('change', updateRoleFieldsVisibility);

        $("#registerForm").on("submit", function(event) {
            event.preventDefault();
            
            messageBox.slideUp();

            const password = $("#registerPassword").val();
            const confirmPassword = $("#confirmPassword").val();

            if (password !== confirmPassword) {
                showMessage("Las contraseñas no coinciden. Por favor, verifica la información.", true);
                return;
            }

            const usuarioNuevo = {
                nombreDeUsuario: $("#registerName").val(),
                correoDeUsuario: $("#registerEmail").val(),
                contrasenaDeUsuario: password,
                rollDeUsuario: $("input[name='role']:checked").val(),
                estado: "activo"
            };
            
            if (usuarioNuevo.rollDeUsuario === "estudiante") {
                usuarioNuevo.curso = $("#studentCourse").val();
            } else if (usuarioNuevo.rollDeUsuario === "profesor") {
                usuarioNuevo.curso = $("#teacherCourse").val();
            } else if (usuarioNuevo.rollDeUsuario === "funcionario") {
                // Un funcionario no tiene curso asociado, no se necesita asignar un valor
                usuarioNuevo.curso = "N/A"; // Corregido: Asignar un valor "N/A" para evitar errores
            }

            const registerButton = $('#regstiroid');
            registerButton.prop('disabled', true);
            registerButton.text('Registrando...');

            google.script.run
                .withSuccessHandler(function(response) {
                    console.log("Registro exitoso:", response);
                    showMessage("¡Registro completado con éxito!");
                    $("#registerForm")[0].reset();
                    registerButton.prop('disabled', false);
                    registerButton.text('Registrarse');
                })
                .withFailureHandler(function(error) {
                    console.error("Error al registrar:", error);
                    showMessage("Error al registrar: " + error.message, true);
                    registerButton.prop('disabled', false);
                    registerButton.text('Registrarse');
                })
                .registrar(usuarioNuevo);
        });

// Coloca esto en tu HTML ( dentro de <script> ) o en tu archivo JS cargado por el HtmlService
$(function () {
  function fileToBase64Obj(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onerror = function (err) { reject(err); };
      reader.onload = function (e) {
        var dataUrl = e.target.result;
        var base64 = dataUrl.split(',')[1]; // quita el prefijo "data:...;base64,"
        resolve({
          name: file.name,
          mime: file.type || '',
          base64: base64
        });
      };
      reader.readAsDataURL(file);
    });
  }

  $("#reportForm").on("submit", function (e) {
    e.preventDefault();
    var $form = $(this);
    var $btn = $form.find('button[type="submit"]');
    $btn.prop('disabled', true).text('Enviando...');

    // Construir payload de campos
    var payload = {
      damageType: $("#damageType").val() || "",
      damageLocation: $("#damageLocation").val() || "",
      damageLat: $("#damageLat").val() || "",
      damageLon: $("#damageLon").val() || "",
      damageDescription: $("#damageDescription").val() || "",
      // campos opcionales (si los tienes en el DOM)
      studentId: $("#studentId").val ? $("#studentId").val() : "",
      studentName: $("#studentName").val ? $("#studentName").val() : "",
      course: $("#course").val ? $("#course").val() : ""
    };

    // Procesar archivos (si los hay) y convertir a base64
    var files = $("#damagePhotos")[0].files;
    if (files && files.length) {
      var promises = [];
      for (var i = 0; i < files.length; i++) promises.push(fileToBase64Obj(files[i]));
      Promise.all(promises).then(function (results) {
        payload.damagePhotos = results; // array de {name,mime,base64}
        // Llamada al backend (Apps Script)
        google.script.run
          .withSuccessHandler(function (res) {
            // res = { success: true, id: 'RPT-...' }
            $form.trigger("reset");
            $("#reportFormModal").modal("hide");
            $btn.prop('disabled', false).html('<i class="fas fa-paper-plane me-1"></i> Enviar Reporte');
            if (res && res.success) {
              alert("Reporte guardado: " + res.id);
            } else {
              alert("Reporte guardado (sin id devuelto).");
            }
          })
          .withFailureHandler(function (err) {
            console.error(err);
            alert("Error guardando el reporte: " + (err && err.message ? err.message : JSON.stringify(err)));
            $btn.prop('disabled', false).text('Enviar Reporte');
          })
          .saveReport(payload);
      }).catch(function (err) {
        console.error(err);
        alert("Error procesando las imágenes: " + err);
        $btn.prop('disabled', false).text('Enviar Reporte');
      });
    } else {
      // Sin archivos
      google.script.run
        .withSuccessHandler(function (res) {
          $form.trigger("reset");
          $("#reportFormModal").modal("hide");
          $btn.prop('disabled', false).html('<i class="fas fa-paper-plane me-1"></i> Enviar Reporte');
          if (res && res.success) {
            alert("Reporte guardado: " + res.id);
          } else {
            alert("Reporte guardado.");
          }
        })
        .withFailureHandler(function (err) {
          console.error(err);
          alert("Error guardando el reporte: " + (err && err.message ? err.message : JSON.stringify(err)));
          $btn.prop('disabled', false).text('Enviar Reporte');
        })
        .saveReport(payload);
    }
  });
});

$("#citationForm").on("submit", function (e) {
  e.preventDefault();

  let formData = new FormData(this);
  let files = $("#citationAttachments")[0].files;

  // Convertir datos a objeto plano
  let data = {};
  formData.forEach((value, key) => {
    data[key] = value;
  });

  // 🔥 eliminar el campo original de tipo FileList
  delete data["citationAttachments"];

  // Procesar adjuntos en base64
  let attachments = [];
  if (files.length > 0) {
    let promises = [];
    for (let file of files) {
      promises.push(
        new Promise((resolve) => {
          let reader = new FileReader();
          reader.onload = function (e) {
            attachments.push({
              name: file.name,
              type: file.type,
              content: e.target.result.split(",")[1], // solo base64
            });
            resolve();
          };
          reader.readAsDataURL(file);
        })
      );
    }

    Promise.all(promises).then(() => {
      data["attachments"] = attachments;
      saveCitation(data);
    });
  } else {
    data["attachments"] = []; // 🔥 enviar siempre un array válido
    saveCitation(data);
  }
});

function saveCitation(data) {
  google.script.run
    .withSuccessHandler((res) => {
      alert("✅ Citación creada con ID: " + res.id);
      $("#citationForm").trigger("reset");
      $("#citationFormModal").modal("hide");
    })
    .withFailureHandler((err) => {
      console.error("❌ Error:", err);
      alert("Error al guardar la citación.");
    })
    .saveCitation(data);
}





        
        // --- Lógica del click del login ---
        $("#iniciarseion").on("click", function(e) {
            e.preventDefault();
            let usuarioRegistrado = {
                correoDeUsuario: $('#loginEmail').val(),
                contrasenaDeUsuario: $('#loginPassword').val()
            };

            google.script.run
                .withSuccessHandler(function(userData) {
                    if (userData.estado === "No Autorizado" || userData.estado === "Contraseña incorrecta") {
                        alert("Error de inicio de sesión: " + userData.estado);
                    } else {
                        $('#loginView').addClass('hidden');
                        $('#mainView').removeClass('hidden');

                        $('#userName').text(userData.nombre);
                        $('#userRole').text(userData.rol);
                        $('#userInitials').text(userData.nombre.split(' ').map(n => n[0]).join('').toUpperCase());
                        
                        // Ocultar todas las vistas antes de mostrar la correcta
                        $('#studentView, #teacherView, #staffView').addClass('hidden');
                        
                        if (userData.rol === 'Estudiante') {
                            $('#studentView').removeClass('hidden');
                            $('#userCourse').text('Curso: ' + userData.curso).removeClass('hidden');
                            $('#studentCitationsSection, #studentReportsSection').addClass('hidden');
                            sessionStorage.setItem('userData', JSON.stringify(userData));
                        } else if (userData.rol === 'Profesor') {
                            $('#teacherView').removeClass('hidden');
                            $('#userCourse').text('').addClass('hidden');
                            $('#teacherCitationsSection').addClass('hidden');
                            sessionStorage.setItem('userData', JSON.stringify(userData));
                        } else if (userData.rol === 'Funcionario') {
                            $('#staffView').removeClass('hidden');
                            $('#userCourse').text('').addClass('hidden');
                            $('#staffReportsSection').addClass('hidden');
                            sessionStorage.setItem('userData', JSON.stringify(userData));
                        }
                    }
                })
                .withFailureHandler(function(error) {
                    console.error("Error al llamar a la función del servidor:", error);
                    alert("Ocurrió un error inesperado. Por favor, inténtelo de nuevo.");
                })
                .iniciaSesion(usuarioRegistrado);
        });

        // --- Lógica para mostrar las tablas y métricas dinámicamente ---

        // Escucha el clic en el card de Citaciones del estudiante
        $('#studentCitationsCard').on('click', function() {
            $('#studentReportsSection').addClass('hidden');
            $('#studentCitationsSection').removeClass('hidden');
            const userData = JSON.parse(sessionStorage.getItem('userData'));
            if (userData && userData.citaciones) {
                updateStudentCitationMetrics(userData.citaciones);
                initializeStudentCitationsDatatable(userData.citaciones);
            }
        });

        // Escucha el clic en el card de Reportes del estudiante
        $('#studentReportsCard').on('click', function() {
            $('#studentCitationsSection').addClass('hidden');
            $('#studentReportsSection').removeClass('hidden');
            const userData = JSON.parse(sessionStorage.getItem('userData'));
            if (userData && userData.reportes) {
                updateStudentReportMetrics(userData.reportes);
                initializeStudentReportsDatatable(userData.reportes);
            }
        });
        
        // Escucha el clic en el card de Citaciones del profesor
        $('#teacherCitationsCard').on('click', function() {
            $('#teacherCitationsSection').removeClass('hidden');
            const userData = JSON.parse(sessionStorage.getItem('userData'));
            if (userData && userData.citaciones) {
                updateTeacherCitationMetrics(userData.citaciones);
                initializeTeacherCitationsDatatable(userData.citaciones);
            }
        });

        // Escucha el clic en el card de Reportes del funcionario
        $('#staffReportsCard').on('click', function() {
            $('#staffReportsSection').removeClass('hidden');
            const userData = JSON.parse(sessionStorage.getItem('userData'));
            if (userData && userData.reportes) {
                updateStaffReportMetrics(userData.reportes);
                initializeStaffReportsDatatable(userData.reportes);
            }
        });

        // Botón para abrir el modal de citación (para profesores)
        $('#openCitationFormBtn').on('click', function() {
            var myModal = new bootstrap.Modal(document.getElementById('citationFormModal'));
            myModal.show();
        });
        
        // Botón para abrir el modal de reporte de daños (para estudiantes)
        $('#openmodalFormBtn').on('click', function() {
            var myModal = new bootstrap.Modal(document.getElementById('reportFormModal'));
            myModal.show();

            $('#reportFormModal').on('shown.bs.modal', function () {
                $('#damageLocation').select2({
                    placeholder: "Selecciona una ubicación",
                    dropdownParent: $('#reportFormModal')
                });
                getLocation();
            });
        });

        // --- Funciones para cerrar los modales ---
        // La funcionalidad de cerrar ya está manejada por Bootstrap con data-bs-dismiss="modal"
        // No es necesario el código de .on('click', function(){...})

        // --- Lógica de geolocalización ---
        function getLocation() {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(function(position) {
                    $('#damageLat').val(position.coords.latitude);
                    $('#damageLon').val(position.coords.longitude);
                }, function(error) {
                    console.error("Error al obtener la ubicación: ", error);
                });
            } else {
                console.log("La geolocalización no es compatible con este navegador.");
            }
        }
    });

    // Funciones para actualizar las métricas
    function updateStudentCitationMetrics(data) {
        const pending = data.filter(c => c.estado === 'Pendiente').length;
        const completed = data.filter(c => c.estado === 'Atendida').length;
        const failed = data.filter(c => c.estado === 'Fallida').length;
        $('#pendingCitationsMetric').text(pending);
        $('#completedCitationsMetric').text(completed);
        $('#failedCitationsMetric').text(failed);
        $('#totalCitationsMetric').text(data.length);
    }

    function updateStudentReportMetrics(data) {
        const inProgress = data.filter(r => r.estado === 'En Revisión').length;
        const attended = data.filter(r => r.estado === 'Atendido').length;
        const cancelled = data.filter(r => r.estado === 'Cancelado').length;
        $('#inProgressReportsMetric').text(inProgress);
        $('#attendedReportsMetric').text(attended);
        $('#cancelledReportsMetric').text(cancelled);
        $('#totalReportsMetric').text(data.length);
    }

    function updateTeacherCitationMetrics(data) {
        const total = data.length;
        const unconfirmed = data.filter(c => c.estado === 'Por Confirmar').length;
        const rescheduled = data.filter(c => c.estado === 'Reprogramada').length;
        const completed = data.filter(c => c.estado === 'Atendida').length;
        const compliance = total > 0 ? ((completed / total) * 100).toFixed(0) : 0;
        
        $('#totalTeacherCitationsMetric').text(total);
        $('#unconfirmedCitationsMetric').text(unconfirmed);
        $('#rescheduledCitationsMetric').text(rescheduled);
        $('#complianceMetric').text(compliance + '%');
        $('#createCitationBtn').removeClass('hidden');
    }

    function updateStaffReportMetrics(data) {
        const pending = data.filter(r => r.estado === 'En Revisión').length;
        const inProgress = data.filter(r => r.estado === 'En Proceso').length;
        const resolved = data.filter(r => r.estado === 'Resuelto').length;
        const total = data.length;
        
        $('#pendingStaffReportsMetric').text(pending);
        $('#inProgressStaffReportsMetric').text(inProgress);
        $('#resolvedStaffReportsMetric').text(resolved);
        $('#totalStaffReportsMetric').text(total);
    }

    // Funciones para ocultar las tablas y volver a los cards
    function hideStudentTables() {
        $('#studentCitationsSection, #studentReportsSection').addClass('hidden');
    }

    function hideStaffTables(role) {
        if (role === 'teacher') {
            $('#teacherCitationsSection').addClass('hidden');
        } else if (role === 'staff') {
            $('#staffReportsSection').addClass('hidden');
        }
    }

    // --- Inicialización de DataTables ---
    function initializeStudentCitationsDatatable(citationsData) {
        if ($.fn.DataTable.isDataTable('#citationsDataTable')) {
            $('#citationsDataTable').DataTable().destroy();
        }
        $('#citationsDataTable').DataTable({
            data: citationsData,
            columns: [
                { title: "ID", data: "id" },
                { title: "Fecha", data: "fecha" },
                { title: "Motivo", data: "motivo" },
                { 
                    title: "Estado", 
                    data: "estado", 
                    render: function(data) {
                        const statusClass = {
                            'Pendiente': 'bg-yellow-100 text-yellow-800',
                            'Atendida': 'bg-green-100 text-green-800',
                            'Fallida': 'bg-red-100 text-red-800'
                        };
                        return `<span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusClass[data]}">${data}</span>`;
                    }
                },
                { 
                    title: "Acciones", 
                    data: null, 
                    render: function (data, type, row) {
                        return `<button onclick="openCitationDetail('${row.id}')" class="text-blue-600 hover:text-blue-900"><i class="fas fa-eye"></i></button>`;
                    }
                }
            ],
            responsive: true
        });
    }

    function initializeStudentReportsDatatable(reportsData) {
        if ($.fn.DataTable.isDataTable('#reportsDataTable')) {
            $('#reportsDataTable').DataTable().destroy();
        }
        $('#reportsDataTable').DataTable({
            data: reportsData,
            columns: [
                { title: "ID", data: "id" },
                { title: "Daño", data: "dano" },
                { title: "Ubicación", data: "ubicacion" },
                { 
                    title: "Estado", 
                    data: "estado",
                    render: function(data) {
                        const statusClass = {
                            'En Revisión': 'bg-yellow-100 text-yellow-800',
                            'Atendido': 'bg-green-100 text-green-800',
                            'Cancelado': 'bg-red-100 text-red-800'
                        };
                        return `<span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusClass[data]}">${data}</span>`;
                    }
                },
                { 
                    title: "Acciones", 
                    data: null, 
                    render: function (data, type, row) {
                        return `<button onclick="openReportDetail('${row.id}')" class="text-blue-600 hover:text-blue-900"><i class="fas fa-info-circle"></i></button>`;
                    }
                }
            ],
            responsive: true
        });
    }

    function initializeTeacherCitationsDatatable(citationsData) {
        if ($.fn.DataTable.isDataTable('#teacherCitationsDataTable')) {
            $('#teacherCitationsDataTable').DataTable().destroy();
        }
        $('#teacherCitationsDataTable').DataTable({
            data: citationsData,
            columns: [
                { title: "ID", data: "id" },
                { title: "Fecha", data: "fecha" },
                { title: "Motivo", data: "motivo" },
                { 
                    title: "Estado", 
                    data: "estado",
                    render: function(data) {
                        const statusClass = {
                            'Por Confirmar': 'bg-blue-100 text-blue-800',
                            'Atendida': 'bg-green-100 text-green-800',
                            'Reprogramada': 'bg-yellow-100 text-yellow-800'
                        };
                        return `<span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusClass[data]}">${data}</span>`;
                    }
                },
                { 
                    title: "Acciones", 
                    data: null, 
                    render: function (data, type, row) {
                        return `<button onclick="openCitationCrud('${row.id}')" class="text-blue-600 hover:text-blue-900"><i class="fas fa-edit"></i></button>`;
                    }
                }
            ],
            responsive: true
        });
    }

    function initializeStaffReportsDatatable(reportsData) {
        if ($.fn.DataTable.isDataTable('#staffReportsDataTable')) {
            $('#staffReportsDataTable').DataTable().destroy();
        }
        $('#staffReportsDataTable').DataTable({
            data: reportsData,
            columns: [
                { title: "ID", data: "id" },
                { title: "Daño", data: "dano" },
                { title: "Ubicación", data: "ubicacion" },
                { 
                    title: "Estado", 
                    data: "estado",
                    render: function(data) {
                        const statusClass = {
                            'En Revisión': 'bg-yellow-100 text-yellow-800',
                            'En Proceso': 'bg-blue-100 text-blue-800',
                            'Resuelto': 'bg-green-100 text-green-800'
                        };
                        return `<span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusClass[data]}">${data}</span>`;
                    }
                },
                { 
                    title: "Acciones", 
                    data: null, 
                    render: function (data, type, row) {
                        return `<button onclick="openReportCrud('${row.id}')" class="text-blue-600 hover:text-blue-900"><i class="fas fa-tasks"></i></button>`;
                    }
                }
            ],
            responsive: true
        });
    }
</script>