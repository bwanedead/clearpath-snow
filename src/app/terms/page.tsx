import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms of service",
  description: `Terms for booking ${siteConfig.brandName} snow clearing and related services.`,
};

export default function TermsPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Terms of service"
      lead="Plain-language terms for Clears bookings and service. By booking or using Clears, you agree to them."
      narrow
    >
      <article className="space-y-8 text-base leading-relaxed text-ink-soft">
        <p>
          <strong className="text-ink">Last updated:</strong> 2026-12-04
        </p>

        <p>
          Hi, we&apos;re Clears. These terms explain how our service works. We
          tried to keep them short and plain. By booking or using Clears, you
          agree to them.
        </p>

        <p>
          &ldquo;Clears,&rdquo; &ldquo;we,&rdquo; and &ldquo;us&rdquo; mean
          Clears (currently operated by Ryan Betts as a sole proprietor), based
          in the Morrison/Littleton, Colorado area. &ldquo;You&rdquo; means the
          customer who books. &ldquo;Services&rdquo; means any work we do for
          you through clears.now. Right now that&apos;s snow clearing and
          shoveling; we may offer other property and labor services later, and
          these terms apply to those too unless we tell you otherwise.
        </p>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            1. Your account
          </h2>
          <p>
            You can sign in with Google or with a one-time email link. Your
            account shows your bookings, job status, receipts, and past clears,
            and lets you cancel or dispute a clear. Please give us accurate info
            (address, contact email) and keep your sign-in secure. You must be
            18+ and allowed to authorize work at the property.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            2. What we clear
          </h2>
          <p>
            We clear <strong className="text-ink">ground-level walking and
            driving surfaces</strong> included in the plan you booked, such as:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Driveways</li>
            <li>Sidewalks and walkways</li>
            <li>Front steps and stairs</li>
            <li>Ground-level patios and porch floors (if booked)</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            3. What we don&apos;t clear
          </h2>
          <p>
            We don&apos;t clear or handle anything elevated or that isn&apos;t a
            walking/driving surface, including:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Furniture, tables, chair tops, benches, grills</li>
            <li>Railings, ledges, planters, and flower pots</li>
            <li>Cars or other vehicles</li>
            <li>
              Roofs, gutters, awnings, or decks above ground level (unless
              separately booked)
            </li>
            <li>Decorations, lights, and yard art</li>
          </ul>
          <p>
            We won&apos;t move breakable items. If something is in the way,
            we&apos;ll work around it and that spot may be left uncleared.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            4. What we need from you
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-ink">Mark or remove hidden or fragile
              items</strong> before snow falls: hoses, low landscape lights,
              edging, sprinkler heads, decorations, cords, toys, and anything
              else that could hide under snow.
            </li>
            <li>
              <strong className="text-ink">Move vehicles</strong> out of areas
              you want cleared.
            </li>
            <li>
              <strong className="text-ink">Secure pets</strong> while we&apos;re
              working.
            </li>
            <li>
              <strong className="text-ink">Give safe access:</strong> unlocked
              gates, no aggressive animals, and a safe way to reach the work
              area.
            </li>
          </ul>
          <p>
            If we can&apos;t safely access the property, we may skip that visit.
            You won&apos;t be charged for a clear we didn&apos;t do.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            5. Property damage
          </h2>
          <p>
            We work carefully. Even so, snow hides things, and shovels and
            blowers can leave marks. We&apos;re{" "}
            <strong className="text-ink">not responsible</strong> for:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Damage to hidden or unmarked objects (see Section 4)</li>
            <li>Items left in the clearing area</li>
            <li>
              Damage that existed before our visit (cracks, loose pavers,
              chipped steps, etc.)
            </li>
            <li>
              Normal wear, like minor scuffs or scrapes on surfaces from shovels
              or blowers
            </li>
            <li>
              Effects of ice melt, if you choose it. Ice melt can affect
              concrete, pavers, plants, and lawns over time; if you&apos;d rather
              we skip it, just tell us in your account.
            </li>
          </ul>
          <p>
            <strong className="text-ink">If something gets damaged,</strong>{" "}
            report it within <strong className="text-ink">48 hours</strong> of
            the clear to{" "}
            <a
              className="text-accent hover:text-accent-deep"
              href="mailto:hello@clears.now"
            >
              hello@clears.now
            </a>
            , with photos. For damage hidden by snow, report it within 7 days
            after it becomes visible. Please give us a chance to see it before
            repairs are made. Where we&apos;re at fault, we&apos;ll repair it or
            cover the reasonable repair cost.
          </p>
          <p>
            <strong className="text-ink">Liability cap:</strong> To the extent
            the law allows, our total liability for any claim about a clear is
            limited to the amount you paid for that clear. This cap doesn&apos;t
            apply where the law doesn&apos;t allow it, such as for gross
            negligence or willful misconduct.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            6. Ice, refreeze, and slips
          </h2>
          <p>
            Clearing snow lowers slip risk but can&apos;t remove it. Melting,
            refreezing, blowing snow, and new snowfall can happen at any time
            after we leave. You remain responsible for the ongoing safety of
            your property, including salting or sanding between visits and
            warning visitors. To the extent the law allows, we&apos;re not
            liable for slips or falls from conditions that form after we&apos;ve
            completed a clear, or in areas you didn&apos;t book. Nothing here
            limits the rights of an injured person under the law.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            7. Scheduling and weather
          </h2>
          <p>
            We aim to clear on time, but timing is best effort. Big storms,
            unsafe roads or conditions, and high demand can delay us. When a
            clear is triggered (for example, a minimum snow depth) is defined by
            the plan you booked and shown in your account. If we&apos;ll be
            significantly late, we&apos;ll try to let you know.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            8. Payment
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Your card on file is charged{" "}
              <strong className="text-ink">after each completed clear</strong>,
              never before. Payments are processed by Stripe; we don&apos;t
              store your full card number.
            </li>
            <li>Receipts are in your account and emailed to you.</li>
            <li>
              If a payment fails, we&apos;ll let you know and may pause service
              until your card is updated. You can update your card anytime
              through the billing portal in your account.
            </li>
            <li>
              If we change prices, we&apos;ll give you notice before the new
              price applies, and you can cancel before then.
            </li>
          </ul>
          <p>
            Billing questions:{" "}
            <a
              className="text-accent hover:text-accent-deep"
              href="mailto:billing@clears.now"
            >
              billing@clears.now
            </a>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            9. Cancelling
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Cancel anytime with one tap in your account. No fees, no phone
              calls, no hoops.
            </li>
            <li>After you cancel, there are no further charges.</li>
            <li>Clears completed before you cancelled are still billable.</li>
          </ul>
          <p>
            We may also stop service (for example, for unsafe conditions,
            non-payment, or abuse of our crew). We&apos;ll tell you, and
            you&apos;ll only pay for clears already completed.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            10. Disputing a clear
          </h2>
          <p>
            Not happy with a clear? Use &ldquo;Dispute a clear&rdquo; in your
            account within <strong className="text-ink">48 hours</strong>.
            We&apos;ll review the completion photos and your details, then
            re-clear or refund as is fair.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            11. Photos
          </h2>
          <p>
            We may take photos of the work area before and/or after a clear,
            only as proof of completion and to resolve disputes. We won&apos;t
            share them publicly without your permission.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            12. Privacy
          </h2>
          <p>
            How we handle your info is covered in our{" "}
            <Link
              href="/privacy"
              className="text-accent hover:text-accent-deep"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            13. Changes to these terms
          </h2>
          <p>
            We may update these terms. If changes are significant, we&apos;ll
            notify you by email or in your account before they take effect.
            Continuing to use Clears after that means you accept the update; if
            you don&apos;t, you can cancel anytime.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            14. Governing law
          </h2>
          <p>
            These terms are governed by the laws of the State of Colorado. Any
            dispute will be handled in the courts of Jefferson County, Colorado,
            unless the law says otherwise. Nothing here limits rights you have
            under consumer protection law that can&apos;t be waived.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            15. Contact
          </h2>
          <p>
            Questions about anything here:{" "}
            <a
              className="text-accent hover:text-accent-deep"
              href="mailto:hello@clears.now"
            >
              <strong className="font-medium">hello@clears.now</strong>
            </a>
          </p>
          <p>
            Billing:{" "}
            <a
              className="text-accent hover:text-accent-deep"
              href="mailto:billing@clears.now"
            >
              <strong className="font-medium">billing@clears.now</strong>
            </a>
          </p>
        </section>
      </article>
    </PageShell>
  );
}
