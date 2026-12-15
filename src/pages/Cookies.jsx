import { LegalPage } from '../components/LegalPage';

function CookieSettingsButton() {
  return (
    <div className="legal-cookie-action">
      <p>You can change your choice at any time.</p>
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => window.dispatchEvent(new CustomEvent('globalyn:open-cookie-settings'))}
      >
        Open cookie settings
      </button>
    </div>
  );
}

const sections = [
  {
    id: 'what',
    title: 'What cookies are',
    content: [
      'Cookies are small text files stored on your device by a website. We also use similar technologies such as local storage, which can remember preferences without sending data on every request.',
      'Some technologies are necessary for a site to work. Others help measure use or remember choices. We use the term “cookies” in this policy to cover both cookies and comparable storage technologies.',
    ],
  },
  {
    id: 'approach',
    title: 'Our approach',
    content: [
      'We keep this site simple. Essential storage is used to remember your theme preference and cookie choice. Optional analytics or marketing storage is only used if you enable it.',
      'We do not use cookies to sell your data. We do not set optional cookies before you make a choice in our cookie banner.',
    ],
  },
  {
    id: 'categories',
    title: 'The categories we use',
    content: [
      {
        table: {
          headers: ['Category', 'Purpose', 'Examples', 'Choice'],
          rows: [
            ['Essential', 'Security, core functionality and remembering your privacy choice.', 'globalyn-theme, globalyn-cookie-consent', 'Always active'],
            ['Analytics', 'Understanding which pages are useful and improving the experience.', 'Aggregated page views, referral source', 'Optional'],
            ['Marketing', 'Measuring campaigns or showing relevant content on other sites.', 'Campaign identifiers', 'Optional'],
          ],
        },
      },
      'At the date of this policy, optional categories are controlled by your consent choice. If a third-party tool is added later, this table will be updated and consent requested where required.',
    ],
  },
  {
    id: 'third-parties',
    title: 'Third-party services',
    content: [
      'Some services we rely on may set their own cookies if embedded in a page, for example a map link or video player. We avoid embedding third-party trackers by default. Where an embedded service is used, we will identify it and, where required, ask for consent before it loads.',
      'Following an external link (for example to a map) takes you to another site with its own privacy and cookie policies.',
    ],
  },
  {
    id: 'managing',
    title: 'Managing your preferences',
    content: [
      'You can accept, reject or customise optional cookies in the banner when you first visit, and reopen your preferences using the button below or the “Cookie settings” link in the footer.',
      'You can also control cookies through your browser settings, including deleting existing cookies and blocking future ones. Blocking essential storage may affect how the site works, such as remembering your chosen colour theme.',
    ],
  },
  {
    id: 'do-not-track',
    title: 'Do Not Track signals',
    content: [
      'There is no consistent industry standard for responding to browser “Do Not Track” signals. Because optional analytics are off unless you consent, our default position is to collect as little as possible. We honour your cookie choice on this site.',
    ],
  },
  {
    id: 'retention',
    title: 'How long cookies last',
    content: [
      'Essential preferences are stored until you clear them or change them. Consent records are kept for up to twelve months before we ask again. Any optional analytics cookies, if enabled, will have a defined lifetime shown in our preferences panel or this policy when they are in use.',
    ],
  },
  {
    id: 'more',
    title: 'More information',
    content: [
      'For how we handle personal data more generally, see our privacy notice. Questions about cookies can be sent to privacy@jawadiftikhar.com.',
    ],
  },
];

export default function Cookies() {
  return (
    <LegalPage
      title="Cookie policy"
      description="How Globalyn uses cookies and similar technologies, and how to manage them."
      updated="1 December 2026"
      intro="A short policy for a deliberately light approach: essential storage only by default, optional categories only with your choice."
      sections={sections}
    >
      <CookieSettingsButton />
    </LegalPage>
  );
}
