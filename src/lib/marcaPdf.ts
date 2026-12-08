/** Marca NEXORA en los PDF: ave vectorial + texto en Syncopate (la misma letra que la web). */
import type { jsPDF } from 'jspdf'
import { CAJA, PLUMAS } from './isotipo'
import { SYNCOPATE_BOLD } from './fuenteSyncopate'

const ARCHIVO = 'Syncopate-Bold.ttf'

/** Registra Syncopate en este documento (cada jsPDF tiene su propio sistema de archivos) y la deja activa. */
export function fuenteMarca(doc: jsPDF) {
  if (!doc.getFontList().Syncopate) { doc.addFileToVFS(ARCHIVO, SYNCOPATE_BOLD); doc.addFont(ARCHIVO, 'Syncopate', 'bold') }
  doc.setFont('Syncopate', 'bold')
}

/** Dibuja las tres plumas del ave dentro de un cuadrado (x, y, lado) en las unidades del documento. */
export function dibujarAve(doc: jsPDF, x: number, y: number, lado: number, color: [number, number, number] = [255, 255, 255]) {
  const esc = lado / CAJA.lado
  doc.setFillColor(...color)
  PLUMAS.forEach((p) => doc.lines(p.slice(1).map(([px, py], k) => [(px - p[k][0]) * esc, (py - p[k][1]) * esc]), x + (p[0][0] - CAJA.x) * esc, y + (p[0][1] - CAJA.y) * esc, [1, 1], 'F', true))
}
