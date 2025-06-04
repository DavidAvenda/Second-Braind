import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getDefaultLanguage } from './../../utils/getDefaultLanguage'

const RedirectHome = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const lang = getDefaultLanguage()
    navigate(`/${lang}`, { replace: true })
  }, [navigate])

  return null
}

export default RedirectHome
