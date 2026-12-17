/* Swerep: Kotlin — команды. П.5 — командует первым при выключении. */
package swerep

import java.io.BufferedReader
import java.io.InputStreamReader
import java.io.PrintWriter
import java.net.Socket

object Bridge {
    fun rustFlush()      { println("[Kotlin→Rust] flush") }
    fun coreTerminate()  { println("[Kotlin→C] terminate") }
}

object Commands {
    fun lock()   { println("[Kotlin] lock") }
    fun unlock() { println("[Kotlin] unlock") }
    fun shutdown() {
        rustFlush()      // Rust чистит несохранённое
        coreTerminate()  // C гасит ядро
    }
    fun sitePolicy(host: String, allow: Boolean) = allow
}

fun main() {
    val s = Socket("127.0.0.1", 7077)
    val out = PrintWriter(s.getOutputStream(), true)
    val inp = BufferedReader(InputStreamReader(s.getInputStream()))
    out.println("""{"from":"commands","op":"hello"}""")
    while (true) {
        val line = inp.readLine() ?: break
        when {
            line.contains("\"op\":\"shutdown\"") -> { Commands.shutdown(); out.println("""{"from":"commands","ok":true}""") }
            line.contains("\"op\":\"lock\"")     -> { Commands.lock();   out.println("""{"from":"commands","ok":true}""") }
            line.contains("\"op\":\"unlock\"")   -> { Commands.unlock(); out.println("""{"from":"commands","ok":true}""") }
        }
    }
}