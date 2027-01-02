// Simple Icons slugs for tech chips, keyed by the exact label used in content.ts.
// Icons are requested in a single monochrome silver colorway (see chip renderers).
// Labels without an entry render text-only (no Simple Icons icon exists for them).
export const techIconSlug: Record<string, string> = {
  'React': 'react',
  'React 19': 'react',
  'TypeScript': 'typescript',
  'Three.js': 'threedotjs',
  'Vite': 'vite',
  'Vite 6': 'vite',
  'Tailwind CSS': 'tailwindcss',
  'Tailwind CSS 4': 'tailwindcss',
  'Python': 'python',
  'Python 3.12': 'python',
  'FastAPI': 'fastapi',
  'SQLite': 'sqlite',
  'Git': 'git',
  'SSH / Git': 'git',
  'Django': 'django',
  'Django 5': 'django',
  'Stripe': 'stripe',
  'PostgreSQL': 'postgresql',
  'PostgreSQL-ready': 'postgresql',
  'Vue.js': 'vuedotjs',
  'shadcn/ui': 'shadcnui',
  'Flask': 'flask',
  'PHP': 'php',
  'MySQL': 'mysql',
  '.NET 11': 'dotnet',
  'Blazor': 'blazor',
  'Ubuntu Server': 'ubuntu',
  'Proxmox VE': 'proxmox',
  'Linux administration': 'linux',
  'Nginx': 'nginx',
  'Docker': 'docker',
  'Tailscale': 'tailscale',
  'Cloudflare': 'cloudflare',
  'GitHub Actions': 'githubactions',
  'MQTT': 'mqtt',
  'InfluxDB': 'influxdb',
  'OpenCV': 'opencv',
  'YOLO': 'ultralytics',
  'Pandas': 'pandas',
  'Express': 'express',
  'Prisma': 'prisma',
};

export const techIconUrl = (label: string): string | undefined => {
  const slug = techIconSlug[label];
  return slug ? `https://cdn.simpleicons.org/${slug}/c9ccd1` : undefined;
};
