CREATE PROCEDURE sp_ListarDocumentosActivos
AS
BEGIN
    SELECT * FROM DocumentoIdentidad WHERE Activo = 1;
END
GO

CREATE PROCEDURE sp_ListarBeneficiarios
AS
BEGIN
    SELECT b.*, d.Nombre AS TipoDocumento
    FROM Beneficiario b
    JOIN DocumentoIdentidad d ON b.DocumentoIdentidadId = d.Id;
END
GO
