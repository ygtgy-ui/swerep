# 1. Ядро первым
./build/swerep-core &

# 2. Память
./build/swerep-memory &

# 3. Модули
./build/swerep-windows &
./build/swerep-engine &
java -cp build/java swerep.Main &
java -jar build/swerep-commands.jar &
dotnet build/csharp/swerep.dll &
python3 core/python/main.py &

# UI
python3 -m http.server 8080 --directory build/ui
# открыть http://localhost:8080

# Остановка — П.5: Kotlin → Rust → C
kill %6   # commands (Kotlin) — отдаёт «shutdown»
kill %2   # memory (Rust) — flush
kill %1   # core (C) — завершает