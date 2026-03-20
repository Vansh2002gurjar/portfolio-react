import { useEffect } from 'react'
import * as THREE from 'three'

export default function ThreeBackground() {
  useEffect(() => {
    const canvas = document.getElementById('bg-canvas')
    const W = window.innerWidth
    const H = window.innerHeight

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(W, H)
    renderer.setClearColor(0x050810, 1)

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x050810, 0.012)

    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 1000)
    camera.position.set(0, 0, 14)

    // Starfield
    const COUNT = 7000
    const pos = new Float32Array(COUNT * 3)
    const col = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      const r  = 25 + Math.random() * 90
      pos[i*3]   = r * Math.sin(ph) * Math.cos(th)
      pos[i*3+1] = r * Math.sin(ph) * Math.sin(th)
      pos[i*3+2] = r * Math.cos(ph)
      const cyan = Math.random() > 0.65
      col[i*3]   = cyan ? 0   : 0.85 + Math.random() * 0.15
      col[i*3+1] = cyan ? 0.75 + Math.random() * 0.25 : 0.85 + Math.random() * 0.15
      col[i*3+2] = cyan ? 1   : 0.85 + Math.random() * 0.15
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    pGeo.setAttribute('color',    new THREE.BufferAttribute(col, 3))
    const pMat = new THREE.PointsMaterial({ size: 0.13, vertexColors: true, transparent: true, opacity: 0.75, sizeAttenuation: true })
    const stars = new THREE.Points(pGeo, pMat)
    scene.add(stars)

    // Icosahedra
    const icoMatO = new THREE.MeshBasicMaterial({ color: 0x00E5FF, wireframe: true, transparent: true, opacity: 0.13 })
    const icoO = new THREE.Mesh(new THREE.IcosahedronGeometry(4, 1), icoMatO)
    scene.add(icoO)

    const icoMatI = new THREE.MeshBasicMaterial({ color: 0xFF2D55, wireframe: true, transparent: true, opacity: 0.18 })
    const icoI = new THREE.Mesh(new THREE.IcosahedronGeometry(2.6, 0), icoMatI)
    scene.add(icoI)

    // Torus Knot
    const tkMat = new THREE.MeshBasicMaterial({ color: 0x00E5FF, wireframe: true, transparent: true, opacity: 0.055 })
    const tk = new THREE.Mesh(new THREE.TorusKnotGeometry(6.5, 0.25, 220, 12), tkMat)
    scene.add(tk)

    // Orbiting octahedra
    const orbitGroup = new THREE.Group()
    scene.add(orbitGroup)
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2
      const mat = new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x00E5FF : 0xFF2D55, wireframe: true, transparent: true, opacity: 0.55 })
      const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.35, 0), mat)
      mesh.position.set(Math.cos(a) * 7.5, Math.sin(a * 0.6) * 2.5, Math.sin(a) * 7.5)
      mesh.userData = { angle: a, speed: 0.0025 + Math.random() * 0.003 }
      orbitGroup.add(mesh)
    }

    // Grid plane
    const gLines = []
    const SZ = 35, STEP = 3
    for (let i = -SZ; i <= SZ; i += STEP) {
      gLines.push(-SZ, -9, i,  SZ, -9, i)
      gLines.push(i, -9, -SZ,  i, -9,  SZ)
    }
    const gGeo = new THREE.BufferGeometry()
    gGeo.setAttribute('position', new THREE.Float32BufferAttribute(gLines, 3))
    scene.add(new THREE.LineSegments(gGeo, new THREE.LineBasicMaterial({ color: 0x00E5FF, transparent: true, opacity: 0.04 })))

    let mx = 0, my = 0, tx = 0, ty = 0, scrollY = 0

    const onMouseMove = e => {
      mx = (e.clientX / window.innerWidth  - 0.5) * 2
      my = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    const onScroll = () => { scrollY = window.scrollY }
    document.addEventListener('mousemove', onMouseMove)
    window.addEventListener('scroll', onScroll)

    const clock = new THREE.Clock()
    let animId

    function animate() {
      animId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()
      tx += (mx - tx) * 0.05
      ty += (my - ty) * 0.05
      camera.position.x = tx * 2.5
      camera.position.y = ty * 1.8 - scrollY * 0.004
      camera.lookAt(0, -scrollY * 0.004, 0)
      icoO.rotation.y = t * 0.14 + tx * 0.25
      icoO.rotation.x = t * 0.07 + ty * 0.18
      icoI.rotation.y = -t * 0.22
      icoI.rotation.z =  t * 0.11
      tk.rotation.y   =  t * 0.09
      tk.rotation.x   =  t * 0.04
      orbitGroup.children.forEach(m => {
        m.userData.angle += m.userData.speed
        const a = m.userData.angle
        m.position.x = Math.cos(a) * 7.5
        m.position.y = Math.sin(a * 0.6) * 2.5
        m.position.z = Math.sin(a) * 7.5
        m.rotation.y = t * 1.2
      })
      stars.rotation.y = t * 0.018
      stars.rotation.x = t * 0.009
      icoMatO.opacity = 0.09 + Math.sin(t * 0.7) * 0.05
      icoMatI.opacity = 0.14 + Math.sin(t * 1.1 + 1) * 0.07
      renderer.render(scene, camera)
    }
    animate()

    const onResize = () => {
      const w = window.innerWidth, h = window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      document.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
    }
  }, [])

  return (
    <canvas
      id="bg-canvas"
      className="fixed top-0 left-0 w-full h-full z-0"
    />
  )
}
