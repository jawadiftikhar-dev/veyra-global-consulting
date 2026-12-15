import { LegalPage } from '../components/LegalPage';

const sections = [
  {
    id: 'agreement',
    title: 'Agreement to these terms',
    content: [
      'These terms govern your use of globalyn.jawadiftikhar.com and any content made available through it. By using the site, you agree to them. If you do not agree, please do not use the site.',
      'If you are using the site on behalf of an organisation, you confirm that you have authority to accept these terms for that organisation.',
    ],
  },
  {
    id: 'services',
    title: 'About this website and our services',
    content: [
      'This website provides information about Globalyn and our professional services. It does not itself create a client relationship or constitute professional advice.',
      'Any engagement for services will be governed by a separate written proposal, statement of work or master services agreement signed by Globalyn and the client. Those documents prevail over anything on this site in the event of conflict.',
    ],
  },
  {
    id: 'use',
    title: 'Permitted use',
    content: [
      'You may access and use the site for lawful purposes, including learning about our services and contacting us. You are responsible for the accuracy of information you submit and for the security of your own devices and accounts.',
    ],
  },
  {
    id: 'ip',
    title: 'Intellectual property',
    content: [
      'The site, its design, text, graphics, artwork, code and other content are owned by or licensed to Globalyn and are protected by intellectual property laws. The Globalyn name and marks are ours.',
      'You may view and print pages for personal or internal business reference. You may not reproduce, modify, distribute, sell or use the content to train a model without our prior written consent, except where the law permits.',
    ],
  },
  {
    id: 'acceptable',
    title: 'Acceptable use',
    content: [
      'You must not:',
      {
        items: [
          'Use the site in a way that breaches applicable law or the rights of another person.',
          'Attempt to gain unauthorised access to the site, its systems or any data.',
          'Introduce malware, conduct denial-of-service attacks or interfere with the site’s operation.',
          'Scrape or harvest data at scale, or use automated means in a way that places an unreasonable load on our infrastructure.',
          'Misrepresent your identity or affiliation.',
        ],
      },
    ],
  },
  {
    id: 'submissions',
    title: 'Inquiries and submissions',
    content: [
      'Information you submit through our forms is handled in line with our privacy notice. Please do not send confidential or commercially sensitive material through a general inquiry form. If a confidentiality agreement is needed before sharing details, tell us and we can put one in place.',
      'For job applications, we treat your submission as your own work and ask that you do not include material you have no right to share.',
    ],
  },
  {
    id: 'fees',
    title: 'Fees and payment',
    content: [
      'Fees for services are set out in the applicable proposal or statement of work, not on this website. Prices shown in tools or examples are indicative only and are not an offer. Unless stated otherwise, they exclude taxes, third-party costs and expenses.',
      'Invoices are payable in accordance with the relevant engagement terms.',
    ],
  },
  {
    id: 'confidentiality',
    title: 'Confidentiality',
    content: [
      'We treat client information carefully and expect the same in return. Any non-disclosure or confidentiality agreement between you and Globalyn applies in addition to these terms. Do not assume that a submission through this site is confidential merely because it is sent to us.',
    ],
  },
  {
    id: 'disclaimer',
    title: 'Disclaimer',
    content: [
      'The site is provided on an “as is” and “as available” basis. We try to keep information accurate and current, but we do not warrant that it is complete, error-free or suitable for your particular purpose. Content is general information, not professional advice.',
      'Links to third-party websites are provided for convenience. We do not control and are not responsible for their content or practices.',
    ],
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    content: [
      'To the maximum extent permitted by law, Globalyn is not liable for indirect or consequential loss, loss of profit, loss of data or business interruption arising from your use of the site. Our aggregate liability arising from the site is limited to the greater of Rs 10,000 or the amount you paid us for the relevant service in the previous twelve months.',
      'Nothing in these terms limits liability for death or personal injury caused by negligence, fraud, or any other liability that cannot lawfully be excluded.',
    ],
  },
  {
    id: 'governing-law',
    title: 'Governing law',
    content: [
      'These terms are governed by the laws of Pakistan. The courts of Islamabad have exclusive jurisdiction, except that either party may seek injunctive relief in any competent court to protect intellectual property or confidentiality.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes and contact',
    content: [
      'We may update these terms from time to time. The date at the top indicates the current version, and continued use of the site after changes means you accept the updated terms.',
      'Questions about these terms can be sent to legal@jawadiftikhar.com or to Globalyn Global Advisory (Pvt.) Ltd., Office 701, Emerald Tower, Jinnah Avenue, Blue Area, Islamabad 44000, Pakistan.',
    ],
  },
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms & conditions"
      description="The terms that govern use of the Globalyn website."
      updated="1 December 2026"
      intro="Clear terms for using this site, sharing information with us and understanding the limits of what is published here."
      sections={sections}
    />
  );
}
