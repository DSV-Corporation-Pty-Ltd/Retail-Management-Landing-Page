import { LegalPage, LAST_UPDATED, SUPPORT_EMAIL, COMPANY_ADDRESS } from './Shared.jsx'

export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro={"The agreement between your business and DSV Corporation Pty Ltd for the use of DSV Corp Retail."}
      meta={"Last updated: " + LAST_UPDATED}
      current="/terms"
    >

      <section className="legal__section">

        <p>
          These terms apply to your use of the <strong>DSV Corp Retail</strong> website
          and app (&ldquo;the Service&rdquo;), provided by DSV Corporation Pty Ltd
          (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By using the Service, you agree to them.
        </p>

        <ol className="legal__terms">
          <li>
            <strong>Accounts.</strong> You must give accurate information and keep your
            sign-in details safe. The business owner is responsible for the people they
            invite and the access they give them. If you think an account has been
            misused, tell us straight away.
          </li>
          <li>
            <strong>Plans and payment.</strong> Paid plans are billed in advance through
            Razorpay or Stripe. Plans renew automatically until you cancel them. If you
            cancel, your plan stays active until the end of the period you&rsquo;ve paid
            for. Except where the law requires otherwise, payments are not refunded.
          </li>
          <li>
            <strong>Your data.</strong> Data you enter belongs to you, and you&rsquo;re
            responsible for having the right to enter it, including your customers&rsquo;
            details. We use it only as our Privacy Policy describes. Before you close
            your account, you can export your data where the Service offers an export.
          </li>
          <li>
            <strong>Acceptable use.</strong> Don&rsquo;t use the Service for anything
            illegal, don&rsquo;t try to break into it or disrupt it, and don&rsquo;t
            resell it without our written permission.
          </li>
          <li>
            <strong>Tax and records.</strong> The Service helps you keep records and
            prepare tax returns and e-invoices (GST/VAT). It is not tax or legal advice.
            You&rsquo;re responsible for checking your records and for what you file.
          </li>
          <li>
            <strong>Gift cards, loyalty and store credit.</strong> These are offered by
            your business to its customers. The business is responsible for their terms
            and for honouring them.
          </li>
          <li>
            <strong>Availability.</strong> We work to keep the Service running, but it
            may sometimes be unavailable, for example during planned maintenance, which
            we announce in advance. You can keep billing offline in the app.
          </li>
          <li>
            <strong>Changes to the Service.</strong> We may add, change or remove
            features, as long as the main features of your plan stay. If we make
            important changes to these terms, we&rsquo;ll let you know in advance.
          </li>
          <li>
            <strong>Ending.</strong> You can close your account at any time (see
            &ldquo;Delete your account and data&rdquo;). We may suspend accounts that
            break these terms.
          </li>
          <li>
            <strong>Liability.</strong> To the extent the law allows, the Service is
            provided &ldquo;as is&rdquo;, and we&rsquo;re not liable for indirect losses
            such as lost profits. Nothing in these terms limits your rights under the
            Australian Consumer Law.
          </li>
          <li>
            <strong>Governing law.</strong> These terms are governed by the laws of
            Victoria, Australia, and the courts of Victoria have jurisdiction.
          </li>
          <li>
            <strong>Contact:</strong> DSV Corporation Pty Ltd, {COMPANY_ADDRESS} ·{' '}
            <a href={'mailto:' + SUPPORT_EMAIL}>{SUPPORT_EMAIL}</a>
          </li>
        </ol>
      </section>
    </LegalPage>
  )
}
