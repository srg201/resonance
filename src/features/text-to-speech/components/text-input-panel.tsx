"use client";

import { Textarea } from "@/components/ui/textarea";
import { COST_PER_UNIT, TEXT_MAX_LENGTH } from "../data/constants";
import { Badge } from "@/components/ui/badge";
import { Coins } from "lucide-react";
import { GenerateButton } from "./generate-button";
import { useTypedAppFormContext } from "@/hooks/use-app-form";
import { ttsFormOptions } from "./text-to-speech-form";
import { useSelector } from "@tanstack/react-form";

export const TextInputPanel = () => {
  const form = useTypedAppFormContext(ttsFormOptions);
  const text = useSelector(form.store, (s) => s.values.text);
  const isSubmitting = useSelector(form.store, (s) => s.isSubmitting);
  const isValid = useSelector(form.store, (s) => s.isValid);

  return (
    <div className="flex min-h-0 flex-col flex-1">
      <div className="relative flex min-h-0 flex-1">
        <form.Field name="text">
          {(field) => (
            <Textarea
              value={field.state.value}
              maxLength={TEXT_MAX_LENGTH}
              onChange={(e) => field.handleChange(e.target.value)}
              placeholder="Start typing or paste your text here..."
              className="inset-0 absolute resize-none bg-transparent border-0 p-4 pb-6 lg:p-6 lg:pb-8 text-base! leading-relaxed tracking-tight shadow-none wrap-break-word focus-visible:ring-0"
            />
          )}
        </form.Field>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-linear-to-t from-background to-transparent" />
      </div>

      <div className="shrink-0 p-4 lg:p-6">
        <div className="flex flex-col gap-3 lg:hidden">
          <GenerateButton
            className="w-full"
            disabled={isSubmitting || !isValid}
            isSubmitting={isSubmitting}
            onSubmit={() => form.handleSubmit()}
          />
        </div>

        {text.length > 0 ? (
          <div className="hidden lg:flex items-center justify-between">
            <Badge variant={"outline"} className="gap-1.5 border-dashed">
              <Coins className="size-3 text-muted-foreground" />
              <span className="text-xs">
                <span className="tabular-nums">
                  ${(text.length * COST_PER_UNIT).toFixed(4)}
                </span>{" "}
                estimated
              </span>
            </Badge>
            <div className="flex items-center gap-3">
              <p className="text-xs tracking-tight">
                {text.length.toLocaleString()}{" "}
                <span className="text-muted-foreground">
                  {" "}
                  / {TEXT_MAX_LENGTH.toLocaleString()} characters
                </span>
              </p>
              <GenerateButton
                size="sm"
                isSubmitting={isSubmitting}
                onSubmit={() => form.handleSubmit()}
                disabled={isSubmitting || !isValid}
              />
            </div>
          </div>
        ) : (
          <div className="hidden lg:block">
            <p className="text-sm text-muted-foreground">
              Get started by typing or pasting text above.{" "}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
