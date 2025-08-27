import React, { createContext, useContext, useEffect, useState } from 'react'
import { useQuery } from 'react-query'
import * as publicService from '../services/publicService'

const SettingsContext = createContext()

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState({
    siteName: 'My Blog',
    siteDescription: 'A modern blogging platform',
    siteUrl: 'https://yourdomain.com',
    logoUrl: '',
    socialMedia: {
      facebook: '',
      twitter: '',
      instagram: '',
      linkedin: ''
    },
    adsenseScript: '',
    analytics: {
      googleAnalyticsId: ''
    },
    seo: {
      metaTitle: '',
      metaDescription: '',
      metaKeywords: ''
    }
  })

  // Fetch site settings
  const { data: settingsData, isLoading } = useQuery(
    'siteSettings',
    publicService.getSiteSettings,
    {
      onSuccess: (data) => {
        if (data.success) {
          setSettings(data.data)
          
          // Inject AdSense script if available
          if (data.data.adsenseScript) {
            injectAdSenseScript(data.data.adsenseScript)
          }
        }
      },
      staleTime: 1000 * 60 * 10, // 10 minutes
      cacheTime: 1000 * 60 * 30, // 30 minutes
    }
  )

  const injectAdSenseScript = (scriptCode) => {
    // Remove any existing AdSense script
    const existingScript = document.querySelector('#adsense-script')
    if (existingScript) {
      existingScript.remove()
    }

    if (scriptCode && scriptCode.trim()) {
      // Create a new script element
      const script = document.createElement('script')
      script.id = 'adsense-script'
      script.innerHTML = scriptCode
      
      // Append to head
      document.head.appendChild(script)
    }
  }

  const updateSiteTitle = (title) => {
    document.title = title || settings.siteName
  }

  const updateMetaDescription = (description) => {
    let metaDesc = document.querySelector('meta[name="description"]')
    if (!metaDesc) {
      metaDesc = document.createElement('meta')
      metaDesc.setAttribute('name', 'description')
      document.head.appendChild(metaDesc)
    }
    metaDesc.setAttribute('content', description || settings.siteDescription)
  }

  const updateMetaKeywords = (keywords) => {
    let metaKeywords = document.querySelector('meta[name="keywords"]')
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta')
      metaKeywords.setAttribute('name', 'keywords')
      document.head.appendChild(metaKeywords)
    }
    metaKeywords.setAttribute('content', keywords || '')
  }

  const updateOpenGraphMeta = (data) => {
    const ogMetas = [
      { property: 'og:title', content: data.title || settings.siteName },
      { property: 'og:description', content: data.description || settings.siteDescription },
      { property: 'og:url', content: data.url || window.location.href },
      { property: 'og:type', content: data.type || 'website' },
      { property: 'og:site_name', content: settings.siteName }
    ]

    if (data.image) {
      ogMetas.push({ property: 'og:image', content: data.image })
    }

    ogMetas.forEach(({ property, content }) => {
      let meta = document.querySelector(`meta[property="${property}"]`)
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute('property', property)
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', content)
    })
  }

  const updateTwitterMeta = (data) => {
    const twitterMetas = [
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: data.title || settings.siteName },
      { name: 'twitter:description', content: data.description || settings.siteDescription }
    ]

    if (data.image) {
      twitterMetas.push({ name: 'twitter:image', content: data.image })
    }

    if (settings.socialMedia?.twitter) {
      twitterMetas.push({ name: 'twitter:site', content: settings.socialMedia.twitter })
    }

    twitterMetas.forEach(({ name, content }) => {
      let meta = document.querySelector(`meta[name="${name}"]`)
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute('name', name)
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', content)
    })
  }

  const setSEO = ({ title, description, keywords, image, url, type = 'article' }) => {
    updateSiteTitle(title)
    updateMetaDescription(description)
    updateMetaKeywords(keywords)
    updateOpenGraphMeta({ title, description, image, url, type })
    updateTwitterMeta({ title, description, image })
  }

  const value = {
    settings,
    isLoading,
    setSEO,
    updateSiteTitle,
    updateMetaDescription,
    updateMetaKeywords,
    updateOpenGraphMeta,
    updateTwitterMeta,
    injectAdSenseScript
  }

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  )
}

export const useSettings = () => {
  const context = useContext(SettingsContext)
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider')
  }
  return context
}

export default SettingsContext