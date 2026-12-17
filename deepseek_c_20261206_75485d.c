/* Swerep — обычная программа для Windows.
   Компиляция (MinGW): gcc swerep.c -o swerep.exe
   Запуск на Windows 8/10/11 (x86 или x64). */

#include <stdio.h>
#include <stdlib.h>
#include <windows.h>

int main(void) {
    // Заголовок окна консоли
    SetConsoleTitleA("Swerep OS — Console");

    // Цвета в консоли (опционально)
    HANDLE h = GetStdHandle(STD_OUTPUT_HANDLE);
    SetConsoleTextAttribute(h, FOREGROUND_GREEN | FOREGROUND_INTENSITY);

    printf("====================================\n");
    printf("   Swerep OS v1.0\n");
    printf("   Console Application\n");
    printf("====================================\n\n");

    SetConsoleTextAttribute(h, FOREGROUND_RED | FOREGROUND_GREEN | FOREGROUND_BLUE);
    printf("[System] Windows API подключён.\n");
    printf("[System] Текущая директория: ");

    char cwd[MAX_PATH];
    GetCurrentDirectoryA(MAX_PATH, cwd);
    printf("%s\n", cwd);

    printf("\nНажмите Enter для выхода...");
    getchar();
    return 0;
}