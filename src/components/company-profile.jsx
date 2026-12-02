import { Building2, MapPin, UserRound, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { companyProfile } from '@/data/company-profile'

const companyFields = [
  { label: '企業名', value: companyProfile.name, icon: Building2 },
  { label: '企業住所', value: companyProfile.address, place: companyProfile.workplaceName, icon: MapPin },
  { label: '担当者', value: companyProfile.contact, icon: UserRound },
]

export function CompanyProfile({ open, onClose }) {
  return (
    <div className="company-profile-layer">
      <aside
        className="company-profile"
        id="company-profile"
        aria-labelledby="company-profile-title"
        aria-hidden={!open}
        inert={!open}
        data-open={open}
      >
        <div className="company-profile__header">
          <h2 id="company-profile-title">マイページ</h2>
          <Button variant="ghost" size="icon" aria-label="マイページを閉じる" onClick={onClose}>
            <X size={20} aria-hidden="true" />
          </Button>
        </div>
        <dl className="company-profile__fields">
          {companyFields.map(({ label, value, place, icon: Icon }) => (
            <div className="company-profile__field" key={label}>
              <dt><Icon size={17} aria-hidden="true" />{label}</dt>
              <dd>{place && <>{place}<br /></>}{value}</dd>
            </div>
          ))}
        </dl>
        <p className="company-profile__note">企業名と担当者はデモ用のサンプルです。</p>
      </aside>
    </div>
  )
}
