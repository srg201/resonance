import Link from "next/link";
import { QuickAction } from "../data/quick-actions";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const QuickActionCard = ({ action }: { action: QuickAction }) => {
  const { title, description, href, gradient } = action;
  return (
    <div className="flex gap-4 rounded-xl border bg-card p-3">
      <div
        className={cn(
          "relative max-h-31 max-w-41 w-full h-full aspect-41/31 shrink-0 overflow-hidden rounded-xl bg-linear-to-br",
          gradient,
        )}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="size-12 rounded-full bg-background/30" />
        </div>
        <div className="absolute inset-2 rounded-lg ring-2 ring-inset ring-background/20"></div>
      </div>

      <div className="flex flex-col justify-between py-1">
        <div className="space-y-1">
          <h3 className="text-sm font-medium">{title}</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
        <Button
          variant={"outline"}
          size={"xs"}
          className={"w-fit"}
          render={
            <Link href={href}>
              Try Now <ArrowRight className="size-3" />
            </Link>
          }
          nativeButton={false}
        />
      </div>
    </div>
  );
};

export default QuickActionCard;
