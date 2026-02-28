import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared"

export const gitConfig = {
  user: "portra-run",
  repo: "portra",
  branch: "main"
}

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: "Portra"
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`
  }
}
