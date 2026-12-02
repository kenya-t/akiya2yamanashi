import { companyProfile } from './company-profile.js'

export const journeyModes = {
  walk: { label: '徒歩', color: '#465569', dashArray: '4 8' },
  bus: { label: 'バス', color: '#096d72' },
  train: { label: '電車', color: '#4146ab' },
}

// 各区間の形状と時間は画面確認用のサンプル。
const sampleJourneys = {
  oizumi: [
    { mode: 'walk', minutes: 8, to: [35.8534, 138.4037] },
    {
      mode: 'bus',
      minutes: 26,
      via: [[35.8491, 138.3951], [35.8415, 138.3923], [35.8326, 138.3797]],
      to: [35.8263, 138.3656],
    },
    {
      mode: 'train',
      minutes: 33,
      via: [[35.8156, 138.3772], [35.7969, 138.3945], [35.7568, 138.4194],
        [35.7104, 138.4515], [35.6917, 138.4853], [35.6685, 138.5208], [35.665, 138.5408]],
      to: [35.6671, 138.5687],
    },
    { mode: 'walk', minutes: 10, via: [[35.6647, 138.5688]] },
  ],
  hosaka: [
    { mode: 'walk', minutes: 9, to: [35.7248, 138.4692] },
    {
      mode: 'bus',
      minutes: 16,
      via: [[35.7207, 138.465], [35.7155, 138.4609], [35.709, 138.4532]],
      to: [35.7104, 138.4515],
    },
    {
      mode: 'train',
      minutes: 16,
      via: [[35.6917, 138.4853], [35.6685, 138.5208], [35.665, 138.5408]],
      to: [35.6671, 138.5687],
    },
    { mode: 'walk', minutes: 8, via: [[35.6647, 138.5688]] },
  ],
  kamiishida: [
    { mode: 'walk', minutes: 6, to: [35.6537, 138.5528] },
    {
      mode: 'bus',
      minutes: 12,
      via: [[35.6571, 138.5535], [35.6599, 138.5583], [35.665, 138.5636]],
      to: [35.667, 138.5688],
    },
    { mode: 'walk', minutes: 8, via: [[35.6647, 138.5688]] },
  ],
  katsunuma: [
    { mode: 'walk', minutes: 18, via: [[35.6708, 138.7372]], to: [35.6726, 138.7435] },
    {
      mode: 'train',
      minutes: 25,
      via: [[35.7048, 138.734], [35.7025, 138.72], [35.6876, 138.6847], [35.6579, 138.6395], [35.6595, 138.6074], [35.666, 138.5887]],
      to: [35.6671, 138.5687],
    },
    { mode: 'walk', minutes: 8, via: [[35.6647, 138.5688]] },
  ],
  ashiyasu: [
    { mode: 'walk', minutes: 5, to: [35.6378, 138.3894] },
    {
      mode: 'bus',
      minutes: 54,
      via: [[35.6389, 138.4001], [35.6547, 138.4154], [35.6602, 138.4388],
        [35.6532, 138.4629], [35.648, 138.4948], [35.6538, 138.521], [35.6623, 138.5464]],
      to: [35.6665, 138.5683],
    },
    { mode: 'walk', minutes: 8, via: [[35.6642, 138.569]] },
  ],
  kodachi: [
    { mode: 'walk', minutes: 11, via: [[35.5014, 138.7483]], to: [35.5025, 138.7512] },
    {
      mode: 'bus',
      minutes: 83,
      via: [[35.515, 138.7398], [35.5225, 138.7607], [35.5555, 138.7737], [35.5834, 138.7201],
        [35.6233, 138.6803], [35.6372, 138.6338], [35.6508, 138.5863]],
      to: [35.6665, 138.5683],
    },
    { mode: 'walk', minutes: 7 },
  ],
}

export function getSampleCommute(property) {
  const journey = sampleJourneys[property.id]
  if (!journey) return null

  let from = property.position
  const legs = journey.map(({ mode, minutes, via = [], to = companyProfile.position }) => {
    const positions = [from, ...via, to]
    from = to
    return { mode, minutes, positions }
  })

  return { legs, minutes: legs.reduce((total, leg) => total + leg.minutes, 0) }
}
