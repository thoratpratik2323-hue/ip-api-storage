import React, { useState, useEffect, useMemo } from 'react'
import { Search, Globe, Shield, Zap, ExternalLink, Filter, Terminal, Cpu } from 'lucide-react'
import './index.css'

const API_SOURCE_URL = 'https://raw.githubusercontent.com/ngongcm/public-api-list/main/README.md'

const CORE_APIS = [
  { name: 'NASA Open API', url: 'https://api.nasa.gov/', description: 'Direct access to space images, Mars rover data, and planetary stats.', auth: 'apiKey', https: true, free: 'Free', category: 'Nexus Core' },
  { name: 'Google Maps Engine', url: 'https://developers.google.com/maps', description: 'Real-time routing, geolocation, and satellite imagery globally.', auth: 'apiKey', https: true, free: 'Freemium', category: 'Nexus Core' },
  { name: 'Spotify Web API', url: 'https://developer.spotify.com/documentation/web-api/', description: 'Control playback, search music, and access artist metadata.', auth: 'OAuth2', https: true, free: 'Free', category: 'Nexus Core' },
  { name: 'GitHub Universe', url: 'https://docs.github.com/en/rest', description: 'Monitor commits, pull requests, and manage repositories programmatically.', auth: 'OAuth / Token', https: true, free: 'Free', category: 'Nexus Core' },
  { name: 'PokeAPI Engine', url: 'https://pokeapi.co/', description: 'Synchronous RESTful interface for total Pokémon creature data.', auth: 'No', https: true, free: 'Free', category: 'Nexus Core' },
  { name: 'Discord Dev Console', url: 'https://discord.com/developers/docs/intro', description: 'Build bots and integrate webhooks into Discord ecosystems.', auth: 'Bot Token', https: true, free: 'Free', category: 'Nexus Core' },
  { name: 'Stripe Finance', url: 'https://stripe.com/docs/api', description: 'The gold standard for global payment processing and recurring billing.', auth: 'apiKey', https: true, free: 'Paid', category: 'Nexus Core' },
  { name: 'Twilio Cloud', url: 'https://www.twilio.com/docs/api', description: 'Programmatic SMS, Voice, and WhatsApp integration over cellular networks.', auth: 'apiKey', https: true, free: 'Paid', category: 'Nexus Core' }
]

function App() {
  const [apis, setApis] = useState([])
  const [categories, setCategories] = useState(['All'])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchAndParse = async () => {
      try {
        const response = await fetch(API_SOURCE_URL)
        if (!response.ok) throw new Error('CONNECTION_FAILURE')
        const text = await response.text()
        
        const sections = text.split('## ').slice(1) // Skip first part
        let allParsedApis = []
        let catSet = new Set(['All'])

        sections.forEach(section => {
          const lines = section.split('\n')
          const headerLine = lines[0].trim()
          
          // Match category and emoji
          const catNameMatch = headerLine.match(/^(?:[\uD800-\uDBFF][\uDC00-\uDFFF]\s+)?(.+)$/i)
          const catName = catNameMatch ? catNameMatch[1].trim() : headerLine

          // Find table lines
          const tableLines = lines.filter(l => l.includes('|') && !l.includes('---') && !l.toLowerCase().includes('api | description'))

          tableLines.forEach(line => {
            const cols = line.split('|').map(c => c.trim()).filter(c => c.length > 0)
            if (cols.length >= 2) {
              // Extract link and name from "[Name](Link)"
              const nameMatch = cols[0].match(/\[(.*?)\]\((.*?)\)/)
              const name = nameMatch ? nameMatch[1] : cols[0]
              const url = nameMatch ? nameMatch[2] : '#'
              
              allParsedApis.push({
                name,
                url,
                description: cols[1] || 'No description available',
                auth: cols[2] || 'Unknown',
                https: cols[3] === '✅' || cols[3]?.toLowerCase() === 'yes',
                free: cols[4] || 'Unknown',
                category: catName
              })
              catSet.add(catName)
            }
          })
        })

        setApis([...CORE_APIS, ...allParsedApis])
        setCategories(Array.from(new Set(['All', ...CORE_APIS.map(a => a.category), ...catSet])))
        setLoading(false)
      } catch (err) {
        console.error(err)
        setError('DATASET_SYNC_FAILED')
        setLoading(false)
      }
    }

    fetchAndParse()
  }, [])

  const filteredApis = useMemo(() => {
    return apis.filter(api => {
      const matchesSearch = 
        api.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        api.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === 'All' || api.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [apis, searchQuery, selectedCategory])

  return (
    <>
      <div className="nexus-bg">
        <div className="nexus-grid"></div>
      </div>

      <header className="hud-container">
        <div className="hud-logo">
          <Terminal size={24} /> IP API STORAGE 2.5
        </div>
        <div className="hud-stats">
          <div className="stat-item">
            <span className="stat-label">TOTAL_STORAGE</span>
            <span className="stat-value">{loading ? '...' : apis.length}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">STATUS</span>
            <span className="stat-value">{error ? 'OFFLINE' : (loading ? 'SYNCED' : 'ONLINE')}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">ENVIRONMENT</span>
            <span className="stat-value">PRODUCTION_STORAGE</span>
          </div>
        </div>
      </header>

      <main>
        <div className="search-wrapper">
          <div className="search-container">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              className="search-input" 
              placeholder="QUERY STORAGE..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <nav className="category-filter">
          {categories.map(cat => (
            <button 
              key={cat}
              className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </nav>

        {loading ? (
          <div className="loading-container">
            <div className="loader"></div>
          </div>
        ) : error ? (
          <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--accent-purple)' }}>
            <h2>CRITICAL SYSTEM ERROR: {error}</h2>
            <p>Database synchronization failed. Please check network logs.</p>
          </div>
        ) : (
          <div className="api-grid">
            {filteredApis.length > 0 ? (
              filteredApis.map((api, idx) => (
                <div className={`api-card ${api.category === 'Nexus Core' ? 'nexus-core-card' : ''}`} key={idx}>
                  <div className="api-category-tag">{api.category}</div>
                  <h3 className="api-title">
                    {api.name}
                    {api.category === 'Nexus Core' && <Cpu size={14} style={{marginLeft: 8, color: 'var(--accent-purple)'}} />}
                  </h3>
                  <p className="api-desc">{api.description}</p>
                  
                  <div className="api-footer">
                    {api.auth !== 'None' && api.auth !== 'No' && <span className="badge badge-featured"><Shield size={10} style={{marginRight:4}} /> {api.auth}</span>}
                    {api.https && <span className="badge"><Globe size={10} style={{marginRight:4}} /> HTTPS</span>}
                    <span className="badge">{api.free}</span>
                  </div>

                  <a href={api.url} target="_blank" rel="noopener noreferrer" className="api-link">
                    INITIALIZE LINK <ExternalLink size={16} />
                  </a>
                </div>
              ))
            ) : (
              <div style={{gridColumn: '1/-1', textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                <p>NO MATCHES FOUND FOR SPECIFIED PROTOCOL.</p>
              </div>
            )}
          </div>
        )}
      </main>

      <footer style={{ padding: '2rem', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
        POWERED BY IP PROTOCOL | DATA SOURCE: NGONGCM/PUBLIC-API-LIST
      </footer>
    </>
  )
}

export default App
