import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Production projects.
 *
 * One Markdown file per project in `src/content/projects/`. The frontmatter is
 * validated against the schema below at build time, so a malformed or
 * incomplete entry fails the build rather than rendering a broken card.
 * The Markdown body is the project's description.
 */
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: ({ image }) => z.object({
    /** Display name. */
    name: z.string(),
    /** One line, shown under the name. No trailing period. */
    tagline: z.string(),
    /** Drives the status pill and its colour. */
    status: z.enum(['pilot', 'alpha', 'beta', 'live', 'maintenance']),
    /** Ascending — controls the order projects appear in, and their index number. */
    order: z.number().int().positive(),
    /** Year work on the project started. */
    since: z.number().int(),
    /** Short field or technology tags, 1–5 of them. */
    stack: z.array(z.string()).min(1).max(5),
    /** Public places to go next, most useful first. The label is the link text. */
    links: z
      .array(z.object({ label: z.string(), href: z.string().url() }))
      .max(3)
      .default([]),
    /**
     * Optional headline figures. Only add these when the number is real and
     * you are happy to publish it — an empty list renders nothing.
     */
    metrics: z
      .array(z.object({ label: z.string(), value: z.string() }))
      .max(4)
      .default([]),
    /** Shown beside the description. With neither of these, a placeholder frame is. */
    image: z.object({ src: image(), alt: z.string() }).optional(),
    /** A drawn figure instead of an image; see ProjectRow for the names. */
    diagram: z.enum(['pipeline']).optional(),
  }),
});

export const collections = { projects };
