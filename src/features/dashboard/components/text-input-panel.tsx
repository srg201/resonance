"use client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { TEXT_MAX_LENGTH } from "@/features/text-to-speech/data/constants";
import { Coins } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import QuickActionsPanel from "./quick-actions-panel";

const TextInputPanel = () => {
  const [text, setText] = useState<string>("");
  const router = useRouter();

  const handleGenerate = () => {
    const trimmedText = text.trim();
    if (!trimmedText) return;
    router.push(`/text-to-speech?text=${encodeURIComponent(trimmedText)}`);
  };
  return (
    <div className="rounded-[22px] bg-linear-105 from-primary from-15% via-violet-500 via-50% to-cyan-400 to-85% p-0.5 ring-4 ring-foreground/5">
      <div className="rounded-[20px] bg-muted p-1">
        <div className="flex flex-col gap-4 rounded-2xl bg-card p-4 drop-shadow-xs">
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={TEXT_MAX_LENGTH}
            className="min-h-35 resize-none rounded-none border-0 bg-transparent p-0 shadow-none focus-visible:ring-0"
            placeholder="Start typing or paste your text here..."
          />

          <div className="flex items-center justify-between">
            <Badge variant={"outline"} className="gap-1.5 border-dashed">
              <Coins className="size-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground tracking-tight">
                {text.length === 0 ? (
                  "Start typing to estimate"
                ) : (
                  <>
                    <span className="tabular-nums">
                      ${(text.length * 0.0003).toFixed(4)}
                    </span>
                  </>
                )}
              </span>
            </Badge>
            <span className="text-xs text-muted-foreground tracking-tight">
                {text.length.toLocaleString()} / {TEXT_MAX_LENGTH.toLocaleString()} characters
            </span>
          </div>
        </div>

        <div className="flex items-center justify-end p-3">
            <Button className={'w-full lg:w-auto'} size={'sm'} onClick={handleGenerate} disabled={!text.trim()}>
                Generate Speech
            </Button>
        </div>

      </div>
    </div>
  );
};

export default TextInputPanel;
