'use client'

import { useEffect, useRef } from 'react'

/**
 * TagLoader — conditional script injection based on consent state.
 *
 * Listens for iubenda consent events and only injects tracking pixels
 * after the user has opted in.
 *
 * Tags managed:
 * - LinkedIn Insight Tag
 * - Salesloft Scout
 * - ZoomInfo pixel
 *
 * To activate:
 * Replace the placeholder IDs with your actual account IDs.
 */

const LINKEDIN_PARTNER_ID = 'YOUR_LINKEDIN_PARTNER_ID'
const ZOOMINFO_KEY = 'YOUR_ZOOMINFO_KEY'

function injectScript(src: string, id: string) {
  if (document.getElementById(id)) return
  const script = document.createElement('script')
  script.id = id
  script.src = src
  script.async = true
  document.head.appendChild(script)
}

function injectInlineScript(code: string, id: string) {
  if (document.getElementById(id)) return
  const script = document.createElement('script')
  script.id = id
  script.textContent = code
  document.head.appendChild(script)
}

function loadLinkedInInsightTag() {
  if (LINKEDIN_PARTNER_ID === 'YOUR_LINKEDIN_PARTNER_ID') return

  ;(window as any)._linkedin_data_partner_ids =
    (window as any)._linkedin_data_partner_ids || []
  ;(window as any)._linkedin_data_partner_ids.push(LINKEDIN_PARTNER_ID)

  injectScript(
    'https://snap.licdn.com/li.lms-analytics/insight.min.js',
    'revvo-linkedin'
  )
}

function loadSalesloftScout() {
  injectScript(
    'https://scout-cdn.salesloft.com/sl.js',
    'revvo-salesloft'
  )
}

function loadZoomInfoPixel() {
  if (ZOOMINFO_KEY === 'YOUR_ZOOMINFO_KEY') return

  injectInlineScript(
    `
    window[(function(_dea,_4R){var _fF='';for(var _Ll=0;_Ll<_dea.length;_Ll++){_fF==_fF;var _QS=_dea[_Ll].charCodeAt();_QS-=_4R;_QS+=61;_QS%=94;_QS+=33;_QS!=_Ll;_fF+=String.fromCharCode(_QS)}return _fF})(atob('J3l5dnkmOSop'), 41)] = '${ZOOMINFO_KEY}';
    `,
    'revvo-zoominfo-config'
  )
  injectScript(
    'https://ws.zoominfo.com/pixel/zi.js',
    'revvo-zoominfo'
  )
}

export default function TagLoader() {
  const loaded = useRef(false)

  useEffect(() => {
    // Track custom events
    ;(window as any).__revvo_track = (
      event: string,
      data?: Record<string, any>
    ) => {
      // Push to dataLayer if available
      if ((window as any).dataLayer) {
        ;(window as any).dataLayer.push({ event, ...data })
      }
      // Console in dev
      if (process.env.NODE_ENV === 'development') {
        console.log('[Revvo Track]', event, data)
      }
    }

    const loadTags = () => {
      if (loaded.current) return
      loaded.current = true

      loadLinkedInInsightTag()
      loadSalesloftScout()
      loadZoomInfoPixel()

      ;(window as any).__revvo_track?.('consent_accept')
    }

    const handleReject = () => {
      ;(window as any).__revvo_track?.('consent_reject')
    }

    // Listen for iubenda consent events
    window.addEventListener('revvo:consent:granted', loadTags)
    window.addEventListener('revvo:consent:rejected', handleReject)

    // Check if consent was already given (returning visitor)
    if (typeof (window as any)._iub !== 'undefined') {
      const cs = (window as any)._iub?.cs
      if (cs?.consent?.given) {
        loadTags()
      }
    }

    return () => {
      window.removeEventListener('revvo:consent:granted', loadTags)
      window.removeEventListener('revvo:consent:rejected', handleReject)
    }
  }, [])

  return null
}
