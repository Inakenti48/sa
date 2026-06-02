import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Background({ theme = 'dark' }) {
  const isDark = theme === 'dark'

  // Refs for GSAP targets
  const blob1Ref = useRef(null)
  const blob2Ref = useRef(null)
  const blob3Ref = useRef(null)
  const ring1Ref = useRef(null)
  const ring2Ref = useRef(null)

  useEffect(() => {
    // Set up smooth GSAP scroll triggers matching page scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.2, // buttery-smooth scrubbing lag
      }
    })

    // Parallax motion of blurred colored blobs
    tl.to(blob1Ref.current, { y: '32vh', x: '12vw', scale: 1.15, rotate: 45 }, 0)
    tl.to(blob2Ref.current, { y: '-42vh', x: '-15vw', scale: 0.85 }, 0)
    tl.to(blob3Ref.current, { y: '28vh', scale: 1.2, rotate: -40 }, 0)

    // Parallax scroll of luxury organic gold wireframe rings (Inspired by contemporary art!)
    tl.to(ring1Ref.current, { y: '55vh', rotate: 140, scale: 1.05 }, 0)
    tl.to(ring2Ref.current, { y: '-35vh', rotate: -120, scale: 0.9 }, 0)

    return () => {
      // Clear triggers on unmount
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <div
      className={`fixed inset-0 -z-10 overflow-hidden transition-all duration-700 ${
        isDark ? 'bg-gradient-animated-dark' : 'bg-gradient-animated-light'
      }`}
    >
      {/* Dynamic Aurora Blobs */}
      <div
        ref={blob1Ref}
        className="absolute -top-40 -left-32 h-[55vw] w-[55vw] rounded-full blur-[120px] opacity-45 animate-aurora pointer-events-none"
      >
        <div
          className={`h-full w-full rounded-full transition-colors duration-700 ${
            isDark ? 'bg-[#B51A2B]' : 'bg-[#e74c3c]'
          }`}
        />
      </div>

      <div
        ref={blob2Ref}
        className="absolute top-1/3 -right-40 h-[50vw] w-[50vw] rounded-full blur-[130px] opacity-45 pointer-events-none"
      >
        <div
          className={`h-full w-full rounded-full transition-colors duration-700 ${
            isDark ? 'bg-[#FFA586]' : 'bg-[#2980b9]'
          }`}
        />
      </div>

      <div
        ref={blob3Ref}
        className="absolute bottom-[-20%] left-1/4 h-[45vw] w-[45vw] rounded-full blur-[140px] opacity-35 animate-aurora pointer-events-none"
      >
        <div
          className={`h-full w-full rounded-full transition-colors duration-700 ${
            isDark ? 'bg-[#541A2E]' : 'bg-[#8e44ad]'
          }`}
        />
      </div>

      {/* Contemporary Luxury Golden Sculptural Rings (inspired by Artekura designer spaces) */}
      {/* Ring 1 - Top Right area */}
      <div
        ref={ring1Ref}
        className="absolute right-[5%] top-[12%] h-[350px] w-[300px] opacity-30 pointer-events-none mix-blend-screen"
      >
        <svg viewBox="0 0 100 120" className="w-full h-full filter drop-shadow-[0_15px_30px_rgba(251,191,36,0.25)]">
          <path
            d="M50,10 C75,10 90,30 90,60 C90,90 70,110 50,110 C25,110 10,90 10,60 C10,30 25,10 50,10 Z M50,25 C35,25 25,40 25,60 C25,80 35,95 50,95 C65,95 75,80 75,60 C75,40 65,25 50,25 Z"
            fill="none"
            stroke="url(#gold-grad-bg)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Ring 2 - Bottom Left area */}
      <div
        ref={ring2Ref}
        className="absolute left-[3%] top-[50%] h-[420px] w-[350px] opacity-25 pointer-events-none mix-blend-screen"
      >
        <svg viewBox="0 0 120 120" className="w-full h-full filter drop-shadow-[0_20px_45px_rgba(245,158,11,0.2)]">
          <path
            d="M60,15 C95,5 110,40 100,75 C90,110 50,115 30,95 C10,75 5,40 25,25 C40,12 50,20 60,15 Z"
            fill="none"
            stroke="url(#gold-grad-bg)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* SVG definitions for beautiful high-end metallic brass gradients */}
      <svg className="hidden">
        <defs>
          <linearGradient id="gold-grad-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#92400E" />
            <stop offset="30%" stopColor="#FBBF24" />
            <stop offset="60%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>
        </defs>
      </svg>

      {/* Noise filter */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  )
}
