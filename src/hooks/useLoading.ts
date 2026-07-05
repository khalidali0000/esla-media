import { useEffect, useState } from 'react'

const LOADING_DURATION = 2800

const useLoading = () => {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const originalBodyOverflow = document.body.style.overflow
    const originalHtmlOverflow = document.documentElement.style.overflow

    const restoreScroll = () => {
      document.body.style.overflow = originalBodyOverflow
      document.documentElement.style.overflow = originalHtmlOverflow
    }

    const timer = window.setTimeout(() => {
      setIsLoading(false)
      restoreScroll()
    }, LOADING_DURATION)

    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    return () => {
      restoreScroll()
      window.clearTimeout(timer)
    }
  }, [])

  return { isLoading }
}

export default useLoading
