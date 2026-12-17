/* Swerep: C# — действия. П.3: первым принимает клик → C++. */
using System;
using System.Collections.Generic;
using System.IO;
using System.Net.Sockets;
using System.Text;
using System.Text.Json;

namespace Swerep {

public sealed class Actions {
    private readonly Dictionary<string,string> _accounts = new();
    private readonly TcpClient _bus;

    public Actions(TcpClient bus) { _bus = bus; }

    public void Register(string user, string pin) => _accounts[user] = pin;
    public bool Check(string user, string pin) =>
        _accounts.TryGetValue(user, out var p) && p == pin;

    public void OnClick(int x, int y, string target) {
        var msg = JsonSerializer.Serialize(new {
            from = "actions", to = "engine", op = "click",
            payload = new { x, y, target }
        });
        Send(msg);
    }

    public void OnOpenApp(string appId) {
        var msg = JsonSerializer.Serialize(new {
            from = "actions", to = "launcher", op = "launch",
            payload = new { appId }
        });
        Send(msg);
    }

    private void Send(string json) {
        var s = _bus.GetStream();
        var b = Encoding.UTF8.GetBytes(json + "\n");
        s.Write(b, 0, b.Length);
    }
}

class Program {
    static void Main() {
        using var tcp = new TcpClient("127.0.0.1", 7077);
        var a = new Actions(tcp);
        a.Register("user", "0000");
        Console.WriteLine("[C#] готов, аккаунт user:0000");

        var r = new StreamReader(tcp.GetStream());
        string? line;
        while ((line = r.ReadLine()) != null) {
            if (line.Contains("\"op\":\"click\"")) a.OnClick(0, 0, "shortcut");
        }
    }
}
}