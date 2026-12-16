import { Suspense } from "react"
import { OrganizationSwitcher, Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs"
import { ArrowRightIcon } from "lucide-react"

import { ModeToggle } from "@/components/mode-toggle"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="flex items-center justify-between px-6 py-4">
        <span className="font-semibold">Resonance</span>
        <div className="flex items-center gap-2">
          <Suspense>
            <Show when="signed-out">
              <SignInButton>
                <Button variant="ghost">Sign in</Button>
              </SignInButton>
              <SignUpButton>
                <Button>Sign up</Button>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <UserButton />
              <OrganizationSwitcher />
            </Show>
          </Suspense>
          <ModeToggle />
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-6 py-12">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Пример кнопок</CardTitle>
            <CardDescription>
              Переключите тему в правом верхнем углу, чтобы увидеть кнопки в
              светлом и тёмном режиме.
            </CardDescription>
          </CardHeader>
          <CardFooter className="flex flex-wrap gap-2">
            <Button>
              Начать
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Удалить</Button>
          </CardFooter>
        </Card>
      </main>
    </div>
  )
}
