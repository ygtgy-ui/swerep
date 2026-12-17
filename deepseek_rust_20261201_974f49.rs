/* Демон памяти: слушает шину, отвечает на alloc/free/flush. */
use std::io::{BufRead, BufReader, Write};
use std::net::TcpStream;
mod lib;
use lib::MemoryManager;

fn main() -> std::io::Result<()> {
    let mm = MemoryManager::new();
    let mut s = TcpStream::connect("127.0.0.1:7077")?;
    writeln!(s, r#"{{"from":"memory","op":"hello"}}"#)?;
    let mut r = BufReader::new(s.try_clone()?);
    let mut line = String::new();
    loop {
        line.clear();
        r.read_line(&mut line)?;
        if line.contains("\"op\":\"alloc\"") {
            let h = mm.alloc(1024);
            writeln!(s, r#"{{"from":"memory","ok":true,"data":{{"handle":{}}}}}"#, h)?;
        } else if line.contains("\"op\":\"flush\"") {
            mm.flush_and_free_all();
            writeln!(s, r#"{{"from":"memory","ok":true}}"#)?;
        }
    }
}