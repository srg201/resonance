"use client";

import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { COST_PER_UNIT, TEXT_MAX_LENGTH } from "../data/constants";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Coins } from "lucide-react";

export const TextInputPanel = () => {
  const [text, setText] = useState<string>("");
  return (
    <div className="flex min-h-0 flex-col flex-1">
      <div className="relative flex min-h-0 flex-1">
        <Textarea
          value={text}
          maxLength={TEXT_MAX_LENGTH}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing or paste your text here..."
          className="inset-0 absolute resize-none bg-transparent border-0 p-4 pb-6 lg:p-6 lg:pb-8 text-base! leading-relaxed tracking-tight shadow-none wrap-break-word focus-visible:ring-0"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-linear-to-t from-background to-transparent" />
      </div>

      <div className="shrink-0 p-4 lg:p-6">
        <div className="flex flex-col gap-3 lg:hidden">
          <Button className={"w-full"}>Generate Speech</Button>
        </div>

        {text.length > 0 ? (
          <div className="hidden lg:flex items-center justify-between">
            <Badge variant={'outline'} className="gap-1.5 border-dashed">
              <Coins className="size-3 text-muted-foreground" />
              <span className="text-xs">
                <span className="tabular-nums">
                  ${(text.length * COST_PER_UNIT).toFixed(4)}
                </span>{" "} estimated
              </span>
            </Badge>
            <div className="flex items-center gap-3">
              <p className="text-xs tracking-tight">
                {text.length.toLocaleString()} <span className="text-muted-foreground">
                  {" "}/{" "}{TEXT_MAX_LENGTH.toLocaleString()} characters
                </span>
              </p>
              <Button size={'sm'}>Generate Speech</Button>
            </div>
          </div>
        ) : (
          <div className="hidden lg:block">
            <p className="text-sm text-muted-foreground">Get started by typing or pasting text above. </p>
          </div>
        )}
      </div>
    </div>
  );
};
