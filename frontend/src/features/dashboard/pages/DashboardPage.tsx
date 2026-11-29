import { useTranslation } from 'react-i18next'

const DashboardPage = () => {
  const { t } = useTranslation('dashboard')

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950">
      <h1 className="text-4xl font-bold text-white">{t('overview.title')}</h1>
    </main>
  )
}

export default DashboardPage
