/* Swerep: Rust — память и диск. П.2 — спрашивает и возвращает. */
use std::collections::HashMap;
use std::sync::Mutex;

pub struct MemoryManager {
    blocks: Mutex<HashMap<u64, usize>>,
    next:   Mutex<u64>,
}

impl MemoryManager {
    pub fn new() -> Self {
        Self { blocks: Mutex::new(HashMap::new()), next: Mutex::new(1) }
    }
    pub fn alloc(&self, bytes: usize) -> u64 {
        let mut n = self.next.lock().unwrap();
        let h = *n; *n += 1;
        self.blocks.lock().unwrap().insert(h, bytes);
        h
    }
    pub fn free(&self, handle: u64) {
        self.blocks.lock().unwrap().remove(&handle);
    }
    /* П.5: перед выключением освобождает всё несохранённое */
    pub fn flush_and_free_all(&self) {
        self.blocks.lock().unwrap().clear();
    }
    /* Диск: корзина, скачанное */
    pub fn write_file(&self, path: &str, data: &[u8]) -> std::io::Result<()> {
        std::fs::write(path, data)
    }
    pub fn read_file(&self, path: &str) -> std::io::Result<Vec<u8>> {
        std::fs::read(path)
    }
}