import PageHeader from '@/components/page-header'
import React from 'react'

const TextToSpeechLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='flex min-h-0 flex-1 flex-col'>
        <PageHeader title='Text To Speech' />
        {children}
    </div>
  )
}

export default TextToSpeechLayout