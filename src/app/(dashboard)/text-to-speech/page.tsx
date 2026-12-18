import TextToSpeechView from "@/features/text-to-speech/data/views/text-to-speech-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Text to Speech",
  description: "Convert text to speech using AI.",
};

const TextToSpeechPage = () => {
  return <TextToSpeechView />;
};

export default TextToSpeechPage;
