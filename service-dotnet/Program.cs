using Microsoft.Data.SqlClient;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(o => o.AddDefaultPolicy(p => p.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader()));
var app = builder.Build();
app.UseCors();

string connStr = builder.Configuration.GetConnectionString("DefaultConnection")!;

app.MapGet("/api/orders", async () =>
{
    var orders = new List<object>();
    using var conn = new SqlConnection(connStr);
    await conn.OpenAsync();

    var initSql = @"
        IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='orders' AND xtype='U')
        CREATE TABLE orders (user_id INT, product_id INT, quantity INT);
        IF NOT EXISTS (SELECT 1 FROM orders)
        INSERT INTO orders (user_id, product_id, quantity) VALUES (1, 1, 2), (2, 2, 1);
    ";
    using (var initCmd = new SqlCommand(initSql, conn))
    {
        await initCmd.ExecuteNonQueryAsync();
    }

    using var cmd = new SqlCommand("SELECT user_id, product_id, quantity FROM orders", conn);
    using var reader = await cmd.ExecuteReaderAsync();
    while (await reader.ReadAsync())
    {
        orders.Add(new
        {
            user_id = reader.GetInt32(0),
            product_id = reader.GetInt32(1),
            quantity = reader.GetInt32(2)
        });
    }

    return Results.Ok(orders);
});

app.Run("http://0.0.0.0:8080");
