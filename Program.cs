var builder = WebApplication.CreateBuilder(args);

var app = builder.Build();

// 先设置默认文件，再启用静态文件中间件
app.UseDefaultFiles();
app.UseStaticFiles();

// 如果没有找到文件，返回 index.html（SPA fallback）
app.Use(async (context, next) =>
{
    await next();

    if (context.Response.StatusCode == 404 && !Path.HasExtension(context.Request.Path.Value))
    {
        context.Request.Path = "/index.html";
        await next();
    }
});

// 记录监听地址，方便排查
var logger = app.Services.GetRequiredService<ILogger<Program>>();
logger.LogInformation("App running. Listening at: {Urls}", string.Join(", ", app.Urls));

app.MapGet("/health", () => Results.Text("ok"));

app.Run();
