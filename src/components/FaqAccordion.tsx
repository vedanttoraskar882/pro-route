import { useState } from 'react'
import { FAQ_ITEMS } from '../data/content'

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null)

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <div className="faq-list">
      {FAQ_ITEMS.map((item) => {
        const isOpen = openId === item.id
        const panelId = `${item.id}-panel`
        const buttonId = `${item.id}-button`

        return (
          <div key={item.id} className="faq-item" data-open={isOpen}>
            <h3 className="faq-question">
              <button
                id={buttonId}
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
              >
                <span>{item.question}</span>
                <span className="faq-icon" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="faq-panel-wrap"
              aria-hidden={!isOpen}
              inert={!isOpen}
            >
              <div className="faq-panel-inner">
                <div className="faq-panel">
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
