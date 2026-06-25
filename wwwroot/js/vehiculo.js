$(document).ready(function () {

    cargarVehiculos();
    cargarClientes();

});
function cargarVehiculos() {

    $.get("/Vehiculo/GetVehiculos", function (data) {

        $("#tblVehiculos").DataTable({

            destroy: true,
            data: data,
            language: {
                url: "https://cdn.datatables.net/plug-ins/2.3.2/i18n/es-ES.json"
            },
            columns: [

                { data: "idVehiculo" },
                { data: "placa" },
                { data: "marca" },
                { data: "modelo" },
                { data: "nombreCliente" },

                {
                    data: "idVehiculo",
                    render: function (data) {

                        return `
                            <button class="btn btn-warning btn-sm"
                                onclick="obtenerVehiculo(${data})">
                                Editar
                            </button>

                            <button class="btn btn-danger btn-sm"
                                onclick="eliminarVehiculo(${data})">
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

        $("#Cliente").empty();

        $("#Cliente").append(
            `<option value="">Seleccione</option>`
        );

        data.forEach(cliente => {

            $("#Cliente").append(
                `<option value="${cliente.idCliente}">
                    ${cliente.nombre} ${cliente.apellido}
                </option>`
            );

        });

    });
}

function cargarClientesEdit(idClienteSeleccionado) {

    $.get("/Cliente/GetClientes", function (data) {

        $("#ClienteEdit").empty();

        $("#ClienteEdit").append(
            '<option value="">Seleccione un cliente</option>'
        );

        $.each(data, function (i, cliente) {

            $("#ClienteEdit").append(
                `<option value="${cliente.idCliente}">
                    ${cliente.nombre} ${cliente.apellido}
                </option>`
            );
        });

        $("#ClienteEdit").val(idClienteSeleccionado);
    });
}

function crearVehiculo() {

    let idCliente = $("#Cliente").val();
    let placa = $("#txtPlaca").val().trim();
    let marca = $("#txtMarca").val().trim();
    let modelo = $("#txtModelo").val().trim();

    if (
        idCliente === "" ||
        placa === "" ||
        marca === "" ||
        modelo === ""
    ) 

    
    if (idCliente == "") {

        Swal.fire({
            icon: "warning",
            title: "Validación",
            text: "Debe seleccionar a un cliente"
        });

        return;
    }

    if (placa.length !== 6) {

        Swal.fire({
            icon: "warning",
            title: "Validación",
            text: "La placa debe tener exactamente 6 caracteres"
        });

        return;
    }

    if (marca.length < 3) {

        Swal.fire({
            icon: "warning",
            title: "Validación",
            text: "La marca debe tener mínimo 3 caracteres"
        });

        return;
    }

    if (modelo.length < 4) {

        Swal.fire({
            icon: "warning",
            title: "Validación",
            text: "El modelo debe tener mínimo 4 caracteres"
        });

        return;
    }

    let vehiculo = {
        idCliente,
        placa,
        marca,
        modelo
    };

    $.ajax({

        url: "/Vehiculo/CreateVehiculo",
        type: "POST",
        data: vehiculo,

        success: function () {

            Swal.fire({
                icon: "success",
                title: "Vehículo registrado"
            });

            limpiarFormularioVehiculo();

            $("#modalCrearVehiculo").modal("hide");

            cargarVehiculos();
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

function obtenerVehiculo(id) {

    $.get(`/Vehiculo/GetVehiculoById?id=${id}`, function (vehiculo) {

        $("#txtIdVehiculoEdit").val(vehiculo.idVehiculo);
        $("#ClienteEdit").val(vehiculo.idCliente);
        $("#txtPlacaEdit").val(vehiculo.placa);
        $("#txtMarcaEdit").val(vehiculo.marca);
        $("#txtModeloEdit").val(vehiculo.modelo);

        cargarClientesEdit(vehiculo.idCliente);

        $("#modalEditarVehiculo").modal("show");
    });
}

function actualizarVehiculo() {

    let vehiculo = {

        idVehiculo: $("#txtIdVehiculoEdit").val(),
        placa: $("#txtPlacaEdit").val(),
        marca: $("#txtMarcaEdit").val(),
        modelo: $("#txtModeloEdit").val(),
        idCliente: $("#ClienteEdit").val()
    };

    $.post("/Vehiculo/UpdateVehiculo",
        vehiculo,
        function () {

            Swal.fire({
                icon: "success",
                title: "Vehículo actualizado"
            });

            $("#modalEditarVehiculo").modal("hide");

            cargarVehiculos();
        });
}

function eliminarVehiculo(id) {

    Swal.fire({

        title: "¿Desea eliminar el vehículo?",
        icon: "warning",

        showCancelButton: true,

        confirmButtonText: "Sí",
        cancelButtonText: "No"

    }).then((result) => {

        if (result.isConfirmed) {

            $.ajax({

                url: "/Vehiculo/DeleteVehiculo?id=" + id,
                type: "POST",

                success: function () {

                    Swal.fire({
                        icon: "success",
                        title: "Vehículo eliminado"
                    });

                    cargarVehiculos();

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

function limpiarFormularioVehiculo() {

    $("#Cliente").val("");
    $("#txtPlaca").val("");
    $("#txtMarca").val("");
    $("#txtModelo").val("");

}