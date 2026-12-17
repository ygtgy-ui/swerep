/* Swerep: Java — окна, анимации, FPS. П.4 — минимум 60 FPS. */
package swerep;

import java.io.*;
import java.net.Socket;

public final class Main {
    public static final int MIN_FPS = 60;
    private int currentFps = MIN_FPS;

    public void animate(long durationMs, Runnable onFrame) {
        long start = System.currentTimeMillis();
        while (System.currentTimeMillis() - start < durationMs) {
            long t0 = System.nanoTime();
            onFrame.run();
            long ms = (System.nanoTime() - t0) / 1_000_000;
            currentFps = ms > 0 ? (int)(1000 / ms) : MIN_FPS;
            if (currentFps < MIN_FPS) {
                // П.4: просадка — C++ проводит тест процессора
                System.out.println("[Java→C++] cpuTest");
            }
            try { Thread.sleep(1000 / MIN_FPS); } catch (InterruptedException ignored) {}
        }
    }

    public int fps() { return currentFps; }

    public static void main(String[] args) throws Exception {
        try (Socket s = new Socket("127.0.0.1", 7077);
             PrintWriter out = new PrintWriter(s.getOutputStream(), true);
             BufferedReader in = new BufferedReader(new InputStreamReader(s.getInputStream()))) {
            out.println("{\"from\":\"graphics\",\"op\":\"hello\"}");
            String line;
            while ((line = in.readLine()) != null) {
                if (line.contains("\"op\":\"fade-in\"")) {
                    new Main().animate(300, () -> {});
                    out.println("{\"from\":\"graphics\",\"ok\":true}");
                }
            }
        }
    }
}