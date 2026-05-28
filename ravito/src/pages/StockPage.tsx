interface StockItem {
  name: string
  quantity: number
  unit: string
  icon: string
}

const stockItems: StockItem[] = [
  { name: 'Eau', quantity: 50, unit: 'bouteilles', icon: '💧' },
  { name: 'Bananes', quantity: 30, unit: 'unités', icon: '🍌' },
  { name: 'Gels énergétiques', quantity: 25, unit: 'sachets', icon: '⚡' },
  { name: 'Barres de céréales', quantity: 20, unit: 'barres', icon: '🍫' },
  { name: 'Oranges', quantity: 40, unit: 'morceaux', icon: '🍊' },
  { name: 'Sel de tablette', quantity: 15, unit: 'unités', icon: '🧂' },
  { name: 'Boisson isotonique', quantity: 35, unit: 'bidons', icon: '🥤' },
  { name: 'Raisins secs', quantity: 12, unit: 'sachets', icon: '🍇' },
]

export default function StockPage() {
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
        📦 Provisions disponibles
      </h4>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {stockItems.map((item) => (
          <div
            key={item.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 16px',
              backgroundColor: '#eff6ff',
              borderRadius: '10px',
              border: '1px solid #bfdbfe',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '1.3rem' }}>{item.icon}</span>
              <span
                style={{
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  color: '#1e40af',
                }}
              >
                {item.name}
              </span>
            </div>
            <span
              style={{
                fontSize: '0.85rem',
                fontWeight: 700,
                color: '#2563eb',
                backgroundColor: '#dbeafe',
                padding: '4px 10px',
                borderRadius: '999px',
              }}
            >
              {item.quantity} {item.unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
