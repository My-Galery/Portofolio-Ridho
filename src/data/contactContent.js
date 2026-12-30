// Teks dan tautan Contact. Jangan taruh API key atau rahasia di sini.
import { socialLinks } from './socialLinks.js';

const instagram = socialLinks.find((link) => link.name === 'Instagram')?.url ?? '';

export const contactContent = {
  navLabel: 'Contact',
  label: 'CONTACT / 06',
  headline: ['HAVE A', 'PROJECT?'],
  headlineAccent: 'LET’S TALK.',
  description: 'Have an idea, a project, or just want to connect? Feel free to send me a message.',
  closing: 'THANK YOU FOR BEING HERE.',
  directTitle: 'Or find me here',
  // Item dengan url kosong tidak ditampilkan. Email: url 'mailto:nama@domain.com'.
  links: [
    { type: 'email', label: 'Email', handle: '', url: '' },
    { type: 'instagram', label: 'Instagram', handle: '@galeryoftrue', url: instagram },
    { type: 'linkedin', label: 'LinkedIn', handle: '', url: '' },
    { type: 'github', label: 'GitHub', handle: '', url: '' },
  ],
  fields: {
    name: { label: 'Full Name', placeholder: 'Your name', error: 'Please enter your name.' },
    email: { label: 'Email Address', placeholder: 'you@example.com', error: 'Please enter a valid email.' },
    subject: { label: 'Subject (optional)', placeholder: 'What is it about?' },
    message: { label: 'Message', placeholder: 'Tell me about your idea…', error: 'Please write a message.' },
  },
  submit: 'Send Message',
  sending: 'Sending…',
  success: 'Message sent successfully! Thank you for reaching out.',
  failure: 'Something went wrong. Please try again later.',
};
