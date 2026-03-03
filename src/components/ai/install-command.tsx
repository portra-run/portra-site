"use client"

import { CheckIcon, CopyIcon } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function InstallCommand({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false)
  const command = "curl https://raw.githubusercontent.com/portra-run/portra/refs/heads/main/install.sh | sh"

  const handleCopy = async () => {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-full border bg-muted/50 pl-4 pr-1 py-1 font-mono text-sm shadow-sm transition-colors hover:bg-muted",
        className
      )}
    >
      <span className="text-muted-foreground select-none">$</span>
      <span className="flex-1 truncate text-left">{command}</span>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 rounded-full shrink-0"
        onClick={handleCopy}
      >
        {copied ? (
          <CheckIcon className="h-4 w-4 text-green-500" />
        ) : (
          <CopyIcon className="h-4 w-4" />
        )}
      </Button>
    </div>
  )
}
