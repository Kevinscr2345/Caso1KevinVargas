using Caso1KevinVargas.BLL.Dtos;
using Caso1KevinVargas.BLL.Services.Vehiculo;
using Microsoft.AspNetCore.Mvc;

namespace Caso1KevinVargas.Controllers
{
    public class VehiculoController : Controller
    {
        private readonly IVehiculoServicio _vehiculoServicio;

        public VehiculoController(IVehiculoServicio vehiculoServicio)
        {
            _vehiculoServicio = vehiculoServicio;
        }

        public IActionResult Index()
        {
            return View();
        }

        public async Task<IActionResult> GetVehiculos()
        {
            return Json(await _vehiculoServicio.GetVehiculos());
        }

        public async Task<IActionResult> GetVehiculoById(int id)
        {
            return Json(await _vehiculoServicio.GetVehiculoById(id));
        }

        [HttpGet]
        public async Task<IActionResult> GetVehiculosPorCliente(int idCliente)
        {
            var vehiculos = await _vehiculoServicio.GetVehiculos();
            var lista = vehiculos
                .Where(v => v.IdCliente == idCliente)
                .ToList();

            return Json(lista);
        }

        [HttpPost]
        public async Task<IActionResult> CreateVehiculo(VehiculoDTO vehiculo)
        {
            try
            {
                await _vehiculoServicio.CreateVehiculo(vehiculo);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost]
        public async Task<IActionResult> UpdateVehiculo(VehiculoDTO vehiculo)
        {
            try
            {
                await _vehiculoServicio.UpdateVehiculo(vehiculo);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost]
        public async Task<IActionResult> DeleteVehiculo(int id)
        {
            try
            {
                await _vehiculoServicio.DeleteVehiculo(id);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
