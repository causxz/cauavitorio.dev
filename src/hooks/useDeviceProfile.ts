import { useEffect, useState } from 'react'

export interface DeviceProfile {
  isMobile: boolean
  isTablet: boolean
  prefersReducedMotion: boolean
  isCoarsePointer: boolean
}

function getProfile(): DeviceProfile {
  if (typeof window === 'undefined') {
    return {
      isMobile: false,
      isTablet: false,
      prefersReducedMotion: false,
      isCoarsePointer: false,
    }
  }

  const width = window.innerWidth
  return {
    isMobile: width < 768,
    isTablet: width >= 768 && width < 1024,
    prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    isCoarsePointer: window.matchMedia('(pointer: coarse)').matches,
  }
}

export function useDeviceProfile(): DeviceProfile {
  const [profile, setProfile] = useState<DeviceProfile>(getProfile)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointerQuery = window.matchMedia('(pointer: coarse)')

    const update = () => setProfile(getProfile())

    window.addEventListener('resize', update, { passive: true })
    motionQuery.addEventListener('change', update)
    pointerQuery.addEventListener('change', update)

    return () => {
      window.removeEventListener('resize', update)
      motionQuery.removeEventListener('change', update)
      pointerQuery.removeEventListener('change', update)
    }
  }, [])

  return profile
}
