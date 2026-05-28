import { useState, useEffect, useRef } from 'react'
import { createFileRoute } from '@tanstack/react-router'

const SPEED_START = 12
const SPEED_MIN = 8.0
const SPEED_DECAY = 0.2
const SPEED_BOOST = 1.0
const SPEED_MAX = 18.0

function getSpeedColor(speed: number): string {
    if (speed >= 13) return '#22c55e'
    if (speed >= 10.5) return '#eab308'
    return '#ef4444'
}

function getStatusLabel(speed: number): string {
    if (speed >= 11) return 'En forme'
    if (speed >= 10) return 'Fatigue'
    return 'A bout de souffle'
}

export const Route = createFileRoute('/')({ component: Home })

function Home() {
    const [speed, setSpeed] = useState(SPEED_START)
    const [lastBoost, setLastBoost] = useState<string | null>(null)
    const lastBoostTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

    useEffect(() => {
        const interval = setInterval(() => {
            setSpeed(s => parseFloat(Math.max(SPEED_MIN, s - SPEED_DECAY).toFixed(1)))
        }, 1000)
        return () => clearInterval(interval)
    }, [])

    useEffect(() => {
        const handleBoost = (e: Event) => {
            const detail = (e as CustomEvent<{ type: string }>).detail
            setSpeed(s => parseFloat(Math.min(SPEED_MAX, s + SPEED_BOOST).toFixed(1)))
            setLastBoost(detail.type === 'ravito' ? 'Ravito recu !' : 'Encouragement recu !')
            if (lastBoostTimer.current) clearTimeout(lastBoostTimer.current)
            lastBoostTimer.current = setTimeout(() => setLastBoost(null), 2500)
        }
        window.addEventListener('athlete-boost', handleBoost)
        return () => window.removeEventListener('athlete-boost', handleBoost)
    }, [])

    const speedPct = Math.round(((speed - SPEED_MIN) / (SPEED_MAX - SPEED_MIN)) * 100)
    const accentColor = getSpeedColor(speed)

    return (
        <div style={{
            backgroundColor: '#7c3aed',
            border: '3px solid #5b21b6',
            borderRadius: '16px',
            padding: '28px',
            color: '#fff',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            boxShadow: '0 10px 25px rgba(124, 58, 237, 0.3)',
        }}>
            <h3 style={{
                margin: '0 0 24px 0',
                fontSize: '1.1rem',
                fontWeight: 700,
                letterSpacing: '0.02em',
                color: '#fff',
            }}>
                Dashboard Athlete
            </h3>

            {/* Vitesse principale */}
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <span style={{
                    fontSize: '3.5rem',
                    fontWeight: 800,
                    color: '#fff',
                    textShadow: `0 0 24px ${accentColor}`,
                }}>
                    {speed.toFixed(1)}
                </span>
                <span style={{
                    fontSize: '1.1rem',
                    color: '#ddd6fe',
                    marginLeft: '6px',
                }}>km/h</span>
            </div>

            {/* Barre de vitesse */}
            <div style={{
                background: 'rgba(0,0,0,0.25)',
                borderRadius: '999px',
                height: '12px',
                marginBottom: '20px',
                overflow: 'hidden',
            }}>
                <div style={{
                    height: '100%',
                    width: `${speedPct}%`,
                    backgroundColor: accentColor,
                    borderRadius: '999px',
                    transition: 'width 0.5s ease, background-color 0.5s ease',
                    boxShadow: `0 0 10px ${accentColor}`,
                }} />
            </div>

            {/* Status */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
                fontSize: '0.9rem',
                color: '#ddd6fe',
                marginBottom: '20px',
            }}>
                <span>Statut : <strong style={{ color: '#fff' }}>{getStatusLabel(speed)}</strong></span>
                <span style={{ textAlign: 'right' }}>Cadence : <strong style={{ color: '#fff' }}>180 spm</strong></span>
            </div>

            {/* Notification de boost */}
            <div style={{
                height: '24px',
                textAlign: 'center',
                fontSize: '0.9rem',
                fontWeight: 700,
                color: '#fbbf24',
                transition: 'opacity 0.4s',
                opacity: lastBoost ? 1 : 0,
            }}>
                {lastBoost ?? ' '}
            </div>
        </div>
    )
}

export default Home
