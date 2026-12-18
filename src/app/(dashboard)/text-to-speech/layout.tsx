import TextToSpeechLayout from '@/features/text-to-speech/data/views/text-to-speech-layout'
import React from 'react'

const Layout = ({children}: {children: React.ReactNode}) => {
  return (
    <TextToSpeechLayout>
        {children}
    </TextToSpeechLayout>
  )
}

export default Layout