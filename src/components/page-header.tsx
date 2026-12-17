import { cn } from "cn";
import React from "react";
import { SidebarTrigger } from "./ui/sidebar";
import { Button } from "./ui/button";
import Link from "next/link";
import { Headphones, ThumbsUp } from "lucide-react";

interface PageHeaderProps {
  title?: string;
  className?: string;
}

const PageHeader = ({ title, className }: PageHeaderProps) => {
  return (
    <div
      className={cn(
        "flex items-сenter justify-between border-b p-4",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <SidebarTrigger />
        <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant={"outline"}
          size={"sm"}
          // Renders a link (<a>), not a <button>: tell Base UI so.
          nativeButton={false}
          render={<Link href={"mailto:support@resonance.com"} />}
        >
          <ThumbsUp data-icon="inline-start" />
          <span className="hidden lg:block">Feedback</span>
        </Button>
        <Button
          variant={"outline"}
          size={"sm"}
          // Renders a link (<a>), not a <button>: tell Base UI so.
          nativeButton={false}
          render={<Link href={"mailto:support@resonance.com"} />}
        >
          <Headphones data-icon="inline-start" />
          <span className="hidden lg:block">Need help?</span>
        </Button>
      </div>
    </div>
  );
};

export default PageHeader;
