'use client'

import { useEffect } from 'react'

/**
 * New Relic Browser agent for front-end observability.
 *
 * Tracks:
 * - Web Vitals (LCP, INP, CLS)
 * - JavaScript errors
 * - Custom events (via __revvo_track)
 *
 * To activate:
 * Replace the placeholder values with your New Relic account credentials.
 */

const NR_LICENSE_KEY = 'YOUR_NR_LICENSE_KEY'
const NR_APPLICATION_ID = 'YOUR_NR_APPLICATION_ID'
const NR_ACCOUNT_ID = 'YOUR_NR_ACCOUNT_ID'

export default function NewRelicBrowser() {
  useEffect(() => {
    if (NR_LICENSE_KEY === 'YOUR_NR_LICENSE_KEY') {
      console.warn(
        '[Revvo] New Relic not configured. Set credentials in NewRelicBrowser.tsx'
      )
      return
    }

    // New Relic browser agent configuration
    const nrConfig = document.createElement('script')
    nrConfig.textContent = `
      ;window.NREUM||(NREUM={});NREUM.init={distributed_tracing:{enabled:true},privacy:{cookies_enabled:true},ajax:{deny_list:["bam.nr-data.net"]}};
      NREUM.loader_config={accountID:"${NR_ACCOUNT_ID}",trustKey:"${NR_ACCOUNT_ID}",agentID:"${NR_APPLICATION_ID}",licenseKey:"${NR_LICENSE_KEY}",applicationID:"${NR_APPLICATION_ID}"};
      NREUM.info={beacon:"bam.nr-data.net",errorBeacon:"bam.nr-data.net",licenseKey:"${NR_LICENSE_KEY}",applicationID:"${NR_APPLICATION_ID}",sa:1};
    `
    document.head.appendChild(nrConfig)

    const nrScript = document.createElement('script')
    nrScript.src =
      'https://js-agent.newrelic.com/nr-loader-spa-current.min.js'
    nrScript.async = true
    document.head.appendChild(nrScript)

    return () => {
      document.head.removeChild(nrConfig)
      document.head.removeChild(nrScript)
    }
  }, [])

  return null
}
