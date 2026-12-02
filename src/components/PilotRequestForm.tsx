import { useState, type FormEvent } from 'react'
import {
  savePilotRequest,
  validatePilotRequest,
  type PilotFieldErrors,
  type PilotRequestInput,
} from '../lib/pilotStorage'

const INITIAL_VALUES: PilotRequestInput = {
  fullName: '',
  phoneNumber: '',
  emailAddress: '',
  organisationName: '',
}

type StatusState = {
  type: 'success' | 'error'
  message: string
} | null

export function PilotRequestForm() {
  const [values, setValues] = useState<PilotRequestInput>(INITIAL_VALUES)
  const [errors, setErrors] = useState<PilotFieldErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<StatusState>(null)

  const handleChange = (field: keyof PilotRequestInput, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (status) {
      setStatus(null)
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationErrors = validatePilotRequest(values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus({
        type: 'error',
        message: 'Please check the highlighted fields and try again.',
      })
      return
    }

    setErrors({})
    setIsSubmitting(true)
    setStatus(null)

    try {
      await savePilotRequest(values)
      setValues(INITIAL_VALUES)
      setStatus({
        type: 'success',
        message: 'Your pilot request was sent.',
      })
    } catch {
      setStatus({
        type: 'error',
        message: 'Your pilot request couldn’t be sent. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div id="request-a-pilot" className="pilot-form-card">
      <h3 className="subsection-title" style={{ marginTop: 0, marginBottom: '0.4rem' }}>
        Request a Pilot
      </h3>
      <p className="pilot-form-subtitle">
        Register your interest for the Months 5–6 NMC pilot cohort or employer
        places.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field-group">
            <label htmlFor="pilot-full-name" className="field-label">
              Full Name
              <span className="field-required" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="pilot-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              className="field-input"
              value={values.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? 'pilot-full-name-error' : undefined
              }
            />
            {errors.fullName && (
              <p id="pilot-full-name-error" className="field-error">
                {errors.fullName}
              </p>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="pilot-phone-number" className="field-label">
              Phone Number
              <span className="field-required" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="pilot-phone-number"
              name="phoneNumber"
              type="tel"
              autoComplete="tel"
              required
              className="field-input"
              value={values.phoneNumber}
              onChange={(e) => handleChange('phoneNumber', e.target.value)}
              aria-invalid={Boolean(errors.phoneNumber)}
              aria-describedby={
                errors.phoneNumber ? 'pilot-phone-number-error' : undefined
              }
            />
            {errors.phoneNumber && (
              <p id="pilot-phone-number-error" className="field-error">
                {errors.phoneNumber}
              </p>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="pilot-email-address" className="field-label">
              Email Address
              <span className="field-required" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="pilot-email-address"
              name="emailAddress"
              type="email"
              autoComplete="email"
              required
              className="field-input"
              value={values.emailAddress}
              onChange={(e) => handleChange('emailAddress', e.target.value)}
              aria-invalid={Boolean(errors.emailAddress)}
              aria-describedby={
                errors.emailAddress ? 'pilot-email-address-error' : undefined
              }
            />
            {errors.emailAddress && (
              <p id="pilot-email-address-error" className="field-error">
                {errors.emailAddress}
              </p>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="pilot-organisation-name" className="field-label">
              Organisation Name
              <span className="field-required" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="pilot-organisation-name"
              name="organisationName"
              type="text"
              autoComplete="organization"
              required
              className="field-input"
              value={values.organisationName}
              onChange={(e) => handleChange('organisationName', e.target.value)}
              aria-invalid={Boolean(errors.organisationName)}
              aria-describedby={
                errors.organisationName
                  ? 'pilot-organisation-name-error'
                  : undefined
              }
            />
            {errors.organisationName && (
              <p id="pilot-organisation-name-error" className="field-error">
                {errors.organisationName}
              </p>
            )}
          </div>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending…' : 'Send a pilot request'}
          </button>
        </div>

        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className={
            status
              ? `form-status ${
                  status.type === 'success'
                    ? 'form-status-success'
                    : 'form-status-error'
                }`
              : undefined
          }
        >
          {status ? status.message : ''}
        </div>
      </form>
    </div>
  )
}
