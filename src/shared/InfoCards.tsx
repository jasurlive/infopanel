import { createElement } from 'react'
import { FaWifi } from 'react-icons/fa'
import type { Card } from '../hooks/GET/usePanel'
import { iconFor } from '../lib/icons'
import { useRotate } from '../hooks/LOCAL/useRotate'

const CARD_SECONDS = 8

// rotating info cards from the admin (WiFi, restaurant, ...)
export default function InfoCards({ cards, offline }: { cards: Card[]; offline: boolean }) {
  const card = cards[useRotate(cards.length, CARD_SECONDS)]

  if (!card) {
    return (
      <section className="zone info">
        <FaWifi className="info-icon info-icon-muted" />
        <div className="info-body">
          <h2 className="info-title">{offline ? 'Server bilan aloqa yo‘q' : 'Ulanmoqda…'}</h2>
        </div>
      </section>
    )
  }

  return (
    // key restarts the fade-in on every card
    <section key={card.id} className="zone info info-enter">
      {createElement(iconFor(card.icon), { className: 'info-icon' })}
      <div className="info-body">
        <h2 className="info-title">{card.title}</h2>
        <p className="info-text">{card.text}</p>
      </div>
    </section>
  )
}
