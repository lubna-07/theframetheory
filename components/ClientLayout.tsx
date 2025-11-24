'use client'

import { useState } from 'react'
import Loader from './Loader'

interface ClientLayoutProps {
  children: React.ReactNode
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  const [isLoading, setIsLoading] = useState(true)

  console.log('ClientLayout component mounted, loading state:', isLoading)

  const handleLoadingComplete = () => {
    console.log('Loading completed, showing main content')
    setIsLoading(false)
  }

  return (
    <>
      {isLoading && <Loader onLoadingComplete={handleLoadingComplete} />}
      <div className={isLoading ? 'opacity-0' : 'opacity-100 transition-opacity duration-1000'}>
        {children}
      </div>
    </>
  )
}