import Link from "next/link";
import {
  Note,
  PolicyPage,
  policyMetadata,
  type PolicySection,
} from "@/components/policy/policy-page";

const path = "/terms-and-conditions";
const title = "Terms & Conditions";

export const metadata = policyMetadata(
  path,
  title,
  "The rules for ordering from Khaddo Kuthi: orders, prices, payment, delivery, health notes and your responsibilities.",
);

const sections: PolicySection[] = [
  {
    id: "agreement",
    title: "Our agreement with you",
    body: (
      <>
        <p>
          By browsing this site or ordering from it, you agree to these terms. If
          you do not agree, please do not use the site.
        </p>
        <ul>
          <li>
            <strong>We, us:</strong> Khaddo Kuthi.
          </li>
          <li>
            <strong>You, Customer:</strong> the person using the site or placing
            an order.
          </li>
          <li>
            <strong>Website:</strong> this online shop and its pages.
          </li>
          <li>
            <strong>Products:</strong> the food and other goods we offer.
          </li>
          <li>
            <strong>Order:</strong> your request to buy one or more Products.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "who-can-order",
    title: "Who can order",
    body: (
      <p>
        You need to be at least 18 years old and able to enter into a contract
        under the law of Bangladesh.
      </p>
    ),
  },
  {
    id: "accounts",
    title: "Accounts",
    body: (
      <p>
        You can order without an account. If we offer accounts, keep your
        password to yourself and tell us quickly if you notice anything odd. We
        may suspend an account that is used for fraud or abuse.
      </p>
    ),
  },
  {
    id: "orders",
    title: "Placing and confirming orders",
    body: (
      <>
        <ul>
          <li>
            Give your real name, a working mobile number and your full address.
          </li>
          <li>
            For cash on delivery, we confirm by phone before sending the parcel.
            A prepaid order is confirmed once the payment arrives.
          </li>
          <li>We may cancel an order if we cannot reach you.</li>
          <li>
            Numbers used for fake or prank orders may be blocked from ordering
            again.
          </li>
          <li>
            When demand is high, we may limit how much one customer can buy.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "products",
    title: "About our products",
    body: (
      <p>
        We take care to describe and photograph products accurately. Colour,
        texture, taste and packaging can still differ a little with the season,
        the batch and the nature of unprocessed food. We may correct mistakes on
        the site without notice.
      </p>
    ),
  },
  {
    id: "prices",
    title: "Prices and stock",
    body: (
      <>
        <p>
          Prices are in Bangladeshi taka and include VAT unless we say otherwise.
          You pay the price shown when you placed the order. Prices and stock
          move with harvests and the market.
        </p>
        <Note>
          If a price was shown wrongly, we will call you before sending the
          order, and you are free to cancel it.
        </Note>
      </>
    ),
  },
  {
    id: "offers",
    title: "Coupons and offers",
    body: (
      <p>
        When we run coupons, each order can use one. Every offer has its own
        conditions, such as a minimum amount, an end date or a usage limit. We
        may remove a discount that has been misused.
      </p>
    ),
  },
  {
    id: "payment",
    title: "Payment",
    body: (
      <p>
        You currently pay in cash when your order arrives. Other methods appear
        at checkout if we add them, and a prepaid order whose payment is missing
        or cannot be verified may be cancelled.
      </p>
    ),
  },
  {
    id: "delivery",
    title: "Delivery",
    body: (
      <p>
        We deliver across all 64 districts of Bangladesh. Delivery times are
        estimates, not promises. We cannot be responsible when a wrong or
        incomplete address stops a delivery. For problems with a parcel, see our{" "}
        <Link href="/refund-policy">Refund Policy</Link>.
      </p>
    ),
  },
  {
    id: "health",
    title: "Health notes",
    body: (
      <>
        <p>
          Anything we say about the benefits of a food is general information,
          not medical advice. If you are unwell, pregnant or have allergies,
          please ask a doctor first.
        </p>
        <Note>Never give honey to a baby younger than one year.</Note>
      </>
    ),
  },
  {
    id: "fair-use",
    title: "Fair use of the site",
    body: (
      <p>
        Do not use the site for fraud, try to break into it, abuse our team, copy
        its data with automated tools or do anything that disrupts it for others.
      </p>
    ),
  },
  {
    id: "ownership",
    title: "Who owns the content",
    body: (
      <p>
        The logo, photos, videos and writing here belong to Khaddo Kuthi. Please
        ask us before using any of them commercially.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limits of our responsibility",
    body: (
      <>
        <p>
          We are not liable for indirect or knock-on losses. The most we will pay
          for any claim about a Product is the amount you paid for it, except
          where the law says otherwise.
        </p>
        <p>
          We are also not at fault for delay or failure caused by events beyond
          our control, such as floods and other natural disasters, political
          unrest, strikes or internet and system outages.
        </p>
      </>
    ),
  },
  {
    id: "law",
    title: "Law and disputes",
    body: (
      <p>
        Bangladeshi law governs these terms, and the courts of Dhaka hear any
        dispute. Please talk to us first; most problems can be settled quickly.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update this page. The version published on the day you order is
        the one that applies to that order.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <PolicyPage
      path={path}
      title={title}
      intro="Plain rules that keep ordering fair for you and for us. Please read them before you buy."
      sections={sections}
    />
  );
}
