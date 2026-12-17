import { content } from './content'

export function buildSiteMarkdown(): string {
  const links = content.social.map(socialLink => `- ${socialLink.label}: ${socialLink.url}`).join('\n')

  return `# ${content.name}

> ${content.description}

## About

${content.bio.join('\n\n')}

## Current role

${content.currentRole}

## Interests

${content.interests.join(', ')}

## Links

${links}
- Website: ${content.url}

## Contact

Use the contact form at ${content.url}
`
}
