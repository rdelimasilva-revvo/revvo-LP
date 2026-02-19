'use client'

import { useEffect } from 'react'

/**
 * ConsentManager integrates iubenda CMP.
 *
 * iubenda handles:
 * - Cookie banner UI
 * - User preference storage
 * - Consent state management
 *
 * After consent is given, the TagLoader component loads tracking scripts.
 *
 * To activate:
 * 1. Replace SITE_ID and COOKIE_POLICY_ID with your iubenda account values.
 * 2. The iubenda script will automatically show the banner and manage preferences.
 */

const IUBENDA_SITE_ID = 'YOUR_SITE_ID'
const IUBENDA_COOKIE_POLICY_ID = 'YOUR_COOKIE_POLICY_ID'

export default function ConsentManager() {
  useEffect(() => {
    // Skip if iubenda IDs are not configured
    if (IUBENDA_SITE_ID === 'YOUR_SITE_ID') {
      console.warn(
        '[Revvo] iubenda not configured. Set SITE_ID and COOKIE_POLICY_ID in ConsentManager.tsx'
      )
      return
    }

    // iubenda configuration
    ;(window as any)._iub = (window as any)._iub || []
    ;(window as any)._iub.csConfiguration = {
      siteId: IUBENDA_SITE_ID,
      cookiePolicyId: IUBENDA_COOKIE_POLICY_ID,
      lang: 'pt-BR',
      consentOnContinuedBrowsing: false,
      perPurposeConsent: true,
      purposes: '1,3,4,5',
      banner: {
        acceptButtonDisplay: true,
        customizeButtonDisplay: true,
        rejectButtonDisplay: true,
        position: 'bottom',
        backgroundOverlay: true,
        acceptButtonColor: '#21DDAE',
        acceptButtonCaptionColor: '#FFFFFF',
        customizeButtonColor: '#1C3570',
        customizeButtonCaptionColor: '#A0B8D8',
        rejectButtonColor: '#1C3570',
        rejectButtonCaptionColor: '#A0B8D8',
        backgroundColor: '#162D60',
        textColor: '#A0B8D8',
      },
      callback: {
        onConsentGiven: () => {
          window.dispatchEvent(new CustomEvent('revvo:consent:granted'))
        },
        onConsentRejected: () => {
          window.dispatchEvent(new CustomEvent('revvo:consent:rejected'))
        },
        onPreferenceExpressed: (preferences: any) => {
          window.dispatchEvent(
            new CustomEvent('revvo:consent:updated', { detail: preferences })
          )
        },
      },
    }

    // Load iubenda scripts
    const csScript = document.createElement('script')
    csScript.src = 'https://cs.iubenda.com/autoblocking/3788183.js'
    csScript.async = true
    document.head.appendChild(csScript)

    const stubScript = document.createElement('script')
    stubScript.src = '//cdn.iubenda.com/cs/gpp/stub.js'
    stubScript.async = true
    document.head.appendChild(stubScript)

    const mainScript = document.createElement('script')
    mainScript.src = '//cdn.iubenda.com/cs/iubenda_cs.js'
    mainScript.async = true
    document.head.appendChild(mainScript)

    return () => {
      document.head.removeChild(csScript)
      document.head.removeChild(stubScript)
      document.head.removeChild(mainScript)
    }
  }, [])

  return null
}
