export type PilotRequestInput = {
  fullName: string
  phoneNumber: string
  emailAddress: string
  organisationName: string
}

export type PilotFieldErrors = Partial<Record<keyof PilotRequestInput, string>>

export const STORAGE_KEY = 'proroute.pilotRequests'

export function validatePilotRequest(input: PilotRequestInput): PilotFieldErrors {
  const errors: PilotFieldErrors = {}

  const fullName = input.fullName.trim()
  const phoneNumber = input.phoneNumber.trim()
  const emailAddress = input.emailAddress.trim()
  const organisationName = input.organisationName.trim()

  if (!fullName) {
    errors.fullName = 'Please enter your full name.'
  }

  if (!phoneNumber) {
    errors.phoneNumber = 'Please enter your phone number.'
  } else {
    const digitsOnly = phoneNumber.replace(/\D/g, '')
    const validChars = /^[+\d\s().-]+$/.test(phoneNumber)
    if (!validChars || digitsOnly.length < 7 || digitsOnly.length > 20) {
      errors.phoneNumber =
        'Please enter a valid UK or international phone number.'
    }
  }

  if (!emailAddress) {
    errors.emailAddress = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)) {
    errors.emailAddress = 'Please enter a valid email address.'
  }

  if (!organisationName) {
    errors.organisationName = 'Please enter your organisation name.'
  }

  return errors
}

export async function savePilotRequest(input: PilotRequestInput) {
  const append = () => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    const requests: unknown = stored === null ? [] : JSON.parse(stored)

    if (!Array.isArray(requests)) {
      throw new Error('Unexpected pilot request storage format.')
    }

    const request = {
      fullName: input.fullName.trim(),
      phoneNumber: input.phoneNumber.trim(),
      emailAddress: input.emailAddress.trim(),
      organisationName: input.organisationName.trim(),
      submittedAt: new Date().toISOString(),
    }

    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([...requests, request]),
    )
  }

  if (navigator.locks) {
    await navigator.locks.request(STORAGE_KEY, append)
  } else {
    append()
  }
}
