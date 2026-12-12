/**
 * Pictures shown in the My Pictures window.
 * `file` is the image's file name WITHOUT extension. The image can live in either
 * src/assets/gallery/ (new photos go here) or src/assets/experience/ (the club photos).
 * Entries whose image file is missing are skipped, so it is safe to list photos before adding them.
 *
 * label   Optional. Name shown under the thumbnail. Defaults to the file name.
 * album   Heading the picture sits under in the window. Pictures with the same album stay together.
 * verify  Optional. A link where anyone can check a certificate. Shown as "Check this certificate".
 */
export const gallery = [
  { album: 'Events', file: 'mlsc-marketing-team', caption: 'With the MLSC team during my Marketing Lead term.', alt: 'The MLSC team in blazers standing in a row in front of a projector screen' },
  { album: 'Events', file: 'mlsc-marketing-azure-session', caption: 'Presenting at an MLSC session on Azure and AI tools.', alt: 'Speaking into a microphone at a podium with a slide on Azure and AI tools behind' },
  { album: 'Events', file: 'mlsc-inferex-team', caption: 'The INFEREX 2K26 team with faculty.', alt: 'The INFEREX 2K26 organising team and faculty posing on a stage in front of the event screen' },
  { album: 'Events', file: 'mlsc-inferex-panel-2', caption: 'Moderating the panel on personal branding and technical growth.', alt: 'Moderator speaking into a microphone between two panelists on stage' },
  { album: 'Events', file: 'mlsc-inferex-panel-1', caption: 'Listening in as the panel got going.', alt: 'Moderator facing two panelists seated at a table on stage' },
  { album: 'Events', file: 'mlsc-inferex-panel-3', caption: 'The panel in conversation.', alt: 'Three people seated at a table, one speaking into a microphone' },

  // Certificates. Save each scan in src/assets/gallery/ with the file name on the left (jpg, png or webp).
  // Crop out ID numbers, QR codes you do not want public, and anything personal before saving.
  { album: 'Certificates', file: 'guinness-certificate', label: 'Guinness World Records', caption: 'Guinness World Records certificate for the Agentathon 2025 record.', alt: 'Guinness World Records certificate with Meghana Pidaparthi\'s name', verify: '' },
  { album: 'Certificates', file: 'cert-yonsei-korean', label: 'Korean, Yonsei', caption: 'Korean language certificate, Yonsei University.', alt: 'Certificate for a Korean language course from Yonsei University', verify: '' },
  { album: 'Certificates', file: 'cert-udemy-korean', label: 'Korean, Udemy', caption: 'Korean language certificate, Udemy.', alt: 'Udemy certificate of completion for a Korean language course', verify: '' },
  { album: 'Certificates', file: 'cert-ux-foundations', label: 'UX Design Foundations', caption: 'Foundations of User Experience (UX) Design.', alt: 'Certificate for Foundations of User Experience (UX) Design', verify: '' },
  { album: 'Certificates', file: 'cert-vertex-ai-prompt-design', label: 'Prompt Design, Vertex AI', caption: 'Prompt Design in Vertex AI.', alt: 'Certificate for Prompt Design in Vertex AI', verify: '' },
  { album: 'Certificates', file: 'cert-prompt-writing', label: 'Writing Prompts', caption: 'Start Writing Prompts like a Pro.', alt: 'Certificate for Start Writing Prompts like a Pro', verify: '' },
]