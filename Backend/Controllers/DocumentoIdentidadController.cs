using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using System.Data;
using Backend.Data;
using Backend.Models;

namespace Backend.Controllers
{
    [ApiController]
    [Route("api/documentos")]
    public class DocumentoIdentidadController : ControllerBase
    {
        private readonly DbConnectionFactory _factory;

        public DocumentoIdentidadController(DbConnectionFactory factory)
        {
            _factory = factory;
        }

        

        [HttpGet]
        public IActionResult GetActivos()
        {
            using var conn = _factory.CreateConnection();

            var cmd = new SqlCommand("sp_ListarDocumentosActivos", conn);
            cmd.CommandType = CommandType.StoredProcedure;

            conn.Open();
            var reader = cmd.ExecuteReader();

            var lista = new List<DocumentoIdentidad>();

            while (reader.Read())
            {
                lista.Add(new DocumentoIdentidad
                {
                    Id = (int)reader["Id"],
                    Nombre = reader["Nombre"].ToString(),
                    Longitud = (int)reader["Longitud"],
                    SoloNumeros = (bool)reader["SoloNumeros"]
                });
            }

            return Ok(lista);
        }
    }
}
