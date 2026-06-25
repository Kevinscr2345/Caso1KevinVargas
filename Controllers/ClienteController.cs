using Caso1KevinVargas.BLL.Dtos;
using Caso1KevinVargas.BLL.Services.Cita;
using Microsoft.AspNetCore.Mvc;

namespace Caso1KevinVargas.Controllers
{
    public class ClienteController : Controller
    {
        private readonly IClienteServicio _clienteServicio;

        public ClienteController(IClienteServicio clienteServicio)
        {
            _clienteServicio = clienteServicio;
        }

        public IActionResult Index()
        {
            return View();
        }

        public async Task<IActionResult> GetClientes()
        {
            var respuesta = await _clienteServicio.GetClientes();

            return Json(respuesta);
        }

        public async Task<IActionResult> GetClienteById(int id)
        {
            var respuesta = await _clienteServicio.GetClienteById(id);

            return Json(respuesta);
        }

        [HttpPost]
        public async Task<IActionResult> CreateCliente(ClienteDTO cliente)
        {
            try
            {
                bool respuesta = await _clienteServicio.CreateCliente(cliente);

                return Json(new
                {
                    success = true,
                    mensaje = "Cliente registrado correctamente"
                });
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost]
        public async Task<IActionResult> UpdateCliente(ClienteDTO cliente)
        {
            var respuesta = await _clienteServicio.UpdateCliente(cliente);

            return Json(respuesta);
        }

        [HttpPost]
        public async Task<IActionResult> DeleteCliente(int id)
        {
            try
            {
                await _clienteServicio.DeleteCliente(id);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
