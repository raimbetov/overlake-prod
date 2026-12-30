import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** A full URL, or '#' while the real one is still to come. */
const link = z.union([z.string().url(), z.literal('#')]);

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
  schema: z.object({
    /** Display name. */
    name: z.string(),
    /** One line, shown under the name. No trailing period. */
    tagline: z.string(),
    /** Drives the status pill and its colour. */
    status: z.enum(['alpha', 'beta', 'live', 'maintenance']),
    /** Ascending — controls the order projects appear in, and their index number. */
    order: z.number().int().positive(),
    /** Year the project first went to production. */
    since: z.number().int(),
    /** Short technology tags, 2–5 of them. */
    stack: z.array(z.string()).min(1).max(5),
    /** Public URL of the running thing. Omit if there is nothing to visit yet. */
    url: link.optional(),
    /** Public source repository, if there is one. */
    repo: link.optional(),
    /**
     * Optional headline figures. Only add these when the number is real and
     * you are happy to publish it — an empty list renders nothing.
     */
    metrics: z
      .array(z.object({ label: z.string(), value: z.string() }))
      .max(3)
      .default([]),
  }),
});

export const collections = { projects };
