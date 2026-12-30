export const site = {
  name: 'Ishaan Gosain',
  /** Set PUBLIC_CONTACT_EMAIL when building. Without it, the contact section leads with LinkedIn. */
  email: import.meta.env.PUBLIC_CONTACT_EMAIL as string | undefined,
  github: 'https://github.com/Igosain08',
  linkedin: 'https://www.linkedin.com/in/ishaan-gosain-275aa6286/',
  /** Replace public/Ishaan-Gosain-Resume.pdf to update the resume. */
  resume: 'Ishaan-Gosain-Resume.pdf',
  /** The repo is private. Set this to true once it is public, and its Code buttons appear. */
  exposureAnalystIsPublic: false,
};
