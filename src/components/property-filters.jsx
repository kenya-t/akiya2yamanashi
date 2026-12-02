import { ChevronDown, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DatePicker } from '@/components/ui/date-picker'
import { commuteModes, localDate, workAreas, workplaceRadiusKm } from '@/data/properties'

function FilterSelect({ children, ...props }) {
  return (
    <span className="filter-select">
      <select className="field-control" {...props}>{children}</select>
      <ChevronDown size={15} aria-hidden="true" />
    </span>
  )
}

export function PropertyFilters({ values, onChange, onSearch, onClear }) {
  function update(event) {
    onChange({ ...values, [event.target.name]: event.target.value })
  }

  return (
    <form className="search-form" onSubmit={onSearch}>
      <label className="field-label search-form__wide">
        勤務地周辺
        <FilterSelect name="workplace" value={values.workplace} onChange={update}>
          <option value="">山梨県全域</option>
          {workAreas.map(({ id, name }) => <option key={id} value={id}>{name}周辺</option>)}
        </FilterSelect>
        {values.workplace && (
          <span className="field-hint">市町村の中心から直線距離で約{workplaceRadiusKm}km以内</span>
        )}
      </label>
      <label className="field-label">
        希望人数
        <input className="field-control" name="people" type="number" min="1" step="1"
          placeholder="例：4" value={values.people} onChange={update} />
      </label>
      <label className="field-label" htmlFor="filter-date">
        入居希望日
        <DatePicker
          id="filter-date"
          name="date"
          value={values.date}
          min={localDate()}
          onChange={(date) => onChange({ ...values, date })}
        />
      </label>
      <label className="field-label">
        月額予算（万円）
        <input className="field-control" name="budget" type="number" min="0" step="0.01"
          placeholder="例：10" value={values.budget} onChange={update} />
      </label>
      <label className="field-label">
        通勤手段
        <FilterSelect name="transport" value={values.transport} onChange={update}>
          <option value="">指定なし</option>
          {Object.entries(commuteModes).map(([mode, name]) => (
            <option key={mode} value={mode}>{name}</option>
          ))}
        </FilterSelect>
      </label>
      <div className="search-form__actions search-form__wide">
        <Button type="submit" className="search-form__submit">
          <Search size={16} aria-hidden="true" />
          物件を検索
        </Button>
        <Button variant="outline" onClick={onClear}>条件をクリア</Button>
      </div>
    </form>
  )
}
