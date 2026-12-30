---
# Numbers describe the pipeline's design, never a particular run. Stages: the
# nine in pipeline.yaml. Agents: nine specialists plus the orchestrator. Gates: A
# to E in the master plan; only gate C is about safety, so don't call all five that.
name: Spacefarer Phenome
tagline: Drug discovery for astronaut resilience
status: pilot
order: 2
since: 2026
stack: ['Genomics', 'Drug discovery']
links:
  - { label: Pilot deck, href: 'https://doi.org/10.6084/m9.figshare.33072398' }
metrics:
  - { value: '9', label: Stages }
  - { value: '10', label: Agents }
  - { value: '5', label: Go/no-go gates }
diagram: pipeline
---

Some people are naturally more resistant to the bodily decline astronauts face
in space, and part of that is written in their genes. This pipeline reads the
genetic data of hundreds of thousands of people to find the genes and proteins
behind it, as starting points for drugs that mimic the protection.
