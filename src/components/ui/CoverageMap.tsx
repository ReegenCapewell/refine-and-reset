import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const CENTER: [number, number] = [52.8983, -1.8614]

export const ZONES = [
  { index: 0, radius: 8000,  color: '#A89070', fillOpacity: 0.35 },
  { index: 1, radius: 18000, color: '#C9B99A', fillOpacity: 0.28 },
  { index: 2, radius: 30000, color: '#E8DDD0', fillOpacity: 0.22 },
]

interface Props {
  activeZone: number | null
}

export default function CoverageMap({ activeZone }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const circlesRef = useRef<L.Circle[]>([])

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current, {
      center: CENTER,
      zoom: 10,
      zoomControl: true,
      scrollWheelZoom: false,
    })
    mapRef.current = map

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18,
    }).addTo(map)

    // Draw outermost first
    circlesRef.current = [...ZONES].reverse().map(({ radius, color, fillOpacity }) =>
      L.circle(CENTER, { radius, color, weight: 1.5, fillColor: color, fillOpacity }).addTo(map)
    ).reverse()

    const pin = L.divIcon({
      className: '',
      html: `<div style="width:14px;height:14px;border-radius:50%;background:#1A1A1A;border:2px solid #F9F5F0;box-shadow:0 0 0 3px #1A1A1A;"></div>`,
      iconSize: [14, 14],
      iconAnchor: [7, 7],
    })
    L.marker(CENTER, { icon: pin })
      .addTo(map)
      .bindPopup('<strong style="font-family:sans-serif;font-size:12px">Refine &amp; Reset — Uttoxeter</strong>')

    return () => { map.remove(); mapRef.current = null; circlesRef.current = [] }
  }, [])

  // Update circle styles when activeZone changes
  useEffect(() => {
    circlesRef.current.forEach((circle, i) => {
      const zone = ZONES[i]
      if (activeZone === null) {
        circle.setStyle({ color: zone.color, fillColor: zone.color, fillOpacity: zone.fillOpacity, weight: 1.5, opacity: 1 })
      } else if (activeZone === i) {
        circle.setStyle({ color: zone.color, fillColor: zone.color, fillOpacity: zone.fillOpacity + 0.25, weight: 3, opacity: 1 })
        circle.bringToFront()
      } else {
        circle.setStyle({ color: zone.color, fillColor: zone.color, fillOpacity: 0.04, weight: 1, opacity: 0.3 })
      }
    })
  }, [activeZone])

  return <div ref={containerRef} className="w-full h-full" />
}
