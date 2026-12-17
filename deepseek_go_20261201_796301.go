/* Swerep: Go — окна, масштаб, сетка рабочего стола, группы. */
package main

import (
	"bufio"
	"fmt"
	"net"
	"encoding/json"
)

type Window struct {
	ID       int     `json:"id"`
	AppID    string  `json:"appId"`
	X, Y, W, H int
	Scale    float64 `json:"scale"`
	OnScreen bool    `json:"onScreen"`
}

type Layout struct {
	CellW, CellH, MarginX, MarginY, MaxRows int
}

func DefaultLayout() Layout { return Layout{96, 100, 12, 12, 6} }

func (l Layout) Arrange(n int) [][2]int {
	out := make([][2]int, n)
	for i := 0; i < n; i++ {
		out[i] = [2]int{
			l.MarginX + (i/l.MaxRows)*l.CellW,
			l.MarginY + (i%l.MaxRows)*l.CellH,
		}
	}
	return out
}

type Manager struct {
	Windows []*Window
	Groups  map[string][]*Window
}

func NewManager() *Manager { return &Manager{Groups: map[string][]*Window{}} }

func (m *Manager) Place(w *Window, x, y, width, height int) {
	w.X, w.Y, w.W, w.H = x, y, width, height
	w.OnScreen = true
	m.Windows = append(m.Windows, w)
}

func (m *Manager) SetScale(s float64) {
	for _, w := range m.Windows { w.Scale = s }
}

func main() {
	conn, err := net.Dial("tcp", "127.0.0.1:7077")
	if err != nil { panic(err) }
	defer conn.Close()
	conn.Write([]byte(`{"from":"windows","op":"hello"}` + "\n"))

	sc := bufio.NewScanner(conn)
	for sc.Scan() {
		line := sc.Text()
		if !contains(line, `"op":"arrange-desktop"`) { continue }
		n := 4
		px := DefaultLayout().Arrange(n)
		data, _ := json.Marshal(px)
		fmt.Fprintf(conn, `{"from":"windows","ok":true,"data":%s}`+"\n", data)
	}
}

func contains(s, sub string) bool {
	return len(s) >= len(sub) && (s == sub || len(s) > 0 && (func() bool {
		for i := 0; i+len(sub) <= len(s); i++ {
			if s[i:i+len(sub)] == sub { return true }
		}
		return false
	})())
}