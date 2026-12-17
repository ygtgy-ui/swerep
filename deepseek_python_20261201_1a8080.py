"""Swerep: Python — оживитель, магазин, иконки, форматы, горячие клавиши, корзина.
П.6 — неизвестный формат всегда спрашивает пользователя."""
import json, socket, subprocess
from pathlib import Path

ICONS = Path("assets/icons")
TRASH = Path(".trash")
KNOWN = {".txt", ".png", ".jpg", ".pdf", ".mp4", ".mp3"}

def launch(path: str):
    return subprocess.Popen([path])

def icon(app_id: str) -> str:
    p = ICONS / f"{app_id}.png"
    return str(p if p.exists() else ICONS / "default.png")

def shortcuts():
    return [
        {"appId": "browser",  "title": "Браузер",  "iconPath": icon("browser")},
        {"appId": "store",    "title": "Магазин",  "iconPath": icon("store")},
        {"appId": "trash",    "title": "Корзина",  "iconPath": icon("trash")},
        {"appId": "settings", "title": "Настройки","iconPath": icon("settings")},
    ]

def resolve_format(path: str):
    ext = Path(path).suffix.lower()
    if ext in KNOWN:
        return {"format": ext, "ask_user": False}
    return {"format": ext, "ask_user": True,
            "question": f"Какой программой открыть {ext}?"}

def move_to_trash(path: str):
    TRASH.mkdir(exist_ok=True)
    src = Path(path)
    dst = TRASH / src.name
    src.rename(dst)
    return str(dst)

def main():
    s = socket.create_connection(("127.0.0.1", 7077))
    s.sendall(b'{"from":"launcher","op":"hello"}\n')
    buf = b""
    while True:
        chunk = s.recv(4096)
        if not chunk: break
        buf += chunk
        while b"\n" in buf:
            line, buf = buf.split(b"\n", 1)
            try: msg = json.loads(line)
            except json.JSONDecodeError: continue
            op = msg.get("op")
            if op == "list-shortcuts":
                reply = {"from": "launcher", "ok": True, "data": shortcuts()}
            elif op == "resolve-format":
                reply = {"from": "launcher", "ok": True,
                         "data": resolve_format(msg["payload"]["path"])}
            elif op == "trash-move":
                move_to_trash(msg["payload"]["path"])
                reply = {"from": "launcher", "ok": True}
            else:
                reply = {"from": "launcher", "ok": False, "error": "unknown op"}
            s.sendall((json.dumps(reply) + "\n").encode())

if __name__ == "__main__":
    main()