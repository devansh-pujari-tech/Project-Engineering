# Project Engineering: Vibe vs Pair

A comparison of building a personal task manager using a "Vibe Coding" approach vs. an "AI Pair Programming" approach.

## Live Deployments
### GitHub Pages
- **Vibe Version:** https://devansh-pujari-tech.github.io/Project-Engineering/vibe/
- **Pair Version:** https://devansh-pujari-tech.github.io/Project-Engineering/pair/

### Vercel (Auto-deploy)
- **Preview:** [Deploy to Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fdevansh-pujari-tech%2FProject-Engineering)
- **Live URL:** https://project-engineering-two.vercel.app/ (Example placeholder - will update)

## Comparison Table

| Dimension     | Vibe Version (Google AI Studio Build) | Pair Version (AI Pair Assistant) | Verdict |
|---------------|--------------------------|--------------------------|---------|
| Speed         | **9 seconds**. Generated full code in a single prompt response. | **12 minutes**. Built modularly file-by-file with specific control. | **Vibe** (for prototype) |
| Control       | **Low**. Tool made assumptions about icons and CDN usage. | **High**. Every component structure and prop interface was decided by me. | **Pair** |
| Code Quality  | **Fair**. Single-file monolithic approach. Uses CDN Tailwind. | **Excellent**. Modular components, custom Tailwind theme, and utility libs (`clsx`). | **Pair** |
| Explainability| **Good**. Simple code, but some "magic" animation classes included. | **Perfect**. Every function signature and hook was manually reviewed/accepted. | **Pair** |
| Editability   | **Limited**. Adding features would likely involve a full regen or deep refactor of the monolith. | **High**. Modular structure allows easy enhancement of specific features. | **Pair** |

## When I Would Use Each Tool

**Vibe coding tool for:** **Rapid Prototyping and MVP Validation.** If I need to see if a concept "feels" right or need a basic UI in seconds, vibe tools are unmatched. Perfect for hackathons or internal tools that don't need long-term maintenance.

**AI pair programming for:** **Complex Applications and Production-Ready Code.** When the project requires a specific architecture, scalability, and high maintainability. It allows for a "best of both worlds" where AI handles the boilerplate and I handle the design patterns.

## One Key Observation
The "Vibe" tool significantly favors "completeness" over "structure," often resulting in a "messy but working" codebase. The "Pair" assistant acts more like a force multiplier for a developer's existing architectural preferences.
