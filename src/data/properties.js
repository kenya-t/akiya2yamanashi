export const commuteModes = {
  car: '車',
  transit: '電車・バス',
  bicycle: '自転車',
  shuttle: '会社送迎',
}

export const workAreas = [
  { id: 'kofu', name: '甲府市', position: [35.6623, 138.5682] },
  { id: 'hokuto', name: '北杜市', position: [35.7765, 138.4237] },
  { id: 'nirasaki', name: '韮崎市', position: [35.708, 138.4461] },
  { id: 'koshu', name: '甲州市', position: [35.7043, 138.7293] },
  { id: 'minami-alps', name: '南アルプス市', position: [35.6084, 138.4652] },
  { id: 'fujikawaguchiko', name: '富士河口湖町', position: [35.4975, 138.7548] },
]

export function localDate(days = 0) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return [year, month, day].join('-')
}

// 物件と募集条件はすべて架空。座標はエリアの目安。
export const properties = [
  {
    id: 'oizumi',
    title: '八ヶ岳を望む古民家',
    area: '北杜市 大泉町',
    position: [35.8558, 138.4081],
    kind: '古民家',
    layout: '5DK',
    areaSqm: 118,
    capacity: 5,
    availableSpots: 4,
    residents: { foreignCount: 1, languages: ['ベトナム語', '日本語'] },
    availableFrom: localDate(),
    rent: 98000,
    monthlyFee: 3000,
    market: { areaLabel: '北杜市 大泉町周辺', averageMonthly: 112000, averagePricePerSqm: 1020 },
    transport: ['car', 'transit', 'shuttle'],
    amenities: '駐車場2台、冷暖房、洗濯機',
    access: 'バスと電車を乗り継ぐ通勤例を掲載。会社送迎の乗降場所は要相談。',
  },
  {
    id: 'hosaka',
    title: '庭のある小さな平屋',
    area: '韮崎市 穂坂町',
    position: [35.7271, 138.4727],
    kind: '平屋',
    layout: '3DK',
    areaSqm: 68,
    capacity: 3,
    availableSpots: 3,
    residents: { foreignCount: 0, languages: [] },
    availableFrom: localDate(14),
    rent: 68000,
    monthlyFee: 0,
    market: { areaLabel: '韮崎市 穂坂町周辺', averageMonthly: 76000, averagePricePerSqm: 1120 },
    transport: ['car', 'transit', 'bicycle'],
    amenities: '駐車場2台、冷暖房、庭',
    access: 'バスと電車を乗り継ぐ通勤例を掲載。車や自転車も利用できます。',
  },
  {
    id: 'kamiishida',
    title: '暮らしやすい街なかの家',
    area: '甲府市 上石田',
    position: [35.6517, 138.5513],
    kind: '戸建て',
    layout: '4DK',
    areaSqm: 82,
    capacity: 4,
    availableSpots: 4,
    residents: { foreignCount: 0, languages: [] },
    availableFrom: localDate(),
    rent: 85000,
    monthlyFee: 4000,
    market: { areaLabel: '甲府市 上石田周辺', averageMonthly: 98000, averagePricePerSqm: 1240 },
    transport: ['car', 'transit', 'bicycle'],
    amenities: '駐車場1台、冷暖房、冷蔵庫、洗濯機',
    access: '甲府駅方面の路線バスを利用。最寄りのバス停まで徒歩約6分。',
  },
  {
    id: 'katsunuma',
    title: 'ぶどう畑に囲まれた一軒家',
    area: '甲州市 勝沼町',
    position: [35.6658, 138.7328],
    kind: '戸建て',
    layout: '4LDK',
    areaSqm: 106,
    capacity: 5,
    availableSpots: 5,
    residents: { foreignCount: null, languages: null },
    availableFrom: localDate(30),
    rent: 112000,
    monthlyFee: 3000,
    market: { areaLabel: '甲州市 勝沼町周辺', averageMonthly: 96000, averagePricePerSqm: 1140 },
    transport: ['car', 'transit', 'shuttle'],
    amenities: '駐車場3台、冷暖房、独立洗面台',
    access: '勝沼ぶどう郷駅方面のバスを利用。会社送迎の利用は要相談。',
  },
  {
    id: 'ashiyasu',
    title: '山あいの静かな古民家',
    area: '南アルプス市 芦安',
    position: [35.6365, 138.3867],
    kind: '古民家',
    layout: '5K',
    areaSqm: 110,
    capacity: 5,
    availableSpots: null,
    residents: { foreignCount: 2, languages: ['インドネシア語', '日本語'] },
    availableFrom: localDate(),
    rent: 72000,
    monthlyFee: 2000,
    market: { areaLabel: '南アルプス市 芦安周辺', averageMonthly: 84000, averagePricePerSqm: 890 },
    transport: ['car', 'transit', 'shuttle'],
    amenities: '駐車場2台、冷暖房、物置',
    access: 'バスを使う通勤例を掲載。会社送迎の利用は要相談。',
  },
  {
    id: 'kodachi',
    title: '湖畔近くの森の家',
    area: '富士河口湖町 小立',
    position: [35.4992, 138.7475],
    kind: '戸建て',
    layout: '2LDK',
    areaSqm: 62,
    capacity: 2,
    availableSpots: 2,
    residents: { foreignCount: 0, languages: [] },
    availableFrom: localDate(7),
    rent: 75000,
    monthlyFee: 3000,
    market: { areaLabel: '富士河口湖町 小立周辺', averageMonthly: 88000, averagePricePerSqm: 1380 },
    transport: ['car', 'transit', 'bicycle'],
    amenities: '駐車場1台、冷暖房、冷蔵庫',
    access: '河口湖駅方面の路線バスを利用。最寄りのバス停まで徒歩約8分。',
  },
]

export const emptyFilters = { workplace: '', people: '', date: '', budget: '', transport: '' }
export const workplaceRadiusKm = 20

const amountInTenThousands = new Intl.NumberFormat('ja-JP', { maximumFractionDigits: 2 })
const yenFormatter = new Intl.NumberFormat('ja-JP')

export function monthlyCost(property) {
  return property.rent + property.monthlyFee
}

export function pricePerSqm(property) {
  return Math.round(monthlyCost(property) / property.areaSqm)
}

export function formatPrice(amount) {
  return amountInTenThousands.format(amount / 10000) + '万円'
}

export function formatYenPerSqm(amount) {
  return yenFormatter.format(amount) + '円/㎡'
}

export function formatMoveIn(date) {
  return date <= localDate() ? '即入居可' : date.replaceAll('-', '/')
}

function distanceKm([lat1, lon1], [lat2, lon2]) {
  const radians = Math.PI / 180
  const haversine = Math.sin((lat2 - lat1) * radians / 2) ** 2
    + Math.cos(lat1 * radians) * Math.cos(lat2 * radians) * Math.sin((lon2 - lon1) * radians / 2) ** 2

  return 6371 * 2 * Math.asin(Math.sqrt(haversine))
}

export function filterProperties(list, filters) {
  const workplace = workAreas.find((area) => area.id === filters.workplace)
  const people = Number(filters.people)
  const budget = Math.round(Number(filters.budget) * 10000)

  return list.filter((property) => {
    if (workplace && distanceKm(workplace.position, property.position) > workplaceRadiusKm) return false
    if (people > property.capacity) return false
    if (property.availableSpots !== null && people > property.availableSpots) return false
    if (filters.date && property.availableFrom > filters.date) return false
    if (filters.budget && monthlyCost(property) > budget) return false
    return !filters.transport || property.transport.includes(filters.transport)
  })
}
