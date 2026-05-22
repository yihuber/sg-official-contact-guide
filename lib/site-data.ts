import type { Metadata } from "next";

export const site = {
  "repo": "sg-official-contact-guide",
  "name": "Singapore Official Contact Guide",
  "shortName": "SG Contact Guide",
  "accent": "contact",
  "tagline": "Official contact checks for Singapore local communities.",
  "description": "A concise Singapore guide for checking official Telegram links, public website signals, and safe contact workflows before taking action.",
  "heroEyebrow": "Official contact verification",
  "heroTitle": "Verify the official channel before you continue.",
  "heroDescription": "Use this simple guide to compare Telegram handles, public website links, pinned notices, and platform consistency for Singapore local community contact.",
  "primaryCta": "View Official Contact",
  "secondaryCta": "Read Verification FAQ",
  "sections": {
    "highlightsEyebrow": "Trust signals",
    "highlightsTitle": "What to check first.",
    "stepsEyebrow": "Process",
    "stepsTitle": "A calm three-step verification flow.",
    "contextEyebrow": "Contact notes",
    "contextTitle": "Signals that reduce confusion."
  },
  "highlights": [
    {
      "title": "Published links",
      "body": "Start from the public website or pinned official source instead of forwarded usernames or screenshots."
    },
    {
      "title": "Handle consistency",
      "body": "Compare the Telegram handle, display name, avatar, channel notices, and website references."
    },
    {
      "title": "No pressure tactics",
      "body": "Official contact should not force urgent decisions before the basic details are clear."
    }
  ],
  "steps": [
    "Open the public website or official channel and confirm the current contact link.",
    "Check the Telegram profile, pinned messages, and any channel-to-website references.",
    "Keep communication inside the verified channel and pause when account identity is unclear."
  ],
  "contextCards": [
    {
      "title": "Telegram group",
      "body": "Useful for announcements and community-level updates. Always confirm the exact group handle."
    },
    {
      "title": "Telegram channel",
      "body": "Useful for broadcast notices. Check pinned messages and the linked official website."
    },
    {
      "title": "Official website",
      "body": "Use the website as the reference point when two social accounts appear similar."
    }
  ],
  "contactNotes": [
    "Check spelling carefully. Lookalike handles often differ by one letter or extra symbol.",
    "Use the current links on this page instead of copied links from old chats.",
    "Do not continue when a contact asks you to move to an unrelated private account without a clear reason."
  ],
  "faqs": [
    {
      "question": "How do I know a Telegram contact is official?",
      "answer": "Start from the published website or channel, then compare the handle, profile details, pinned notices, and linked references."
    },
    {
      "question": "Should I trust a forwarded username?",
      "answer": "No. Treat forwarded usernames as unverified until they match the public website or an official channel notice."
    },
    {
      "question": "What is the safest first step?",
      "answer": "Open the official website, then use the links published there or on the verified Telegram channel."
    },
    {
      "question": "Why do handles sometimes look similar?",
      "answer": "Public platforms can have imitation accounts. Check each character and compare recent public notices before continuing."
    }
  ],
  "url": "https://yihuber.github.io/sg-official-contact-guide",
  "telegramGroup": "https://t.me/tianyaogruop",
  "telegramChannel": "https://t.me/tianyaoclub",
  "officialWebsite": "https://tianyaoclub.com/"
} as const;

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/contact", label: "Official Contact" },
  { href: "/faq", label: "FAQ" }
] as const;

export const contactLinks = [
  {
    label: "Join Official Group",
    href: site.telegramGroup,
    description: "Telegram group for community-level updates and public notices."
  },
  {
    label: "Follow Official Channel",
    href: site.telegramChannel,
    description: "Telegram channel for broadcast updates, pinned notices, and link checks."
  },
  {
    label: "Visit Official Website",
    href: site.officialWebsite,
    description: "Official website for the current public reference point."
  }
] as const;

export const routes = ["/", "/contact/", "/faq/"] as const;

export function absoluteUrl(path = "/") {
  const cleanPath = path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
  return `${site.url}${cleanPath}`;
}

export function pageMetadata({
  title,
  description,
  path = "/"
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    alternates: {
      canonical: url
    },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_SG",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title,
      description
    }
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: site.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}
