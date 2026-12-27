import {
  Note,
  PolicyPage,
  policyMetadata,
  type PolicySection,
} from "@/components/policy/policy-page";

const path = "/privacy-policy";
const title = "Privacy Policy";

export const metadata = policyMetadata(
  path,
  title,
  "What Khaddo Kuthi collects when you shop, why, who sees it, how long it is kept and the choices you have.",
);

const sections: PolicySection[] = [
  {
    id: "you-give",
    title: "Details you give us",
    body: (
      <>
        <ul>
          <li>Your name, mobile number and, if you share it, email address.</li>
          <li>Your delivery or billing address and any note on the order.</li>
          <li>Messages you send to our support team.</li>
        </ul>
        <p>
          There are no customer accounts on this site today. If we add them,
          passwords will be stored only in a scrambled (hashed) form that we
          cannot read.
        </p>
      </>
    ),
  },
  {
    id: "records",
    title: "Records from shopping with us",
    body: (
      <p>
        We keep a history of your orders, and of any coupons you use or reviews
        you send once those features are available.
      </p>
    ),
  },
  {
    id: "automatic",
    title: "Information collected automatically",
    body: (
      <>
        <p>
          Like most websites, our hosting service may record your IP address,
          browser, device and operating system, the pages you open, when you open
          them and the page that sent you here. If we add visit statistics, they
          may also measure the time spent on pages.
        </p>
      </>
    ),
  },
  {
    id: "browser",
    title: "Cookies and browser storage",
    body: (
      <>
        <p>
          The site uses your browser&apos;s storage to remember your bag, your
          delivery details for next time and the order you just placed. Cookies,
          if used, serve similar jobs such as keeping your preferences or login.
        </p>
        <p>
          You can clear or block cookies and site storage in your browser
          settings. Some features, including the bag, may then stop working.
        </p>
      </>
    ),
  },
  {
    id: "unfinished",
    title: "Unfinished checkouts and product alerts",
    body: (
      <>
        <p>
          Nothing you type at checkout reaches us until you place the order. If we start doing so to help people finish their orders, we
          will keep those details for no more than 30 days and delete them sooner
          if you ask.
        </p>
        <p>
          If you ask for harvest or restock alerts, we use only your mobile
          number, only with your consent, and stop when you tell us to.
        </p>
      </>
    ),
  },
  {
    id: "payments",
    title: "Payment information",
    body: (
      <p>
        Orders are paid in cash on delivery. If we add online payment, a secure
        payment company will handle it, and we will not store your full card
        details.
      </p>
    ),
  },
  {
    id: "why",
    title: "Why we use it",
    body: (
      <ul>
        <li>To prepare and deliver your order.</li>
        <li>To call or message you about it and to help when you ask.</li>
        <li>To stop fake orders and fraud.</li>
        <li>To make the site faster and safer.</li>
        <li>To tell you about offers, which you can stop at any time.</li>
        <li>To meet our legal duties.</li>
      </ul>
    ),
  },
  {
    id: "sharing",
    title: "Who else sees it",
    body: (
      <>
        <Note>We never sell or rent your personal information.</Note>
        <p>We share only what is needed, with:</p>
        <ul>
          <li>courier partners: your name, phone number and address;</li>
          <li>payment companies, if you pay online;</li>
          <li>
            hosting, technology and statistics providers who are bound to keep it
            confidential;
          </li>
          <li>public authorities, when the law requires it.</li>
        </ul>
      </>
    ),
  },
  {
    id: "safety",
    title: "Keeping it safe",
    body: (
      <p>
        The site is served over an encrypted (HTTPS) connection. Inside our team,
        only people who need your details to do their work may see them, and we
        check our systems regularly. No online system is completely secure, so we
        cannot promise that nothing will ever go wrong.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        Only as long as we need it or the law requires, for example for
        accounting records. After that we delete it or remove anything that
        identifies you.
      </p>
    ),
  },
  {
    id: "choices",
    title: "Your choices",
    body: (
      <p>
        Call or message us to see your information, correct it, have your data or
        account deleted, or stop promotional messages.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        This shop is meant for adults. If we learn that we hold details of
        someone under 18, we delete them.
      </p>
    ),
  },
  {
    id: "law-and-updates",
    title: "The law and future changes",
    body: (
      <>
        <p>
          We aim to follow the Consumer Rights Protection Act 2009, the Digital
          Commerce Operation Guidelines and the cyber security and data
          protection laws in force in Bangladesh.
        </p>
        <p>
          Updates appear on this page with a new date. We will announce major
          changes on the site.
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      path={path}
      title={title}
      intro="You trust Khaddo Kuthi with your name, number and address. This page says what we do with them."
      sections={sections}
    />
  );
}
