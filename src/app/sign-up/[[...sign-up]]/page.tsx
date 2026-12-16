import { SignUp } from "@clerk/nextjs"
import { Suspense } from "react"

const Page = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
        {/* Clerk reads the URL here; Cache Components requires Suspense. */}
        <Suspense>
        <SignUp appearance={{
            elements: {
                rootBox: "mx-auto",
                card: "shadow-lg"
            }
        }} />
        </Suspense>
    </div>
  )
}

export default Page