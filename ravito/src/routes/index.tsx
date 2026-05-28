import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import StockPage from '../pages/StockPage'
import EncouragementsPage from '../pages/EncouragementsPage'

function sendBoost(type: 'ravito' | 'cheer') {
    window.dispatchEvent(new CustomEvent('athlete-boost', { detail: { type } }))
}

export const Route = createFileRoute('/')({ component: Home })

type Page = 'home' | 'stock' | 'encouragements'

function Home() {
    const [currentPage, setCurrentPage] = useState<Page>('home')
    const [ravitoCount, setRavitoCount] = useState(0)
    const [cheerCount, setCheerCount] = useState(0)
    const [lastAction, setLastAction] = useState<string | null>(null)

    const handleRavito = () => {
        sendBoost('ravito')
        setRavitoCount(c => c + 1)
        setLastAction('Ravito envoye !')
        setTimeout(() => setLastAction(null), 2000)
    }

    const handleCheer = () => {
        sendBoost('cheer')
        setCheerCount(c => c + 1)
        setLastAction('Encouragement envoye !')
        setTimeout(() => setLastAction(null), 2000)
    }

    const navLinkStyle = (page: Page): React.CSSProperties => ({
        fontSize: '0.85rem',
        fontWeight: 600,
        color: currentPage === page ? '#fff' : '#2563eb',
        backgroundColor: currentPage === page ? '#2563eb' : 'transparent',
        padding: '6px 12px',
        borderRadius: '8px',
        border: 'none',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
    })

    return (
        <div style={{
            backgroundColor: '#dbeafe',
            border: '3px solid #2563eb',
            borderRadius: '16px',
            padding: '28px',
            color: '#1e3a8a',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            boxShadow: '0 10px 25px rgba(37, 99, 235, 0.2)',
        }}>
            {/* Navigation interne */}
            <div style={{
                display: 'flex',
                gap: '8px',
                marginBottom: '20px',
                paddingBottom: '16px',
                borderBottom: '2px solid #bfdbfe',
            }}>
                <button
                    onClick={() => setCurrentPage('home')}
                    style={navLinkStyle('home')}
                >
                    Accueil
                </button>
                <button
                    onClick={() => setCurrentPage('stock')}
                    style={navLinkStyle('stock')}
                >
                    Stock
                </button>
                <button
                    onClick={() => setCurrentPage('encouragements')}
                    style={navLinkStyle('encouragements')}
                >
                    Encouragements
                </button>
            </div>

            {currentPage === 'home' && (
                <>
                    <h3 style={{
                        margin: '0 0 24px 0',
                        fontSize: '1.1rem',
                        fontWeight: 700,
                        letterSpacing: '0.02em',
                        color: '#1d4ed8',
                    }}>
                        Station Ravito
                    </h3>

                    <p style={{
                        margin: '0 0 24px 0',
                        fontSize: '0.95rem',
                        color: '#1e40af',
                    }}>
                        Prochain ravitaillement : <strong>KM 25</strong>
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                        {/* Bouton Ravito */}
                        <button
                            onClick={handleRavito}
                            style={{
                                width: '100%',
                                padding: '14px 20px',
                                background: '#2563eb',
                                color: '#fff',
                                border: 'none',
                                borderRadius: '12px',
                                fontSize: '1rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                                boxShadow: '0 4px 6px rgba(37, 99, 235, 0.3)',
                                transition: 'all 0.2s ease',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.background = '#1d4ed8'
                                e.currentTarget.style.transform = 'translateY(-2px)'
                                e.currentTarget.style.boxShadow = '0 8px 15px rgba(37, 99, 235, 0.4)'
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.background = '#2563eb'
                                e.currentTarget.style.transform = 'translateY(0)'
                                e.currentTarget.style.boxShadow = '0 4px 6px rgba(37, 99, 235, 0.3)'
                            }}
                        >
                            Envoyer ravito ({ravitoCount})
                        </button>

                        {/* Bouton Cheer */}
                        <button
                            onClick={handleCheer}
                            style={{
                                width: '100%',
                                padding: '14px 20px',
                                background: 'transparent',
                                color: '#2563eb',
                                border: '2px solid #2563eb',
                                borderRadius: '12px',
                                fontSize: '1rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.background = '#2563eb'
                                e.currentTarget.style.color = '#fff'
                                e.currentTarget.style.transform = 'translateY(-2px)'
                                e.currentTarget.style.boxShadow = '0 8px 15px rgba(37, 99, 235, 0.3)'
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.background = 'transparent'
                                e.currentTarget.style.color = '#2563eb'
                                e.currentTarget.style.transform = 'translateY(0)'
                                e.currentTarget.style.boxShadow = 'none'
                            }}
                        >
                            Envoyer un encouragement ({cheerCount})
                        </button>
                    </div>

                    {/* Feedback */}
                    <div style={{
                        marginTop: '20px',
                        height: '24px',
                        textAlign: 'center',
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        color: '#1d4ed8',
                        opacity: lastAction ? 1 : 0,
                        transition: 'opacity 0.3s',
                    }}>
                        {lastAction ?? ' '}
                    </div>
                </>
            )}

            {currentPage === 'stock' && <StockPage />}

            {currentPage === 'encouragements' && <EncouragementsPage />}
        </div>
    )
}

export default Home
