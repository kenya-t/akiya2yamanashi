import { useCallback, useEffect, useRef, useState } from 'react'
import { Building2, CircleCheck, House, Mail, MapPin, Route, X } from 'lucide-react'
import { PropertyGallery } from '@/components/property-gallery'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DatePicker } from '@/components/ui/date-picker'
import { getSampleCommute, journeyModes } from '@/data/commute'
import { companyProfile } from '@/data/company-profile'
import { commuteModes, formatMoveIn, formatPrice, formatYenPerSqm, localDate, monthlyCost, pricePerSqm } from '@/data/properties'

function isBackdrop(event) {
  if (event.target !== event.currentTarget) return false

  const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect()
  return event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom
}

function ResidentDetails({ residents }) {
  const { foreignCount = null, languages = null } = residents ?? {}

  return (
    <section className="detail-section">
      <h3>現在の入居状況</h3>
      <dl className="detail-facts mt-2">
        <div>
          <dt>入居中の外国人</dt>
          <dd>{foreignCount === null
            ? <Badge className="availability-badge">要確認</Badge>
            : foreignCount + ' 名'}</dd>
        </div>
        <div>
          <dt>主に使われている言語</dt>
          <dd className="flex flex-wrap gap-1.5">
            {languages === null
              ? <Badge className="availability-badge">要確認</Badge>
              : languages.length === 0
                ? '入居者なし'
                : languages.map((language) => <Badge key={language}>{language}</Badge>)}
          </dd>
        </div>
      </dl>
      <p className="text-[13px]">人数と言語はデモ用のサンプルです。</p>
    </section>
  )
}

function MarketMetricCard({ title, propertyValue, marketValue, formatValue }) {
  const diff = propertyValue - marketValue
  const percent = Math.round((diff / marketValue) * 100)
  const tone = diff < 0 ? 'lower' : diff > 0 ? 'higher' : 'same'
  const diffLabel =
    diff < 0
      ? `相場より ${formatValue(Math.abs(diff))} 安い（${percent}%）`
      : diff > 0
        ? `相場より ${formatValue(Math.abs(diff))} 高い（+${percent}%）`
        : '相場と同水準'
  const maxValue = Math.max(propertyValue, marketValue, 1)
  const propertyWidth = Math.round((propertyValue / maxValue) * 100)
  const marketWidth = Math.round((marketValue / maxValue) * 100)

  return (
    <div className="detail-market__card">
      <div className="detail-market__card-header">
        <h4>{title}</h4>
        <Badge className="detail-market__badge" data-tone={tone}>{diffLabel}</Badge>
      </div>
      <dl className="detail-market__rows">
        <div className="detail-market__row">
          <div className="detail-market__row-label">
            <dt>この物件</dt>
            <dd className="is-property">{formatValue(propertyValue)}</dd>
          </div>
          <div className="detail-market__track" aria-hidden="true">
            <span className="detail-market__bar is-property" style={{ width: propertyWidth + '%' }} />
          </div>
        </div>
        <div className="detail-market__row">
          <div className="detail-market__row-label">
            <dt>近隣相場平均</dt>
            <dd>{formatValue(marketValue)}</dd>
          </div>
          <div className="detail-market__track" aria-hidden="true">
            <span className="detail-market__bar" style={{ width: marketWidth + '%' }} />
          </div>
        </div>
      </dl>
    </div>
  )
}

function MarketComparison({ property }) {
  const currentMonthly = monthlyCost(property)
  const currentPricePerSqm = pricePerSqm(property)
  const { market } = property

  return (
    <section className="detail-section">
      <h3>近隣賃貸相場との比較</h3>
      <p className="detail-market__lead">
        {market.areaLabel}の平均値との比較（延床面積 {property.areaSqm}㎡）
      </p>
      <div className="detail-market__grid">
        <MarketMetricCard
          title="月額合計（共益費込み）"
          propertyValue={currentMonthly}
          marketValue={market.averageMonthly}
          formatValue={formatPrice}
        />
        <MarketMetricCard
          title="平米単価（1㎡あたり）"
          propertyValue={currentPricePerSqm}
          marketValue={market.averagePricePerSqm}
          formatValue={formatYenPerSqm}
        />
      </div>
      <p className="detail-market__note">
        近隣賃貸相場と面積はデモ用の参考値です。平米単価は月額合計（賃料＋共益費）をもとに算出しています。
      </p>
    </section>
  )
}

function PropertyDetails({ property, onShowCommute }) {
  const commute = getSampleCommute(property)

  return (
    <>
      <PropertyGallery layout={property.layout} />
      <div className="detail-overview">
        <div className="detail-overview__cost">
          <span>月額合計</span>
          <strong>{formatPrice(monthlyCost(property))}</strong>
          <span>共益費込み</span>
        </div>
        <dl className="detail-facts">
          <div><dt>間取り</dt><dd>{property.layout}（{property.areaSqm}㎡）</dd></div>
          <div><dt>入居上限</dt><dd>{property.capacity} 名</dd></div>
          <div>
            <dt>空き人数</dt>
            <dd>{property.availableSpots === null
              ? <Badge className="availability-badge">要確認</Badge>
              : property.availableSpots + ' 名'}</dd>
          </div>
          <div><dt>入居可能日</dt><dd>{formatMoveIn(property.availableFrom)}</dd></div>
        </dl>
      </div>
      <MarketComparison property={property} />
      <ResidentDetails residents={property.residents} />
      <section className="detail-section">
        <h3>通勤手段</h3>
        <div className="detail-transport">
          {property.transport.map((mode) => <Badge key={mode}>{commuteModes[mode]}</Badge>)}
        </div>
        <p>{property.access}</p>
        <div className="detail-commute">
          <dl>
            <dt>勤務地（マイページの企業住所）</dt>
            <dd>{companyProfile.workplaceName}<br />{companyProfile.address}</dd>
          </dl>
          {commute ? (
            <>
              <div className="detail-commute__result">
                <strong>公共交通で約 {commute.minutes} 分</strong>
                <Button variant="outline" onClick={() => onShowCommute(commute)}>
                  <Route size={16} aria-hidden="true" />
                  通勤ルートを地図に表示
                </Button>
              </div>
              <ol className="detail-commute__legs" aria-label="区間別の所要時間">
                {commute.legs.map(({ mode, minutes }, index) => (
                  <li key={mode + index}><Badge>{journeyModes[mode].label} {minutes} 分</Badge></li>
                ))}
              </ol>
              <p className="detail-commute__note">経路と所要時間はデモ用のサンプルです。</p>
            </>
          ) : (
            <p className="detail-commute__note"><strong>公共交通ルートは要確認</strong></p>
          )}
        </div>
      </section>
      <section className="detail-section">
        <h3>入居条件・設備</h3>
        <p>法人契約可。外国人従業員の入居可。</p>
        <p>{property.amenities}</p>
      </section>
      <section className="detail-section">
        <h3>費用の内訳</h3>
        <dl className="detail-costs">
          <div><dt>月額賃料</dt><dd>{formatPrice(property.rent)}</dd></div>
          <div><dt>共益費</dt><dd>{property.monthlyFee ? formatPrice(property.monthlyFee) : '0円'}</dd></div>
        </dl>
      </section>
    </>
  )
}

export function PropertyDialog({ property, filters, onClose, onShowCommute }) {
  const [step, setStep] = useState('details')
  const [form, setForm] = useState({
    people: filters.people,
    date: filters.date,
    message: '',
  })
  const dialogRef = useRef(null)
  const [dialogNode, setDialogNode] = useState(null)
  const titleRef = useRef(null)
  const backdropPressed = useRef(false)
  const title = step === 'details' ? property.title
    : step === 'inquiry' ? 'お問い合わせ' : '模擬送信が完了しました'

  const attachDialog = useCallback((node) => {
    dialogRef.current = node
    setDialogNode(node)
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
  }, [])

  useEffect(() => {
    titleRef.current.focus({ preventScroll: true })
  }, [step])

  function updateForm(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function submitInquiry(event) {
    event.preventDefault()
    setStep('complete')
  }

  function closeDialog() {
    dialogRef.current.close()
  }

  function handleDialogClick(event) {
    const clickedBackdrop = backdropPressed.current && isBackdrop(event)
    backdropPressed.current = false
    if (clickedBackdrop) closeDialog()
  }

  function showCommute(commute) {
    closeDialog()
    onShowCommute(property, commute)
  }

  return (
    <dialog
      className="property-dialog"
      data-step={step}
      ref={attachDialog}
      aria-labelledby="dialog-title"
      onClose={onClose}
      onPointerDown={(event) => { backdropPressed.current = isBackdrop(event) }}
      onClick={handleDialogClick}
    >
      <div className="property-dialog__header">
        <span className="property-dialog__icon" aria-hidden="true">
          {step === 'details' && <House size={24} />}
          {step === 'inquiry' && <Mail size={23} />}
          {step === 'complete' && <CircleCheck size={25} />}
        </span>
        <div className="property-dialog__heading">
          {step === 'details' && (
            <p className="property-dialog__area"><MapPin size={14} aria-hidden="true" />{property.area}</p>
          )}
          <h2 id="dialog-title" ref={titleRef} tabIndex={-1}>{title}</h2>
          {step === 'details' && (
            <div className="detail-transport">
              <Badge>募集中</Badge>
              <Badge><Building2 size={13} aria-hidden="true" />法人向け賃貸</Badge>
            </div>
          )}
        </div>
        <Button variant="ghost" size="icon" aria-label="閉じる" onClick={closeDialog}>
          <X size={20} aria-hidden="true" />
        </Button>
      </div>
      {step === 'details' && (
        <>
          <div className="property-dialog__body">
            <PropertyDetails property={property} onShowCommute={showCommute} />
          </div>
          <div className="property-dialog__footer">
            <Button variant="outline" onClick={closeDialog}>一覧に戻る</Button>
            <Button onClick={() => setStep('inquiry')}>
              <Mail size={16} aria-hidden="true" />
              この物件に問い合わせる
            </Button>
          </div>
        </>
      )}
      {step === 'inquiry' && (
        <form className="property-dialog__form" onSubmit={submitInquiry}>
          <div className="property-dialog__body inquiry-form">
            <div className="inquiry-property">
              <span>対象物件</span><strong>{property.title}</strong>
              <span>{property.area}</span>
            </div>
            <div className="inquiry-fields">
              <label className="field-label">
                希望人数（必須）
                <input className="field-control" name="people" type="number" min="1" step="1"
                  required value={form.people} onChange={updateForm} />
              </label>
              <label className="field-label" htmlFor="inquiry-date">
                入居希望日（必須）
                <DatePicker
                  id="inquiry-date"
                  name="date"
                  value={form.date}
                  min={localDate()}
                  required
                  portalContainer={dialogNode}
                  onChange={(date) => setForm((current) => ({ ...current, date }))}
                />
              </label>
            </div>
            <label className="field-label">
              相談内容（任意）
              <textarea className="field-control" name="message" rows="3" maxLength={500}
                placeholder="例：内見可能な日程について相談したい" value={form.message} onChange={updateForm} />
            </label>
            <p className="demo-notice">デモ用フォームです。入力内容はブラウザ内でのみ使われます。</p>
          </div>
          <div className="property-dialog__footer">
            <Button variant="outline" onClick={() => setStep('details')}>詳細に戻る</Button>
            <Button type="submit">模擬送信する</Button>
          </div>
        </form>
      )}
      {step === 'complete' && (
        <>
          <div className="property-dialog__body inquiry-form">
            <p>お問い合わせの入力内容を確認しました。</p>
            <dl className="inquiry-summary">
              <div><dt>対象物件</dt><dd>{property.title}</dd></div>
              <div><dt>希望人数</dt><dd>{form.people} 名</dd></div>
              <div><dt>入居希望日</dt><dd>{form.date.replaceAll('-', '/')}</dd></div>
              {form.message.trim() && <div><dt>相談内容</dt><dd>{form.message.trim()}</dd></div>}
            </dl>
          </div>
          <div className="property-dialog__footer">
            <Button onClick={closeDialog}>一覧に戻る</Button>
          </div>
        </>
      )}
    </dialog>
  )
}
