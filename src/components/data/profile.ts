import { currentRole } from "./experience";

type ProfileHighlight = {
  topic: "security" | "development" | "roles";
  text: string;
};

type Profile = {
  name: string;
  title: string;
  summary: string;
  shortBio: string;
  discipline: string;
  roleLabel: string;
  status: string;
  highlights: readonly ProfileHighlight[];
};

type Contact = {
  location: string;
  linkedin: { href: string; label: string };
  github: { href: string; label: string };
};

export const profile: Profile = {
  name: "Kabir Dubey",
  title: `${currentRole.role} at ${currentRole.org}`,
  summary:
    `I work as an ${currentRole.role} at ${currentRole.org}, supporting staff and keeping devices and networks running across multiple sites. I hold an M.Sc. in Cybersecurity and build software projects spanning post-quantum secure communication, full-stack development, and machine learning.`,
  shortBio: "Cybersecurity graduate focused on secure systems, detection, and practical engineering.",
  discipline: "Cybersecurity",
  roleLabel: "Security + Software",
  status: currentRole.role,
  highlights: [
    {
      topic: "security",
      text: "Threat-focused mindset with practical experience in network defense, cryptography, vulnerability assessment, and security analysis.",
    },
    {
      topic: "development",
      text: "Hands-on builder across software, security tooling, full-stack development, research prototypes, and cloud-connected apps.",
    },
    {
      topic: "roles",
      text: "I help staff get the access and equipment they need, from setting up new accounts to troubleshooting connectivity issues.",
    },
  ],
};

const linkedin = "linkedin.com/in/kabirdubey";
const github = "github.com/kabeeraaa";

export const contact: Contact = {
  location: "Vancouver, BC",
  linkedin: { href: `https://${linkedin}`, label: linkedin },
  github: { href: `https://${github}`, label: github },
};
