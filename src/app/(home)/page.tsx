import { CpuIcon, GlobeIcon, ServerIcon, ShieldCheckIcon } from "lucide-react"
import Link from "next/link"
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid"
import { Button } from "@/components/ui/button"
import { Globe } from "@/components/ui/globe"
import { Marquee } from "@/components/ui/marquee"
import { Safari } from "@/components/ui/safari"
import { AuroraText } from "@/components/ui/aurora-text"
import { InstallCommand } from "@/components/ai/install-command"

const features = [
  {
    Icon: GlobeIcon,
    name: "Multi-region Clusters",
    description:
      "Deploy your applications across multiple regions with ease using our Kubernetes-powered engine.",
    href: "/docs",
    cta: "Learn more",
    className: "lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3",
    background: (
      <div className="absolute inset-0 flex items-center justify-center opacity-50 mask-[linear-gradient(to_top,transparent,black)]">
        <Globe />
      </div>
    )
  },
  {
    Icon: CpuIcon,
    name: "Automatic Scaling",
    description:
      "Our clusters scale automatically based on demand, ensuring optimal performance at all times.",
    href: "/docs",
    cta: "Learn more",
    className: "lg:col-start-2 lg:col-end-3 lg:row-start-1 lg:row-end-2"
  },
  {
    Icon: ShieldCheckIcon,
    name: "Enterprise Security",
    description:
      "Built-in security at every layer, from network isolation to automated vulnerability scanning.",
    href: "/docs",
    cta: "Learn more",
    className: "lg:col-start-3 lg:col-end-3 lg:row-start-1 lg:row-end-2"
  },
  {
    Icon: ServerIcon,
    name: "Global deployments",
    description:
      "Leverage the power of Kubernetes to create truly resilient, multi-region clusters that follow your users.",
    href: "/docs",
    cta: "Deploy now",
    className: "lg:col-start-2 lg:col-end-4 lg:row-start-2 lg:row-end-3",
    background: (
      <Marquee
        pauseOnHover
        className="absolute top-10 [--duration:20s] mask-[linear-gradient(to_top,transparent,black)]"
      >
        {[
          "us-east-1",
          "eu-west-1",
          "ap-southeast-1",
          "sa-east-1",
          "us-west-2",
          "af-south-1"
        ].map((region) => (
          <div
            key={region}
            className="flex h-12 items-center justify-center rounded-lg border bg-background px-4 font-mono text-sm shadow-sm"
          >
            {region}
          </div>
        ))}
      </Marquee>
    )
  }
]

export default function HomePage() {
  return (
    <main className="flex flex-col items-center">
      <section className="container flex flex-col items-center gap-8 py-24 text-center md:py-32">
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Cloud Native Infrastructure <br />
            <AuroraText>
              Simplified for Humans
            </AuroraText>
          </h1>
          <p className="mx-auto max-w-175 text-lg text-muted-foreground sm:text-xl">
            Deploy, scale, and manage global Kubernetes clusters with a single
            click. Experience the power of enterprise-grade infrastructure
            without the complexity.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="h-12 px-8">
              <Link href="/docs">Get Started</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 px-8">
              <Link href="https://github.com/portra-run/portra">
                View on GitHub
              </Link>
            </Button>
          </div>

          <InstallCommand className="w-full max-w-md" />
        </div>

        <div className="mt-16 w-full max-w-5xl px-4">
          <Safari
            url="portra.run"
            className="size-full shadow-2xl"
            imageSrc="https://images.unsplash.com/photo-1618477388954-7852f32655ec?q=80&w=2000&auto=format&fit=crop"
          />
        </div>
      </section>

      <section className="container py-24 sm:py-32">
        <div className="mb-12 flex flex-col gap-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to scale
          </h2>
          <p className="mx-auto max-w-150 text-muted-foreground">
            Our platform provides all the tools necessary to maintain a
            world-class infrastructure.
          </p>
        </div>

        <BentoGrid>
          {features.map((feature) => (
            <BentoCard key={feature.name} {...feature} />
          ))}
        </BentoGrid>
      </section>

      <section className="container py-24 text-center">
        <div className="rounded-3xl bg-muted/50 p-12 md:p-24 flex flex-col items-center">
          <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to deploy your first cluster?
          </h2>
          <p className="mb-10 text-lg text-muted-foreground max-w-lg">
            Join thousands of developers who are already using our platform to
            scale their applications.
          </p>
          <div className="flex flex-col items-center gap-6 w-full">
            <Button asChild size="lg">
              <Link href="/docs">Start Documentation</Link>
            </Button>
            <InstallCommand className="w-full max-w-md bg-background" />
          </div>
        </div>
      </section>
    </main>
  )
}
