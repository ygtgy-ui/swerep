/* Swerep: C++ — браузер, клики, тест процессора. П.3 — после C#. */
#include <iostream>
#include <string>
#include <sstream>
#include <sys/socket.h>
#include <arpa/inet.h>
#include <unistd.h>

namespace swerep {

struct ClickEvent { int x, y; std::string target; };

class Engine {
public:
    void handleClick(const ClickEvent& e) {
        std::cout << "[C++] click " << e.x << "," << e.y
                  << " target=" << e.target << "\n";
    }
    bool cpuTest() {
        volatile long s = 0;
        for (long i = 0; i < 1000000; ++i) s += i;
        return true;
    }
    void loadPage(const std::string& url) {
        std::cout << "[C++] browser navigate " << url << "\n";
    }
};

}

int main() {
    swerep::Engine eng;
    int fd = socket(AF_INET, SOCK_STREAM, 0);
    struct sockaddr_in a{};
    a.sin_family = AF_INET;
    a.sin_port = htons(7077);
    a.sin_addr.s_addr = inet_addr("127.0.0.1");
    if (connect(fd, (struct sockaddr*)&a, sizeof(a)) < 0) {
        perror("connect"); return 1;
    }
    const char* hello = "{\"from\":\"engine\",\"op\":\"hello\"}\n";
    write(fd, hello, strlen(hello));

    char buf[4096];
    while (true) {
        ssize_t n = read(fd, buf, sizeof(buf) - 1);
        if (n <= 0) break;
        buf[n] = 0;
        std::string line(buf);
        if (line.find("\"op\":\"click\"") != std::string::npos) {
            swerep::ClickEvent e{0, 0, "shortcut"};
            eng.handleClick(e);
            const char* r = "{\"from\":\"engine\",\"ok\":true}\n";
            write(fd, r, strlen(r));
        }
    }
    close(fd);
    return 0;
}