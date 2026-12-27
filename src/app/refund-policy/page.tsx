import Link from "next/link";
import {
  Note,
  PolicyPage,
  policyMetadata,
  type PolicySection,
} from "@/components/policy/policy-page";
import { PHONE, PHONE_HREF } from "@/lib/site";

const path = "/refund-policy";
const title = "Refunds, Returns & Exchanges";

export const metadata = policyMetadata(
  path,
  title,
  "What to do if a Khaddo Kuthi parcel arrives damaged, wrong or incomplete, and how replacements and refunds work.",
);

const sections: PolicySection[] = [
  {
    id: "at-the-door",
    title: "Look before you pay",
    body: (
      <>
        <p>
          The easiest time to fix a problem is while the delivery person is still
          with you. Please open the parcel and check the items before you hand
          over any money.
        </p>
        <Note>
          If something is broken, leaking or clearly not what you ordered, you
          can refuse the parcel there and then. Tell us afterwards so we can set
          things right.
        </Note>
      </>
    ),
  },
  {
    id: "report",
    title: "Telling us about a problem",
    body: (
      <>
        <Note>Please report it within 24 hours of receiving your parcel.</Note>
        <p>
          Call <a href={PHONE_HREF}>{PHONE}</a> or message us on WhatsApp with:
        </p>
        <ul>
          <li>your order number,</li>
          <li>a clear photo or a short video showing the problem, and</li>
          <li>one or two lines about what went wrong.</li>
        </ul>
        <p>
          We check what you send and usually answer within one working day.
        </p>
      </>
    ),
  },
  {
    id: "covered",
    title: "Problems we will fix",
    body: (
      <>
        <p>You can ask for a replacement or your money back when:</p>
        <ul>
          <li>an item arrived damaged, broken, leaking or spoiled;</li>
          <li>we sent a different product, size or variant;</li>
          <li>something you paid for was missing from the parcel;</li>
          <li>
            there is a real quality fault, such as a passed expiry date or an
            unusual smell;
          </li>
          <li>an item you had already paid for ran out of stock.</li>
        </ul>
      </>
    ),
  },
  {
    id: "replacement",
    title: "Getting a replacement",
    body: (
      <>
        <p>
          Once we approve your request, the new item travels with our next
          delivery run. When the mistake is ours, we cover the delivery charge.
        </p>
        <p>
          You normally do not need to send a damaged item back. Now and then we
          may ask the courier to collect it, so please hold on to it until your
          request is closed.
        </p>
      </>
    ),
  },
  {
    id: "money-back",
    title: "Getting your money back",
    body: (
      <>
        <p>
          Money goes back the way it came: to the same bKash, Nagad, Rocket or
          card account you paid from. If you paid cash on delivery, we send it to
          your mobile banking number or bank account.
        </p>
        <h3>How long it takes after approval</h3>
        <ul>
          <li>Mobile banking: about 1 to 3 working days.</li>
          <li>
            Bank or card: about 7 to 15 working days. Your bank may take longer,
            which is outside our control.
          </li>
        </ul>
        <p>
          If only one item in your order had a problem, we refund that item only.
          If the fault was ours, the related delivery charge comes back too. We
          do not take any hidden fee out of a refund; the only possible deduction
          is for damage caused after you received the item.
        </p>
      </>
    ),
  },
  {
    id: "not-covered",
    title: "When we cannot help",
    body: (
      <>
        <ul>
          <li>The product has been opened or used and has no quality fault.</li>
          <li>
            The taste or smell differs from a factory-made brand. Pure, natural
            food varies from one season and batch to the next.
          </li>
          <li>Honey has turned grainy or solid in cool weather.</li>
          <li>The problem is reported after 24 hours.</li>
          <li>
            A perishable item is sent back without proof that it was faulty.
          </li>
        </ul>
        <Note>
          Grainy honey is natural. Stand the closed jar in a bowl of warm water,
          not boiling, and it will become smooth again.
        </Note>
      </>
    ),
  },
  {
    id: "cancel",
    title: "Changing your mind before delivery",
    body: (
      <>
        <p>
          Cancelling costs nothing as long as we have not yet given your parcel
          to the courier. After it has been dispatched, you may have to pay the
          charge for bringing it back.
        </p>
        <p>
          These rules sit alongside our{" "}
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link> and do
          not take away any right the law of Bangladesh gives you.
        </p>
      </>
    ),
  },
];

export default function RefundPolicyPage() {
  return (
    <PolicyPage
      path={path}
      title={title}
      intro="We want every jar and packet from Khaddo Kuthi to reach you the way it left us. If one does not, here is how we put it right."
      sections={sections}
    />
  );
}
