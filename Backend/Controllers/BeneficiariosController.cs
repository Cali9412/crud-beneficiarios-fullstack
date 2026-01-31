using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using System.Data;
using Backend.Data;
using Backend.Models;

namespace Backend.Controllers;

[ApiController]
[Route("api/beneficiarios")]
public class BeneficiariosController : ControllerBase
{
    private readonly DbConnectionFactory _factory;

    public BeneficiariosController(DbConnectionFactory factory)
    {
        _factory = factory;
    }

    // GET: api/beneficiarios
    [HttpGet]
    public IActionResult Get()
    {
        using var conn = _factory.CreateConnection();
        var cmd = new SqlCommand("sp_ListarBeneficiarios", conn);
        cmd.CommandType = CommandType.StoredProcedure;

        conn.Open();
        var reader = cmd.ExecuteReader();

        var lista = new List<object>();

        while (reader.Read())
        {
            lista.Add(new
            {
                Id = reader["Id"],
                Nombres = reader["Nombres"],
                Apellidos = reader["Apellidos"],
                TipoDocumento = reader["TipoDocumento"],
                NumeroDocumento = reader["NumeroDocumento"],
                FechaNacimiento = reader["FechaNacimiento"],
                Sexo = reader["Sexo"]
            });
        }

        return Ok(lista);
    }

    // POST: api/beneficiarios
    [HttpPost]
    public IActionResult Crear(Beneficiario b)
    {
        using var conn = _factory.CreateConnection();
        var cmd = new SqlCommand("sp_CrearBeneficiario", conn);
        cmd.CommandType = CommandType.StoredProcedure;

        cmd.Parameters.AddWithValue("@Nombres", b.Nombres);
        cmd.Parameters.AddWithValue("@Apellidos", b.Apellidos);
        cmd.Parameters.AddWithValue("@DocumentoIdentidadId", b.DocumentoIdentidadId);
        cmd.Parameters.AddWithValue("@NumeroDocumento", b.NumeroDocumento);
        cmd.Parameters.AddWithValue("@FechaNacimiento", b.FechaNacimiento);
        cmd.Parameters.AddWithValue("@Sexo", b.Sexo);

        conn.Open();
        cmd.ExecuteNonQuery();

        return Ok(new { mensaje = "Beneficiario creado correctamente" });
    }

    // PUT: api/beneficiarios/{id}
    [HttpPut("{id}")]
    public IActionResult Actualizar(int id, Beneficiario b)
    {
        using var conn = _factory.CreateConnection();
        var cmd = new SqlCommand("sp_ActualizarBeneficiario", conn);
        cmd.CommandType = CommandType.StoredProcedure;

        cmd.Parameters.AddWithValue("@Id", id);
        cmd.Parameters.AddWithValue("@Nombres", b.Nombres);
        cmd.Parameters.AddWithValue("@Apellidos", b.Apellidos);
        cmd.Parameters.AddWithValue("@DocumentoIdentidadId", b.DocumentoIdentidadId);
        cmd.Parameters.AddWithValue("@NumeroDocumento", b.NumeroDocumento);
        cmd.Parameters.AddWithValue("@FechaNacimiento", b.FechaNacimiento);
        cmd.Parameters.AddWithValue("@Sexo", b.Sexo);

        conn.Open();
        cmd.ExecuteNonQuery();

        return Ok(new { mensaje = "Beneficiario actualizado" });
    }

    // DELETE: api/beneficiarios/{id}
    [HttpDelete("{id}")]
    public IActionResult Eliminar(int id)
    {
        using var conn = _factory.CreateConnection();
        var cmd = new SqlCommand("sp_EliminarBeneficiario", conn);
        cmd.CommandType = CommandType.StoredProcedure;

        cmd.Parameters.AddWithValue("@Id", id);

        conn.Open();
        cmd.ExecuteNonQuery();

        return Ok(new { mensaje = "Beneficiario eliminado" });
    }
}
