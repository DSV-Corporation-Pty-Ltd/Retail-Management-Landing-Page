import { LegalPage, SUPPORT_EMAIL } from './Shared.jsx'

function Email() {
  return <a href={'mailto:' + SUPPORT_EMAIL}>{SUPPORT_EMAIL}</a>
}

export default function DeleteAccount() {
  return (
    <LegalPage
      title="Delete your account and data"
      intro={"How to close a DSV Corp Retail account, what is removed, and what we have to keep."}
      meta={"Last updated: " + LAST_UPDATED}
      current="/delete-account"
    >

      <section className="legal__section">
        <p>
          This explains how to delete your <strong>DSV Corp Retail</strong> account and
          data. The app and website are provided by DSV Corporation Pty Ltd.
        </p>

        <h3>If your business gave you your account</h3>
        <p>
          Your business controls staff accounts. Ask the owner or an administrator to
          remove you. They can do this in <strong>Settings → People</strong>.
        </p>

        <h3>Ask us directly</h3>
        <p>
          This also applies if you are the owner, or if your business no longer exists or
          won&rsquo;t act.
        </p>
        <p>
          Email <Email /> with the subject{' '}
          <strong>&ldquo;Account deletion request&rdquo;</strong>. Send it from the email
          address you sign in with, and include:
        </p>
        <ul>
          <li>your name</li>
          <li>your business name</li>
          <li>
            whether you want to delete <strong>your own user account</strong> or{' '}
            <strong>the whole business</strong>. Only the business owner can ask for the
            whole business to be deleted.
          </li>
        </ul>
        <p>
          We confirm your request within <strong>5 working days</strong> and complete it
          within <strong>30 days</strong>. We may ask you to confirm your identity first.
        </p>

        <h3>What gets deleted</h3>
        <ul>
          <li>
            <strong>Your user account:</strong> your name, email, sign-in and access, and
            your device&rsquo;s notification token.
          </li>
          <li>
            <strong>The whole business:</strong> in addition, all shops, products, stock,
            customers, suppliers, bills, payments, gift cards, loyalty points, reports,
            photos and the e-invoicing certificate.
          </li>
        </ul>

        <h3>What we keep, and for how long</h3>
        <ul>
          <li>
            <strong>Tax invoices for plan payments:</strong> kept for the period tax law
            requires (generally 5 years in Australia), then deleted.
          </li>
          <li>
            <strong>Backups:</strong> removed automatically within 30 days.
          </li>
        </ul>

        <h3>Only want to delete some data?</h3>
        <p>
          You can delete individual records, such as customers, products or held bills,
          in the app or on the website at any time. You can also email us to ask for
          specific data to be removed without closing your account.
        </p>

        <h3>Uninstalling the app</h3>
        <p>
          Uninstalling removes the app&rsquo;s data from your phone, but it does{' '}
          <strong>not</strong> delete your account. Use the steps above for that.
        </p>
      </section>
    </LegalPage>
  )
}
