'use client'

import { useEffect, useRef } from 'react'

/**
 * 도트 지구본 (2026-12-20 리디자인) — 앱·스토어 그림과 같은 점 지도(/v2/globe/land.json)를 정사영으로 그리고,
 * 두 도시 사이 대원 항로를 따라 봉투가 날아간다. 점은 크기가 바뀔 때만 한 번 그리고(오프스크린), 매 프레임엔 항로·봉투만 그린다.
 *
 * - 데이터는 첫 그림 뒤(idle)에 받는다 → LCP·TBT 에 안 걸린다. 받기 전엔 바다 원만 보인다.
 * - 움직임 줄이기면 멈춘 한 장, 화면 밖이면 멈춘다.
 * - 핀(캐릭터·이름표)은 자식으로 넘기면 data-pin="도시" 자리로 옮겨진다.
 */

const CITY: Record<string, [number, number]> = {
  lisbon: [38.72, -9.14],
  seoul: [37.57, 126.98],
  saopaulo: [-23.55, -46.63],
  nairobi: [-1.29, 36.82],
  tokyo: [35.68, 139.69],
  mexico: [19.43, -99.13],
}

type Land = { codes: string[]; c: number[]; d: number[] }
type Arc = [from: string, to: string, t0: number, lift: number]
type Opts = { cx: number; cy: number; r: number; lon0: number; lat0: number; hot: string[]; arcs: Arc[]; dot?: number }

let landPromise: Promise<Land> | null = null
const loadLand = () => (landPromise ??= fetch('/v2/globe/land.json').then((r) => r.json() as Promise<Land>))

const rad = Math.PI / 180
const vec = (q: [number, number]) => [Math.cos(q[0] * rad) * Math.cos(q[1] * rad), Math.cos(q[0] * rad) * Math.sin(q[1] * rad), Math.sin(q[0] * rad)]

export default function NightGlobe({
  desktop,
  mobile,
  className,
  label,
  children,
}: {
  desktop: Opts
  mobile?: Opts
  className?: string
  label?: string
  children?: React.ReactNode
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const cv = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const box = wrap.current
    const canvas = cv.current
    if (!box || !canvas) return
    const g = canvas.getContext('2d')
    if (!g) return
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    const env = new Image()
    env.src = '/v2/px/envelope.webp'
    let land: Land | null = null
    let dots: HTMLCanvasElement | null = null
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let visible = true
    let start = performance.now()

    // 오른쪽에서 왼쪽 언어(ar·fa·ur)는 화면이 거울처럼 뒤집히므로 지구본 중심도 좌우를 바꾼다 — 넘치는 쪽이 바깥 가장자리가 되게
    const rtl = getComputedStyle(box).direction === 'rtl'
    const opts = () => {
      const o = mobile && innerWidth < 760 ? mobile : desktop
      return rtl ? { ...o, cx: 1 - o.cx } : o
    }

    const projector = (o: Opts) => {
      const R = o.r * w
      const cx = o.cx * w
      const cy = o.cy * h
      const lat0 = o.lat0 * rad
      const lon0 = o.lon0 * rad
      const proj = (lat: number, lon: number, alt = 0) => {
        const f = lat * rad
        const l = lon * rad - lon0
        const x = Math.cos(f) * Math.sin(l)
        const y = Math.cos(lat0) * Math.sin(f) - Math.sin(lat0) * Math.cos(f) * Math.cos(l)
        const d = Math.sin(lat0) * Math.sin(f) + Math.cos(lat0) * Math.cos(f) * Math.cos(l)
        return { x: cx + R * (1 + alt) * x, y: cy - R * (1 + alt) * y, d }
      }
      return { R, cx, cy, proj }
    }

    // 바다·땅 점: 크기·데이터가 바뀔 때만 다시 그린다
    const paintBase = () => {
      const o = opts()
      const { R, cx, cy, proj } = projector(o)
      dots = document.createElement('canvas')
      dots.width = Math.round(w * dpr)
      dots.height = Math.round(h * dpr)
      const b = dots.getContext('2d')!
      b.setTransform(dpr, 0, 0, dpr, 0, 0)
      const halo = b.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.28)
      halo.addColorStop(0, 'rgba(62,126,214,.45)')
      halo.addColorStop(1, 'rgba(62,126,214,0)')
      b.fillStyle = halo
      b.beginPath()
      b.arc(cx, cy, R * 1.28, 0, 7)
      b.fill()
      const sea = b.createRadialGradient(cx - R * 0.35, cy - R * 0.45, R * 0.1, cx, cy, R)
      sea.addColorStop(0, '#3E7ED6')
      sea.addColorStop(0.6, '#2A58A3')
      sea.addColorStop(1, '#13306A')
      b.fillStyle = sea
      b.beginPath()
      b.arc(cx, cy, R, 0, 7)
      b.fill()
      b.strokeStyle = 'rgba(255,205,160,.5)'
      b.lineWidth = Math.max(2, R * 0.008)
      b.beginPath()
      b.arc(cx, cy, R + 1, Math.PI * 1.08, Math.PI * 1.92)
      b.stroke()
      if (!land) return
      const dot = Math.max(2.2, R * (o.dot ?? 0.021))
      const hot = new Set(o.hot)
      for (let i = 0; i < land.c.length; i++) {
        const p = proj(land.d[i * 2], land.d[i * 2 + 1])
        if (p.d <= 0.02) continue
        const k = 0.45 + 0.55 * p.d
        const isHot = hot.has(land.codes[land.c[i]])
        b.fillStyle = isHot
          ? `rgba(255,200,87,${k})`
          : `rgba(${Math.round(14 + 114 * k)},${Math.round(26 + 170 * k)},${Math.round(50 + 100 * k)},.92)`
        const s = isHot ? dot * 1.25 : dot
        b.fillRect(Math.round(p.x - s / 2), Math.round(p.y - s / 2), Math.ceil(s), Math.ceil(s))
      }
    }

    const draw = (phase: number | null) => {
      if (!w || !h) return
      const o = opts()
      const { R, proj } = projector(o)
      g.setTransform(1, 0, 0, 1, 0, 0)
      g.clearRect(0, 0, canvas.width, canvas.height)
      if (dots) g.drawImage(dots, 0, 0)
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      // 핀: 그 도시 자리로 (뒤쪽이면 숨김)
      for (const el of box.querySelectorAll<HTMLElement>('[data-pin]')) {
        const q = CITY[el.dataset.pin ?? '']
        if (!q) continue
        const p = proj(q[0], q[1])
        el.style.left = `${canvas.offsetLeft + p.x}px`
        el.style.top = `${canvas.offsetTop + p.y}px`
        el.style.opacity = p.d > 0.08 ? '1' : '0'
      }
      for (const [a, b, t0, lift] of o.arcs) {
        const va = vec(CITY[a])
        const vb = vec(CITY[b])
        const om = Math.acos(va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2])
        const at = (t: number) => {
          const s1 = Math.sin((1 - t) * om) / Math.sin(om)
          const s2 = Math.sin(t * om) / Math.sin(om)
          const q = [0, 1, 2].map((k) => s1 * va[k] + s2 * vb[k])
          return proj(Math.asin(q[2]) / rad, Math.atan2(q[1], q[0]) / rad, lift * Math.sin(Math.PI * t))
        }
        const T = phase == null ? t0 : (t0 + phase) % 1
        const pa = at(0)
        const pb = at(1)
        g.lineCap = 'round'
        g.lineWidth = Math.max(2.5, R * 0.012)
        const from = Math.max(0, T - 0.5)
        const p0 = at(from)
        const pT = at(T)
        const grad = g.createLinearGradient(p0.x, p0.y, pT.x, pT.y)
        grad.addColorStop(0, 'rgba(255,234,167,0)')
        grad.addColorStop(1, 'rgba(255,234,167,.95)')
        g.strokeStyle = grad
        g.beginPath()
        g.moveTo(p0.x, p0.y)
        for (let t = from + 0.01; t <= T + 1e-4; t += 0.01) {
          const p = at(t)
          g.lineTo(p.x, p.y)
        }
        g.stroke()
        g.fillStyle = 'rgba(255,234,167,.45)'
        const s = Math.max(2, R * 0.008)
        for (let t = T + 0.06; t <= 1.0001; t += 0.05) {
          const p = at(t)
          g.fillRect(p.x - s / 2, p.y - s / 2, s, s)
        }
        for (const q of [pa, pb]) {
          if (q.d <= 0) continue
          const hr = Math.max(14, R * 0.07)
          const hg = g.createRadialGradient(q.x, q.y, 0, q.x, q.y, hr)
          hg.addColorStop(0, 'rgba(255,214,140,.8)')
          hg.addColorStop(1, 'rgba(255,214,140,0)')
          g.fillStyle = hg
          g.fillRect(q.x - hr, q.y - hr, hr * 2, hr * 2)
          g.fillStyle = '#FFE3A3'
          const ps = Math.max(4, R * 0.018)
          g.fillRect(q.x - ps / 2, q.y - ps / 2, ps, ps)
        }
        if (env.complete && env.naturalWidth) {
          const p = at(T)
          const n = at(Math.min(1, T + 0.01))
          const ang = Math.atan2(n.y - p.y, n.x - p.x)
          const ew = Math.max(34, R * 0.15)
          g.save()
          g.translate(p.x, p.y)
          g.rotate(ang * 0.35)
          g.imageSmoothingEnabled = false
          g.drawImage(env, -ew / 2, -ew * 0.435, ew, ew * (env.naturalHeight / env.naturalWidth))
          g.restore()
        }
      }
    }

    const frame = (now: number) => {
      draw(((now - start) / 1000 / 9) % 1)
      raf = requestAnimationFrame(frame)
    }
    const run = () => {
      cancelAnimationFrame(raf)
      if (still.matches || !visible) draw(still.matches ? null : ((performance.now() - start) / 1000 / 9) % 1)
      else raf = requestAnimationFrame(frame)
    }
    const resize = () => {
      dpr = Math.min(2, devicePixelRatio || 1)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      paintBase()
      run()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      run()
    })
    io.observe(canvas)
    still.addEventListener('change', run)
    env.onload = run
    const idle = (cb: () => void) =>
      'requestIdleCallback' in window ? requestIdleCallback(cb, { timeout: 1500 }) : setTimeout(cb, 200)
    idle(() => {
      loadLand().then((d) => {
        land = d
        start = performance.now()
        paintBase()
        run()
      }).catch(() => {})
    })
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      still.removeEventListener('change', run)
    }
  }, [desktop, mobile])

  return (
    <div ref={wrap} className={className} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <canvas ref={cv} className="absolute inset-0 w-full h-full" />
      {children}
    </div>
  )
}
