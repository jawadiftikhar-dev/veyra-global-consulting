import { LegalPage } from '../components/LegalPage';

const sections = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    content: [
      'Globalyn Global Advisory (Pvt.) Ltd. (“Globalyn”, “we”, “us”) is an independent strategy, design and technology consultancy headquartered at Office 701, Emerald Tower, Jinnah Avenue, Blue Area, Islamabad 44000, Pakistan.',
      'For personal data processed in connection with this website and our client relationships, Globalyn is the controller unless we say otherwise in a specific engagement.',
    ],
  },
  {
    id: 'scope',
    title: 'What this notice covers',
    content: [
      'This notice explains how we collect, use, share and protect personal data when you visit globalyn.jawadiftikhar.com, contact us, apply for a role, subscribe to our communications or work with us as a client, partner or supplier.',
      'It does not cover data processed on behalf of a client under their instructions. In those circumstances the client is the controller and their privacy notice applies. We handle that data under our contract with them.',
    ],
  },
  {
    id: 'collect',
    title: 'Information we collect',
    content: [
      'We try to collect only what we need. Depending on how you interact with us, this may include:',
      {
        items: [
          'Contact details such as your name, email address, phone number, organisation and role.',
          'Inquiry details you choose to share, including the services you are interested in, timeline and project context.',
          'Application data such as your CV, portfolio, LinkedIn profile and the content of your cover note.',
          'Subscription preferences and your choices about cookies or communications.',
          'Technical information such as browser type, device type and approximate region, where analytics is enabled with your consent.',
          'Records of our communications and, where relevant, contractual and financial information.',
        ],
      },
      'We do not intentionally collect special category data through this website. Please do not send sensitive personal information in a general inquiry form.',
    ],
  },
  {
    id: 'use',
    title: 'How we use your information',
    content: [
      {
        items: [
          'To respond to your inquiry and take steps at your request before entering a contract.',
          'To provide consulting, design, technology or related services.',
          'To assess job applications and manage our recruitment process.',
          'To send newsletters or field notes where you have subscribed, with an unsubscribe option in every message.',
          'To operate, secure and improve this website and understand which content is useful, where you have consented to optional analytics.',
          'To meet legal, regulatory, tax and accounting obligations.',
          'To protect our rights and the security of our people, clients and systems.',
        ],
      },
      'We do not sell personal data. We do not use your inquiry or application content to train public AI models.',
    ],
  },
  {
    id: 'bases',
    title: 'Legal bases',
    content: [
      'Where applicable data protection law applies, including in Pakistan, we rely on one or more of the following bases:',
      {
        items: [
          'Contract: to respond to a request or deliver services you have engaged us for.',
          'Legitimate interests: to run and improve our business, communicate with professional contacts and keep our systems secure, balanced against your rights.',
          'Consent: for optional cookies, marketing subscriptions and any other processing where consent is required.',
          'Legal obligation: to retain records, respond to regulators and meet other legal requirements.',
        ],
      },
      'You can withdraw consent at any time. Withdrawal does not affect the lawfulness of processing before that point.',
    ],
  },
  {
    id: 'sharing',
    title: 'Sharing and international transfers',
    content: [
      'We share data only where necessary with: service providers who support our website, email, document storage, recruitment and finance operations; professional advisers such as lawyers and auditors; and authorities where required by law.',
      'Globalyn operates across Pakistan, with offices in Islamabad, Karachi, Lahore and Peshawar. Where personal data is transferred internationally, we use appropriate safeguards such as standard contractual clauses and apply additional controls where required.',
    ],
  },
  {
    id: 'retention',
    title: 'How long we keep it',
    content: [
      'We keep inquiry records for up to two years after the last substantive contact, unless a relationship or legal obligation requires longer. Recruitment records are kept for up to twelve months unless you ask us to keep them longer or we hire you. Subscription records are kept until you unsubscribe. Financial records are kept for the period required by law.',
    ],
  },
  {
    id: 'rights',
    title: 'Your rights',
    content: [
      'Depending on where you live, you may have the right to access, correct, delete or restrict processing of your data, to object to certain processing, to data portability, and to withdraw consent. You also have the right to complain to a supervisory authority, such as the relevant data protection authority in Pakistan or your local jurisdiction.',
      'To make a request, email privacy@jawadiftikhar.com. We may need to verify your identity. We aim to acknowledge requests within two working days and respond within one month.',
    ],
  },
  {
    id: 'security',
    title: 'Security',
    content: [
      'We use technical and organisational measures appropriate to the risk, including access controls, encryption in transit, vendor review and regular review of our practices. No internet transmission is completely secure, but we work to protect what you entrust to us and will notify affected parties and regulators where required.',
    ],
  },
  {
    id: 'children',
    title: 'Children',
    content: [
      'This website and our services are aimed at organisations and adults. We do not knowingly collect personal data from children under 16. If you believe a child has provided data, contact us and we will address it.',
    ],
  },
  {
    id: 'changes-contact',
    title: 'Changes and contact',
    content: [
      'We may update this notice as our work or the law changes. The date at the top shows the latest version. Material changes will be communicated where appropriate.',
      'For privacy questions, contact privacy@jawadiftikhar.com or write to Globalyn Global Advisory (Pvt.) Ltd., Office 701, Emerald Tower, Jinnah Avenue, Blue Area, Islamabad 44000, Pakistan.',
    ],
  },
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy notice"
      description="How Globalyn collects, uses and protects personal data."
      updated="1 December 2026"
      intro="We treat personal data the way we treat a confidence: collect what you need, use it for the reason it was given, and be clear about what happens next."
      sections={sections}
    />
  );
}
