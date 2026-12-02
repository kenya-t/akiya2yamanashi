import { useEffect, useRef, useState } from 'react'
import { divIcon } from 'leaflet'
import { Info, Map as MapIcon, Maximize, Minus, Plus, Route, Satellite, X } from 'lucide-react'
import { CircleMarker, MapContainer, Marker, Polyline, Popup, TileLayer, Tooltip, useMap } from 'react-leaflet'
import { Button } from '@/components/ui/button'
import { journeyModes } from '@/data/commute'
import { companyProfile } from '@/data/company-profile'
import { formatPrice, monthlyCost, properties } from '@/data/properties'
import 'leaflet/dist/leaflet.css'

const bounds = properties.map((property) => property.position)
const boundsOptions = { padding: [54, 56], maxZoom: 12 }
const mapLayers = [
  {
    id: 'pale',
    label: '地図',
    icon: MapIcon,
    url: 'https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png',
    attribution:
      '出典：<a href="https://maps.gsi.go.jp/development/ichiran.html">国土地理院（淡色地図）</a>',
    className: 'map-tiles--pale',
  },
  {
    id: 'photo',
    label: '航空写真',
    icon: Satellite,
    url: 'https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg',
    attribution:
      '出典：<a href="https://maps.gsi.go.jp/development/ichiran.html">国土地理院（全国最新写真）</a>',
    className: 'map-tiles--photo',
  },
]

function makePropertyIcon(selected) {
  return divIcon({
    className: selected ? 'property-pin is-selected' : 'property-pin',
    html: '<span class="property-pin__body" aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/></svg></span>',
    iconSize: [36, 43],
    iconAnchor: [18, 42],
  })
}

const propertyIcon = makePropertyIcon(false)
const selectedPropertyIcon = makePropertyIcon(true)

const workplaceIcon = divIcon({
  className: 'property-pin workplace-pin',
  html: '<span class="property-pin__body" aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="3" width="12" height="18" rx="2"/><path d="M10 21v-4h4v4M10 7h.01M14 7h.01M10 12h.01M14 12h.01"/></svg></span>',
  iconSize: [36, 43],
  iconAnchor: [18, 42],
})

function MapNavigation({ request, listings, commuteSummary }) {
  const map = useMap()

  useEffect(() => {
    if (request.revision === 0) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    map.stop()

    if (request.commute) {
      const positions = request.commute.legs.flatMap((leg) => leg.positions)
      const summaryHeight = commuteSummary.current?.offsetHeight ?? 0
      map.fitBounds(positions, {
        paddingTopLeft: [42, 65],
        paddingBottomRight: [48, summaryHeight + 38],
        maxZoom: 14,
        animate: !reduceMotion,
      })
      return
    }

    if (!request.property) {
      const visibleBounds = listings.length ? listings.map(({ position }) => position) : bounds
      map.fitBounds(visibleBounds, { ...boundsOptions, animate: !reduceMotion })
      return
    }

    if (reduceMotion) {
      map.setView(request.property.position, 14, { animate: false })
    } else {
      map.flyTo(request.property.position, 14, { duration: 0.85 })
    }
  }, [map, request, listings, commuteSummary])

  return null
}

function BaseTileLayer({ layer, onUnavailableChange }) {
  const loaded = useRef(false)

  const tileEvents = {
    tileload: () => {
      loaded.current = true
    },
    load: () => onUnavailableChange(!loaded.current),
  }

  return (
    <TileLayer
      url={layer.url}
      attribution={layer.attribution}
      className={layer.className}
      maxNativeZoom={18}
      eventHandlers={tileEvents}
    />
  )
}

export function PropertyMap({ request, listings, onSelect, onReset, onDetails, onHideCommute }) {
  const mapRef = useRef(null)
  const commuteSummary = useRef(null)
  const [tilesUnavailable, setTilesUnavailable] = useState(false)
  const [layerId, setLayerId] = useState(mapLayers[0].id)
  const activeLayer = mapLayers.find((layer) => layer.id === layerId) ?? mapLayers[0]

  function selectLayer(nextId) {
    if (nextId === layerId) return
    setTilesUnavailable(false)
    setLayerId(nextId)
  }

  return (
    <>
      <MapContainer
        ref={mapRef}
        className="property-map"
        bounds={bounds}
        boundsOptions={boundsOptions}
        zoomControl={false}
        minZoom={8}
        maxZoom={18}
      >
        <BaseTileLayer
          key={activeLayer.id}
          layer={activeLayer}
          onUnavailableChange={setTilesUnavailable}
        />
        <MapNavigation request={request} listings={listings} commuteSummary={commuteSummary} />
        {request.commute && <CommuteRouteLayer commute={request.commute} />}
        {listings.map((property) => {
          const selected = request.property?.id === property.id

          return (
            <Marker
              key={property.id}
              position={property.position}
              icon={selected ? selectedPropertyIcon : propertyIcon}
              title={property.title}
              zIndexOffset={selected ? 1000 : 0}
              eventHandlers={{ click: () => onSelect(property) }}
            />
          )
        })}
        {request.property && !request.commute && (
          <SelectedPropertyPopup
            key={request.revision}
            property={request.property}
            onDetails={onDetails}
          />
        )}
      </MapContainer>
      <div className="map-controls">
        <div className="map-layer-switch" role="group" aria-label="背景地図の切り替え">
          {mapLayers.map((layer) => {
            const Icon = layer.icon
            const active = layer.id === activeLayer.id

            return (
              <Button
                key={layer.id}
                variant={active ? 'default' : 'ghost'}
                className="map-layer-switch__button"
                aria-pressed={active}
                onClick={() => selectLayer(layer.id)}
              >
                <Icon size={15} aria-hidden="true" />
                {layer.label}
              </Button>
            )
          })}
        </div>
        <Button variant="outline" className="map-overview__button" onClick={onReset}>
          <Maximize size={16} aria-hidden="true" />
          表示範囲を戻す
        </Button>
      </div>
      {request.commute && (
        <CommuteSummary commute={request.commute} summaryRef={commuteSummary} onClose={onHideCommute} />
      )}
      {tilesUnavailable && (
        <p className="map-message" data-commute={Boolean(request.commute)} role="status">
          <Info size={16} aria-hidden="true" />
          背景地図を読み込めません。ネット接続をご確認ください。
        </p>
      )}
      <div className="map-zoom" role="group" aria-label="地図の拡大・縮小">
        <Button variant="ghost" size="icon" onClick={() => mapRef.current?.zoomIn()} aria-label="拡大">
          <Plus size={20} aria-hidden="true" />
        </Button>
        <Button variant="ghost" size="icon" onClick={() => mapRef.current?.zoomOut()} aria-label="縮小">
          <Minus size={20} aria-hidden="true" />
        </Button>
      </div>
    </>
  )
}

function CommuteRouteLayer({ commute }) {
  return (
    <>
      {commute.legs.map(({ mode, positions }, index) => (
        <Polyline key={'halo-' + index} positions={positions} interactive={false}
          pathOptions={{ color: '#fff', weight: 10, opacity: 0.94, dashArray: journeyModes[mode].dashArray }} />
      ))}
      {commute.legs.map(({ mode, positions }, index) => {
        const { color, dashArray } = journeyModes[mode]
        return (
          <Polyline key={mode + index} positions={positions} interactive={false} className="commute-route-path"
            pathOptions={{ color, dashArray, weight: mode === 'walk' ? 4 : 6 }} />
        )
      })}
      {commute.legs.slice(0, -1).map(({ positions }, index) => (
        <CircleMarker key={index} center={positions.at(-1)} radius={5} interactive={false}
          pathOptions={{ color: '#fff', weight: 2, fillColor: '#314858', fillOpacity: 1 }} />
      ))}
      <Marker position={companyProfile.position} icon={workplaceIcon} title={'勤務地：' + companyProfile.workplaceName}
        interactive={false} keyboard={false} zIndexOffset={1100}>
        <Tooltip direction="top" offset={[0, -44]} permanent>勤務地</Tooltip>
      </Marker>
    </>
  )
}

function CommuteSummary({ commute, summaryRef, onClose }) {
  const modes = [...new Set(commute.legs.map(({ mode }) => mode))]

  return (
    <aside ref={summaryRef} className="map-commute" aria-label="通勤ルートの概要">
      <div className="map-commute__header">
        <p><Route size={16} aria-hidden="true" />公共交通・サンプル <strong>約 {commute.minutes} 分</strong></p>
        <Button variant="ghost" size="icon" aria-label="通勤ルートを閉じる" onClick={onClose}>
          <X size={17} aria-hidden="true" />
        </Button>
      </div>
      <p className="map-commute__destination">勤務地　{companyProfile.workplaceName}<br />{companyProfile.address}</p>
      <ul className="map-commute__legend" aria-label="ルートの凡例">
        {modes.map((mode) => (
          <li key={mode}>
            <span aria-hidden="true" className="map-commute__swatch" data-mode={mode}
              style={{ color: journeyModes[mode].color }} />
            {journeyModes[mode].label}
          </li>
        ))}
      </ul>
    </aside>
  )
}

function SelectedPropertyPopup({ property, onDetails }) {
  return (
    <Popup
      className="property-popup"
      position={property.position}
      offset={[0, -38]}
      autoPan={false}
      closeOnClick={false}
    >
      <p className="property-popup__area">{property.area}</p>
      <strong>{property.title}</strong>
      <p>月額 {formatPrice(monthlyCost(property))} · {property.layout}</p>
      <Button size="sm" variant="outline" onClick={() => onDetails(property)}>
        物件詳細
      </Button>
    </Popup>
  )
}
