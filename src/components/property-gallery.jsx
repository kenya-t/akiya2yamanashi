import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import exterior from '@/assets/property-samples/exterior.jpg?inline'
import kitchen from '@/assets/property-samples/kitchen.jpg?inline'
import living from '@/assets/property-samples/living.jpg?inline'
import room from '@/assets/property-samples/room.jpg?inline'
import { PropertyFloorPlan } from '@/components/property-floor-plan'
import { Button } from '@/components/ui/button'

const slides = [
  { id: 'floor-plan', label: '間取り図' },
  { id: 'exterior', label: '外観', image: exterior },
  { id: 'living', label: '居間', image: living },
  { id: 'kitchen', label: 'キッチン', image: kitchen },
  { id: 'room', label: '個室', image: room },
]

function SlideImage({ slide, layout, thumbnail = false }) {
  if (!slide.image) {
    return <PropertyFloorPlan layout={layout} thumbnail={thumbnail} />
  }

  return <img src={slide.image} alt={thumbnail ? '' : slide.label + 'の参考写真'} draggable="false" />
}

export function PropertyGallery({ layout }) {
  const [index, setIndex] = useState(0)
  const thumbnails = useRef(null)
  const slide = slides[index]

  useEffect(() => {
    const strip = thumbnails.current
    const thumbnail = strip.children[index]
    const stripBounds = strip.getBoundingClientRect()
    const thumbnailBounds = thumbnail.getBoundingClientRect()
    const leftOverflow = thumbnailBounds.left - stripBounds.left
    const rightOverflow = thumbnailBounds.right - stripBounds.right

    if (leftOverflow < 0 || rightOverflow > 0) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      strip.scrollBy({ left: leftOverflow < 0 ? leftOverflow : rightOverflow, behavior: reduceMotion ? 'instant' : 'smooth' })
    }
  }, [index])

  function moveSlide(offset) {
    setIndex((current) => (current + offset + slides.length) % slides.length)
  }

  function handleKeyDown(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return

    event.preventDefault()
    const offset = event.key === 'ArrowLeft' ? -1 : 1
    const next = (index + offset + slides.length) % slides.length
    setIndex(next)

    if (event.target.closest('.property-gallery__thumbnail')) {
      thumbnails.current.children[next].focus({ preventScroll: true })
    }
  }

  return (
    <section className="property-gallery" aria-label="物件写真と間取り図" onKeyDown={handleKeyDown}>
      <figure>
        <div className="property-gallery__stage">
          <SlideImage slide={slide} layout={layout} />
          <Button variant="outline" size="icon" className="property-gallery__arrow property-gallery__arrow--previous"
            aria-label="前の画像" onClick={() => moveSlide(-1)}>
            <ChevronLeft size={20} aria-hidden="true" />
          </Button>
          <Button variant="outline" size="icon" className="property-gallery__arrow property-gallery__arrow--next"
            aria-label="次の画像" onClick={() => moveSlide(1)}>
            <ChevronRight size={20} aria-hidden="true" />
          </Button>
        </div>
        <figcaption className="property-gallery__caption" aria-live="polite">
          <span>{slide.label}{slide.image ? '' : '（' + layout + '）'}</span>
          <span>{index + 1} / {slides.length}</span>
        </figcaption>
      </figure>
      <div className="property-gallery__thumbnails" ref={thumbnails}>
        {slides.map((item, itemIndex) => (
          <button
            type="button"
            className="property-gallery__thumbnail"
            key={item.id}
            aria-pressed={itemIndex === index}
            aria-label={item.label + 'を表示'}
            onClick={() => setIndex(itemIndex)}
          >
            <span className="property-gallery__thumbnail-preview">
              <SlideImage slide={item} layout={layout} thumbnail />
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
      <p className="property-gallery__note">写真・間取り図はデモ用の参考イメージです。</p>
    </section>
  )
}
