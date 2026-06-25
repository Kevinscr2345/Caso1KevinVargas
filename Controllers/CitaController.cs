using Caso1KevinVargas.BLL.Dtos;
using Caso1KevinVargas.BLL.Services.Cita;
using Microsoft.AspNetCore.Mvc;

namespace Caso1KevinVargas.Controllers
{
    public class CitaController : Controller
    {
        private readonly ICitaServicio _citaServicio;

        public CitaController(ICitaServicio citaServicio)
        {
            _citaServicio = citaServicio;
        }

        public IActionResult Index()
        {
            return View();
        }

        public async Task<IActionResult> GetCitas()
        {
            var respuesta = await _citaServicio.GetCitas();

            return Json(respuesta);
        }

        public async Task<IActionResult> GetCitaById(int id)
        {
            var respuesta = await _citaServicio.GetCitaById(id);

            return Json(respuesta);
        }

        [HttpPost]
        public async Task<IActionResult> CreateCita(CitaDTO cita)
        {
            try
            {
                await _citaServicio.CreateCita(cita);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost]
        public async Task<IActionResult> UpdateCita(CitaDTO cita)
        {
            try
            {
                await _citaServicio.UpdateCita(cita);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost]
        public async Task<IActionResult> DeleteCita(int id)
        {
            try
            {
                await _citaServicio.DeleteCita(id);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}