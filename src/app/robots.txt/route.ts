import { SITE_ORIGIN } from "@/lib/siteConfig";

export const dynamic = "force-static";

export function GET() {
  const body = `# deltaexecutor.com.ph — allow search indexing
# Googlebot / Search explicitly allowed (Google-Extended below is AI training only)
User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

User-agent: *
Allow: /
Allow: /gabay
Allow: /tungkol-sa-amin
Allow: /paunawa
Allow: /patakaran-sa-privacy
Disallow: /api/
Disallow: /_next/

# Block common AI training crawlers (search bots still allowed above)
User-agent: GPTBot
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: Amazonbot
Disallow: /

User-agent: Anthropic-AI
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: Bytespider
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: Applebot-Extended
Disallow: /

User-agent: meta-externalagent
Disallow: /

Sitemap: ${SITE_ORIGIN}/sitemap-index.xml
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
