"use client";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useUser } from "@clerk/nextjs";
import { Headphones, ThumbsUp } from "lucide-react";
import Link from "next/link";

const DashboardHeader = () => {
  const { isLoaded, user } = useUser();
  return (
    <div className="flex items-start justify-between">
      <div className="space-y-1">
        <p className="text-sm text-muted-foreground">Nice to see you</p>
        {isLoaded ? (
          <h1 className="text-2xl lg:text-3xl font-semibold tracking-tight">
            {user?.fullName ?? user?.firstName ?? "There"}
          </h1>
        ) : (
          <Skeleton className="h-8 w-48 lg:h-9" />
        )}
      </div>
      <div className="items-center gap-3 hidden lg:flex">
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

export default DashboardHeader;
