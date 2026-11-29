import { useTranslation } from 'react-i18next'

const LoginPage = () => {
  const { t } = useTranslation('auth')

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950">
      <h1 className="text-4xl font-bold text-white">{t('login.title')}</h1>
    </main>
  )
}

export default LoginPage
