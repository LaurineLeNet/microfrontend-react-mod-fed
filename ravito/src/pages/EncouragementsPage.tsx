interface Supporter {
  name: string
  message: string
}

const supporters: Supporter[] = [
  { name: 'Marie', message: 'Allez, dernier effort ! 💪' },
  { name: 'Thomas', message: 'Tu es incroyable, continue ! 🔥' },
  { name: 'Sophie', message: 'On pense très fort à toi ! ❤️' },
  { name: 'Lucas', message: 'Le KM 25 est à toi ! 🏃‍♂️' },
  { name: 'Emma', message: 'Ne lâche rien, champion ! 🏆' },
  { name: 'Hugo', message: 'Toute la famille te soutient ! 👏' },
  { name: 'Camille', message: 'Tu vas tout déchirer ! 💥' },
  { name: 'Antoine', message: "On t'attend à l'arrivée ! 🎉" },
]

export default function EncouragementsPage() {
  return (
    <div>
      <h4
        style={{
          margin: '0 0 20px 0',
          fontSize: '1rem',
          fontWeight: 700,
          color: '#1d4ed8',
        }}
      >
        🎉 Supporters en ligne
      </h4>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {supporters.map((supporter) => (
          <div
            key={supporter.name}
            style={{
              padding: '14px 16px',
              backgroundColor: '#eff6ff',
              borderRadius: '10px',
              border: '1px solid #bfdbfe',
            }}
          >
            <div
              style={{
                fontSize: '0.9rem',
                fontWeight: 700,
                color: '#1d4ed8',
                marginBottom: '4px',
              }}
            >
              {supporter.name}
            </div>
            <div
              style={{
                fontSize: '0.9rem',
                color: '#1e40af',
                fontStyle: 'italic',
              }}
            >
              “{supporter.message}”
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
