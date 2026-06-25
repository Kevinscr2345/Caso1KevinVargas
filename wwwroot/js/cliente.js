$(document).ready(function () {

    cargarClientes();

});
function cargarClientes() {

    $.get("/Cliente/GetClientes", function (data) {

        $("#tblClientes").DataTable({

            destroy: true,
            data: data,
            language: {
                url: "https://cdn.datatables.net/plug-ins/2.3.2/i18n/es-ES.json"
            },
            columns: [

                { data: "idCliente" },
                { data: "identificacion" },
                { data: "nombre" },
                { data: "apellido" },

                {
                    data: "fechaNacimiento",
                    render: function (data) {

                        return new Date(data).toLocaleDateString();
                    }
                },
                {
                    data: "idCliente",
                    render: function (data) {

                        return `
                            <button class="btn btn-warning btn-sm"
                                onclick="obtenerCliente(${data})">
                                Editar
                            </button>

                            <button class="btn btn-danger btn-sm"
                                onclick="eliminarCliente(${data})">
                                Eliminar
                            </button>
                        `;
                    }
                }
            ]
        });

    });
}

function crearCliente() {

    let identificacion = $("#txtIdentificacion").val().trim();
    let nombre = $("#txtNombre").val().trim();
    let apellido = $("#txtApellido").val().trim();
    let fechaNacimiento = $("#txtFechaNacimiento").val();

    if (
        identificacion === "" ||
        nombre === "" ||
        apellido === "" ||
        fechaNacimiento === ""
    ) {

        Swal.fire({
            icon: "warning",
            title: "Validación",
            text: "Todos los campos son obligatorios"
        });

        return;
    }

    if (identificacion.length !== 9) {

        Swal.fire({
            icon: "warning",
            title: "Validación",
            text: "La identificación debe tener exactamente 9 dígitos"
        });

        return;
    }

    if (nombre.length < 3) {

        Swal.fire({
            icon: "warning",
            title: "Validación",
            text: "El nombre debe tener mínimo 3 caracteres"
        });

        return;
    }

    if (apellido.length < 4) {

        Swal.fire({
            icon: "warning",
            title: "Validación",
            text: "El apellido debe tener mínimo 4 caracteres"
        });

        return;
    }

    let cliente = {

        identificacion,
        nombre,
        apellido,
        fechaNacimiento
    };

    $.ajax({

        url: "/Cliente/CreateCliente",
        type: "POST",
        data: cliente,

        success: function () {

            Swal.fire({
                icon: "success",
                title: "Cliente registrado"
            });

            limpiarFormularioCliente();

            $("#modalCrearCliente").modal("hide");

            cargarClientes();
        },

        error: function (xhr) {

            Swal.fire({
                icon: "error",
                title: "Error",
                text: xhr.responseText
            });
        }
    });
}

function obtenerCliente(id) {

    $.get(`/Cliente/GetClienteById?id=${id}`, function (cliente) {

        $("#txtIdClienteEdit").val(cliente.idCliente);
        $("#txtIdentificacionEdit").val(cliente.identificacion);
        $("#txtNombreEdit").val(cliente.nombre);
        $("#txtApellidoEdit").val(cliente.apellido);

        let fecha = cliente.fechaNacimiento.split("T")[0];

        $("#txtFechaNacimientoEdit").val(fecha);

        $("#modalEditarCliente").modal("show");
    });
}

function actualizarCliente() {

    let cliente = {

        idCliente: $("#txtIdClienteEdit").val(),
        identificacion: $("#txtIdentificacionEdit").val(),
        nombre: $("#txtNombreEdit").val(),
        apellido: $("#txtApellidoEdit").val(),
        fechaNacimiento: $("#txtFechaNacimientoEdit").val()
    };

    $.post("/Cliente/UpdateCliente",
        cliente,
        function () {

            Swal.fire({
                icon: "success",
                title: "Cliente actualizado"
            });

            $("#modalEditarCliente").modal("hide");

            cargarClientes();
        });
}

function eliminarCliente(id) {

    Swal.fire({

        title: "¿Desea eliminar el cliente?",
        icon: "warning",

        showCancelButton: true,

        confirmButtonText: "Sí",
        cancelButtonText: "No"

    }).then((result) => {

        if (result.isConfirmed) {

            $.ajax({

                url: "/Cliente/DeleteCliente?id=" + id,
                type: "POST",

                success: function () {

                    Swal.fire({
                        icon: "success",
                        title: "Cliente eliminado"
                    });

                    cargarClientes();

                },

                error: function (xhr) {

                    Swal.fire({
                        icon: "error",
                        title: "No se pudo eliminar",
                        text: xhr.responseText
                    });

                }

            });
        }
    });
}


function soloLetras(e) {

    let tecla = e.key;

    let regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

    if (!regex.test(tecla)) {

        e.preventDefault();

    }
}

function limpiarFormularioCliente() {

    $("#txtIdentificacion").val("");
    $("#txtNombre").val("");
    $("#txtApellido").val("");
    $("#txtFechaNacimiento").val("");

}