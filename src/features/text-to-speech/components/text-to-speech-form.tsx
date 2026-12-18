"use client";

import { formOptions } from "@tanstack/react-form";
import { z } from "zod";
import { useAppForm } from "@/hooks/use-app-form";
import { TEXT_MAX_LENGTH } from "../data/constants";

export const ttsFormSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, "Please enter some text")
    .max(TEXT_MAX_LENGTH, `Text must be at most ${TEXT_MAX_LENGTH} characters`),
  voiceId: z.string().min(1, "Please select a voice"),
  temperature: z.number().min(0).max(2),
  topP: z.number().min(0).max(1),
  topK: z.number().int().min(1).max(10000),
  repetitionPenalty: z.number().min(1).max(2),
});

export type TTSFormValues = z.infer<typeof ttsFormSchema>;

export const defaultTTSValues: TTSFormValues = {
  text: "",
  voiceId: "",
  temperature: 0.8,
  topP: 0.95,
  topK: 1000,
  repetitionPenalty: 1.2,
};

export const ttsFormOptions = formOptions({
  defaultValues: defaultTTSValues,
  validators: {
    onSubmit: ttsFormSchema,
  },
});

interface TextToSpeechFormProps {
  children: React.ReactNode;
  defaultValues?: TTSFormValues;
}

export function TextToSpeechForm({
  children,
  defaultValues,
}: TextToSpeechFormProps) {
  const form = useAppForm({
    ...ttsFormOptions,
    defaultValues: defaultValues ?? defaultTTSValues,
    onSubmit: async ({ value }) => {
      // TODO: call the generation API
      console.log("TTS form submitted", value);
    },
  });

  return (
    <form.AppForm>
      {children}
    </form.AppForm>
  );
}
