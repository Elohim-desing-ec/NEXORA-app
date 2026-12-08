/** Isotipo NEXORA: ave de tres plumas (trazada de la foto original del logo; mismo dibujo que public/logo.svg).
 *  Coordenadas en el lienzo original; CAJA es el cuadrado que la encuadra. */
export const CAJA = { x: 174, y: 266, lado: 700 }
export const VIEWBOX = `${CAJA.x} ${CAJA.y} ${CAJA.lado} ${CAJA.lado}`

export const PLUMAS: [number, number][][] = [
  [[230, 410], [460, 505], [472, 522], [772, 635], [795, 683], [790, 688], [818, 732], [735, 690], [360, 607]],
  [[267, 635], [428, 655], [450, 667], [735, 690], [445, 752]],
  [[398, 809], [513, 768], [535, 769], [735, 690], [580, 823]],
]

/** Atributo `d` de SVG para una pluma. */
export const trazo = (p: [number, number][]) => `M${p.map(([x, y]) => `${x} ${y}`).join('L')}Z`
