"use client";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

interface GenerateButtonProps {
  size?: "default" | "sm";
  disabled: boolean;
  isSubmitting: boolean;
  onSubmit: () => void;
  className?: string;
}

export const GenerateButton = ({
  size = "default",
  disabled,
  isSubmitting,
  onSubmit,
  className,
}: GenerateButtonProps) => {
  return (
    <Button
      type="button"
      size={size}
      disabled={disabled || isSubmitting}
      onClick={onSubmit}
      className={className}
    >
      {isSubmitting ? (
        <>
          <Spinner data-icon="inline-start" className="size-3" />
          Generating...
        </>
      ) : (
        "Generate speech"
      )}
    </Button>
  );
};
