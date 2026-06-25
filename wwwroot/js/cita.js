$(document).ready(function () {

    cargarCitas();
    cargarClientes();

    $("#ddlCliente").change(function () {

        let idCliente = $(this).val();
        cargarVehiculosPorCliente(idCliente);

    });

    $("#ddlClienteEdit").change(function () {

        let idCliente = $(this).val();
        cargarVehiculoEdit(idCliente);
    });
});

function cargarCitas() {

    $.get("/Cita/GetCitas", function (data) {

        $("#tblCitas").DataTable({

            destroy: true,language: {url: "https://cdn.datatables.net/plug-ins/2.3.2/i18n/es-ES.json"},
            data: data,
            columns: [

                { data: "idCita" },
                { data: "nombreCliente" },
                { data: "placaVehiculo" },
                {
                    data: "fechaCita",
                    render: function (data) {

                        return new Date(data).toLocaleDateString();
                    }
                },
                {
                    data: "estado",
                    render: function (data) {

                        switch (parseInt(data)) {

                            case 1:
                                return '<span class="badge bg-primary">Ingresada</span>';

                            case 2:
                                return '<span class="badge bg-danger">Cancelada</span>';

                            case 3:
                                return '<span class="badge bg-success">Finalizada</span>';

                            default:
                                return "";
                        }
                    }
                },
                {
                    data: "idCita",
                    render: function (data) {

                        return `
                            <button class="btn btn-warning btn-sm"
                                onclick="obtenerCita(${data})">
                                Editar
                            </button>

                            <button class="btn btn-danger btn-sm"
                                onclick="eliminarCita(${data})">
                                Eliminar
                            </button>
                        `;
                    }
                }
            ]
        });
    });
}

function cargarClientes() {

    $.get("/Cliente/GetClientes", function (data) {

        $("#ddlCliente").empty();

        $("#ddlCliente").append(
            '<option value="">Seleccione un cliente</option>'
        );

        $.each(data, function (i, cliente) {

            $("#ddlCliente").append(
                `<option value="${cliente.idCliente}">
                    ${cliente.nombre} ${cliente.apellido}
                </option>`

            );

        });

    });

}

function cargarVehiculosPorCliente(idCliente) {

    $.get("/Vehiculo/GetVehiculosPorCliente?idCliente=" + idCliente,

        function (data) {

            $("#ddlVehiculo").empty();

            $("#ddlVehiculo").append(
            );

            $.each(data, function (index, vehiculo) {

                $("#ddlVehiculo").append(
                    `<option value="${vehiculo.idVehiculo}">
                        ${vehiculo.placa}
                    </option>`
                );

            });
            if (data.length === 1) {
                $("#ddlVehiculo").val(data[0].idVehiculo);
            }

        });
}

function crearCita() {

    let cita = {

        idCliente: $("#ddlCliente").val(),
        idVehiculo: $("#ddlVehiculo").val(),
        fechaCita: $("#txtFechaCita").val(),
        estado: $("#ddlEstado").val()

    };

    if (
        cita.idCliente == "" ||
        cita.idVehiculo == "" ||
        cita.fechaCita == ""
    ) {

        Swal.fire({
            icon: "warning",
            title: "Validación",
            text: "Todos los campos son obligatorios"
        });

        return;
    }

    $.ajax({

        url: "/Cita/CreateCita",
        type: "POST",
        data: cita,

        success: function () {

            Swal.fire({
                icon: "success",
                title: "Cita registrada"
            });

            document.getElementById("frmCrearCita").reset();

            bootstrap.Modal.getInstance(
                document.getElementById("modalCrearCita")
            ).hide();

            cargarCitas();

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

function obtenerCita(id) {

    $.get("/Cita/GetCitaById?id=" + id, function (cita) {

        $("#txtIdCitaEdit").val(cita.idCita);
        $("#txtFechaCitaEdit").val(cita.fechaCita.split("T")[0]);
        $("#ddlEstadoEdit").val(cita.estado);

        cargarClientesEdit(cita.idCliente);

        const modal = new bootstrap.Modal(
            document.getElementById("modalEditarCita")
        );

        modal.show();
    });
}

function cargarClientesEdit(idClienteSeleccionado) {

    $.get("/Cliente/GetClientes", function (data) {

        $("#ddlClienteEdit").empty();

        $("#ddlClienteEdit").append(
            '<option value="">Seleccione un cliente</option>'
        );

        $.each(data, function (i, cliente) {

            $("#ddlClienteEdit").append(
                `<option value="${cliente.idCliente}">
                    ${cliente.nombre} ${cliente.apellido}
                </option>`
            );

        });

        $("#ddlClienteEdit").val(idClienteSeleccionado);

        cargarVehiculoEdit(idClienteSeleccionado);
    });
}

function cargarVehiculoEdit(idCliente) {

    $.get("/Vehiculo/GetVehiculosPorCliente?idCliente=" + idCliente,

        function (data) {

            if (data.length > 0) {

                $("#txtIdVehiculoEdit").val(data[0].idVehiculo);

                $("#txtVehiculoEdit").val(data[0].placa);

            }
            else {

                $("#txtIdVehiculoEdit").val("");
                $("#txtVehiculoEdit").val("");

            }
        });
}

function actualizarCita() {

    let cita = {

        idCita: $("#txtIdCitaEdit").val(),
        idCliente: $("#ddlClienteEdit").val(),
        idVehiculo: $("#txtIdVehiculoEdit").val(),
        fechaCita: $("#txtFechaCitaEdit").val(),
        estado: $("#ddlEstadoEdit").val()

    };

    $.post("/Cita/UpdateCita",

        cita,function () {

            Swal.fire({

                icon: "success",
                title: "Cita actualizada"

            });

            bootstrap.Modal.getInstance(
                document.getElementById("modalEditarCita")
            ).hide();

            cargarCitas();

        });
}
    $.post("/Cita/UpdateCita",

        cita,function () {

            Swal.fire({
                icon: "success",
                title: "Cita actualizada"

            });

            bootstrap.Modal.getInstance(
                document.getElementById("modalEditarCita")
            ).hide();

            cargarCitas();

    });

function eliminarCita(id) {

    Swal.fire({

        title: "¿Desea eliminar la cita?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí",
        cancelButtonText: "No"

    }).then((result) => {

        if (result.isConfirmed) {

            $.post("/Cita/DeleteCita?id=" + id,

                function () {

                    Swal.fire({
                        icon: "success",
                        title: "Cita eliminada"
                    });
                    cargarCitas();
                });
        }
    });
}
