import { useMemo, useRef, useState } from 'react'
import { Building2, House, Info, MapPin, MapPinned, SearchX, UserRound, Warehouse } from 'lucide-react'
import { CompanyProfile } from '@/components/company-profile'
import { PropertyDialog } from '@/components/property-dialog'
import { PropertyFilters } from '@/components/property-filters'
import { PropertyMap } from '@/components/property-map'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { emptyFilters, filterProperties, formatMoveIn, formatPrice, monthlyCost, properties } from '@/data/properties'
import './App.css'

function PropertyListItem({ property, selected, onSelect, onDetails }) {
  const Icon = property.kind === '古民家' ? Warehouse : House
  const spotsUnknown = property.availableSpots === null

  return (
    <li className="property-card" data-selected={selected}>
      <Button variant="ghost" className="property-row" aria-pressed={selected}
        onClick={() => onSelect(property)}>
        <span className="property-row__icon" aria-hidden="true"><Icon size={22} strokeWidth={1.65} /></span>
        <span className="property-row__content">
          <span className="property-row__area"><MapPin size={13} aria-hidden="true" />{property.area}</span>
          <span className="property-row__title">{property.title}</span>
          <span className="property-row__facts">
            <span className="property-row__price">月額 <strong>{formatPrice(monthlyCost(property))}</strong></span>
            <span>{property.layout} · {formatMoveIn(property.availableFrom)}</span>
          </span>
        </span>
      </Button>
      <div className="property-card__footer">
        {spotsUnknown
          ? <Badge className="availability-badge">空き人数 要確認</Badge>
          : <Badge>空き {property.availableSpots} 名</Badge>}
        <Button variant="outline" size="sm" onClick={() => onDetails(property)} aria-label={property.title + 'の詳細を見る'}>
          詳細を見る
        </Button>
      </div>
    </li>
  )
}

function App() {
  const [draft, setDraft] = useState(emptyFilters)
  const [filters, setFilters] = useState(emptyFilters)
  const [request, setRequest] = useState({ property: null, commute: null, revision: 0 })
  const [detailProperty, setDetailProperty] = useState(null)
  const [profileOpen, setProfileOpen] = useState(false)
  const mapPanel = useRef(null)
  const profileToggle = useRef(null)
  const results = useMemo(() => filterProperties(properties, filters), [filters])

  function moveMap(property, commute = null) {
    setRequest(({ revision }) => ({ property, commute, revision: revision + 1 }))
  }

  function revealMapOnMobile() {
    if (window.matchMedia('(max-width: 780px)').matches) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      mapPanel.current?.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth' })
    }
  }

  function chooseFromList(property) {
    moveMap(property)
    revealMapOnMobile()
  }

  function showCommute(property, commute) {
    setProfileOpen(false)
    moveMap(property, commute)
    mapPanel.current?.focus({ preventScroll: true })
    revealMapOnMobile()
  }

  function hideCommute() {
    moveMap(request.property)
    mapPanel.current?.focus({ preventScroll: true })
  }

  function applyFilters(event) {
    event.preventDefault()
    setFilters(draft)
    moveMap(null)
  }

  function clearFilters() {
    setDraft(emptyFilters)
    setFilters(emptyFilters)
    moveMap(null)
  }

  function closeProfile() {
    profileToggle.current?.focus({ preventScroll: true })
    setProfileOpen(false)
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape' && profileOpen && !detailProperty) {
      event.preventDefault()
      closeProfile()
    }
  }

  return (
    <div className="app-shell" onKeyDown={handleKeyDown}>
      <header className="app-header">
        <div className="app-brand">
          <span className="app-brand__icon" aria-hidden="true"><House size={22} strokeWidth={1.8} /></span>
          <span>やまなし空き家マップ</span>
        </div>
        <div className="app-header__meta">
          <span><Building2 size={16} aria-hidden="true" />法人向けページ</span>
          <Button
            ref={profileToggle}
            variant="outline"
            size="icon"
            className="app-header__profile-toggle"
            aria-label="マイページ"
            title="マイページ"
            aria-controls="company-profile"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen((open) => !open)}
          >
            <UserRound size={19} aria-hidden="true" />
          </Button>
        </div>
      </header>
      <CompanyProfile open={profileOpen} onClose={closeProfile} />
      <main className="app-workspace">
        <div className="property-sidebar">
          <section className="property-search" aria-labelledby="search-title">
            <div className="property-sidebar__intro">
              <h1 id="search-title">社宅・共同住宅を探す</h1>
              <p>山梨県内の法人向け賃貸物件</p>
            </div>
            <PropertyFilters values={draft} onChange={setDraft} onSearch={applyFilters} onClear={clearFilters} />
          </section>
          <section className="property-results" aria-labelledby="results-title">
            <div className="property-sidebar__list-heading">
              <h2 id="results-title">検索結果</h2>
              <span className="property-sidebar__count" role="status">{results.length} 件</span>
            </div>
            {results.length > 0 ? (
              <ul className="property-list">
                {results.map((property) => (
                  <PropertyListItem key={property.id} property={property} selected={request.property?.id === property.id}
                    onSelect={chooseFromList} onDetails={setDetailProperty} />
                ))}
              </ul>
            ) : (
              <div className="property-empty">
                <SearchX size={22} aria-hidden="true" />
                <p>条件に合う物件がありません</p>
                <Button variant="outline" size="sm" onClick={clearFilters}>条件をクリア</Button>
              </div>
            )}
            <p className="property-sidebar__note">
              <Info size={15} aria-hidden="true" />物件情報と地図上の位置はサンプルです。
            </p>
          </section>
        </div>
        <section className="map-panel" ref={mapPanel} aria-label="空き家の地図" tabIndex={-1}>
          <div className="map-region"><MapPinned size={16} aria-hidden="true" />山梨県</div>
          <PropertyMap request={request} listings={results} onSelect={moveMap}
            onReset={() => moveMap(null)} onDetails={setDetailProperty}
            onHideCommute={hideCommute} />
        </section>
      </main>
      {detailProperty && (
        <PropertyDialog property={detailProperty} filters={filters}
          onClose={() => setDetailProperty(null)} onShowCommute={showCommute} />
      )}
    </div>
  )
}

export default App
