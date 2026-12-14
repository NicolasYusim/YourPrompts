// Original illustration. Coordinates use a 660 by 540 drawing surface.
function drawScene(c, time, phase, tilt = 0) {
  const { sin, cos, PI } = Math,
    t = time
  function shape(x, y, w, h, r, col, line, width = 1) {
    c.beginPath()
    c.roundRect(x, y, w, h, r)
    if (col) {
      c.fillStyle = col
      c.fill()
    }
    if (line) {
      c.strokeStyle = line
      c.lineWidth = width
      c.stroke()
    }
  }
  function linear(x, y, u, v, stops) {
    let g = c.createLinearGradient(x, y, u, v)
    stops.forEach(([z, col]) => g.addColorStop(z, col))
    return g
  }
  function tx(label, x, y, size, col = '#112550', mono = false) {
    c.font = mono ? '500 ' + size + 'px Plex, monospace' : '800 ' + size + 'px Display, sans-serif'
    c.fillStyle = col
    c.letterSpacing = mono ? '0px' : -size * 0.035 + 'px'
    c.fillText(label, x, y)
  }
  function drop(a, b, sz, col) {
    c.shadowBlur = sz
    c.shadowColor = col
    c.shadowOffsetX = a
    c.shadowOffsetY = b
  }
  const cold = '#1047e7',
    word = phase < 2 ? 'customers' : 'support staff'
  c.save()
  c.translate(330, 267 + 5 * sin(t * 1.7))
  c.transform(1, tilt * 0.035, -tilt * 0.04, 1, 0, 0)
  c.rotate(-0.088 + 0.012 * cos(t))
  // Blue vinyl leaves and reflective, beveled edges
  for (let i = 0; i < 3; i++) {
    c.save()
    c.translate(8, -18 + i * 16)
    c.rotate([0.26, 0.125, 0][i] + 0.022 * sin(t + i))
    const sheen = linear(-225, -168, 165, 198, [
      [0, '#001688'],
      [0.17, '#0955ed'],
      [0.29, '#479fff'],
      [0.41, '#fdfffe'],
      [0.43, '#bffcf4'],
      [0.47, '#4f8eff'],
      [0.59, '#002bdf'],
      [0.87, '#659aff'],
      [1, '#2348ed'],
    ])
    drop(0, 12, 24, '#00358347')
    shape(-229, -157, 458, 320, 27, sheen, '#f8ffff', 2)
    drop(0, 0, 0, 'transparent')
    shape(-225, -153, 450, 312, 24, null, '#c7e2ff8c', 1)
    c.restore()
  }
  c.save()
  c.rotate(0.062 + 0.015 * cos(t * 0.8))
  c.translate(-2, -16 + 5 * sin(1.2 * t))
  drop(3, 14, 22, '#00105648')
  shape(
    -199,
    -181,
    398,
    358,
    22,
    linear(-183, -160, 121, 120, [
      [0, '#ffffff'],
      [0.6, '#f8fbff'],
      [1, '#e5f2ff'],
    ]),
    'white',
    2,
  )
  drop(0, 0, 0, 'transparent')
  tx('RELEASE NOTES', -169, -135, 18, '#526886', true)
  tx('{ }', 124, -131, 26, cold, true)
  shape(-169, -115, 338, 1, 0, '#c7d6f4')
  tx('Write for', -170, -64, 29)
  tx('Action for', -170, -10, 29)
  for (let y of [-94, -40]) {
    let width = phase < 2 ? 166 : 191
    shape(-25, y, width, 41, 9, phase < 2 ? '#cbe1ff' : '#bdffe8')
    tx(word, -15, y + 30, 27, phase < 2 ? cold : '#006450')
  }
  for (let i = 0; i < 3; i++) shape(-169, 20 + 20 * i, 303 - i * 37, 7, 3, '#ccdaee')
  c.restore()
  // Frosted pocket with a raised tab.
  c.beginPath()
  c.moveTo(-246, 42)
  c.quadraticCurveTo(-246, 15, -218, 15)
  c.lineTo(-68, 15)
  c.bezierCurveTo(-38, 15, -41, 51, -6, 51)
  c.lineTo(219, 51)
  c.quadraticCurveTo(246, 51, 246, 79)
  c.lineTo(246, 190)
  c.quadraticCurveTo(246, 218, 217, 218)
  c.lineTo(-217, 218)
  c.quadraticCurveTo(-246, 218, -246, 190)
  c.closePath()
  drop(0, 17, 29, '#0620683e')
  c.fillStyle = linear(0, 15, 32, 202, [
    [0, '#d2eeffdb'],
    [0.16, '#d1ddffed'],
    [0.5, '#eaf3ff'],
    [0.86, '#caddff'],
    [1, '#bbd3ff'],
  ])
  c.fill()
  drop(0, 0, 0, 'transparent')
  c.strokeStyle = linear(-240, 80, 200, 100, [
    [0, '#ffffff'],
    [0.5, '#f5ffff'],
    [1, '#97b4fd'],
  ])
  c.lineWidth = 3.4
  c.stroke()
  c.save()
  c.clip()
  const x = 210 * sin(t * 0.94)
  c.fillStyle = linear(x - 110, 42, x + 86, 94, [
    [0, '#ffffff00'],
    [0.43, '#ffffff45'],
    [0.49, '#ffffffa2'],
    [0.52, '#ffffff58'],
    [1, '#ffffff00'],
  ])
  c.fillRect(-250, 12, 500, 218)
  c.restore()
  tx('AUDIENCE', -208, 114, 18, '#415878', true)
  tx(word, -210, 165, 40, '#092960')
  drop(0, 8, 12, '#124be547')
  shape(
    127,
    96,
    82,
    79,
    23,
    linear(132, 90, 165, 173, [
      [0, '#448cff'],
      [0.7, '#0843e8'],
      [1, '#001bba'],
    ]),
    'white',
    2,
  )
  drop(0, 0, 0, 'transparent')
  if (phase === 3) {
    c.beginPath()
    c.moveTo(148, 137)
    c.lineTo(163, 151)
    c.lineTo(190, 121)
    c.lineWidth = 5
    c.strokeStyle = 'white'
    c.stroke()
  } else {
    shape(159, 115, 27, 32, 5, null, '#bcdfff', 2.8)
    shape(150, 124, 27, 32, 5, '#1b56e8', 'white', 3)
  }
  c.restore()
}
