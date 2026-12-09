import { LegalHead, Ph } from './Shared.jsx'

export default function DeleteAccount() {
  return (
    <main className="legal">
      <LegalHead title="Delete your account and data" current="/delete-account" />

      <section className="legal__section">
        <p>
          This explains how to delete your <strong>DSV Corp Retail</strong> account and
          data. The app and website are provided by DSV Corporation Pty Ltd.
        </p>

        <h3>How to ask</h3>
        <p>
          Email <Ph>SUPPORT EMAIL</Ph> with the subject{' '}
          <strong>&ldquo;Delete my account&rdquo;</strong>. Send it from the email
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
        <p>We may ask you to confirm the request before we delete anything.</p>

        <h3>What gets deleted</h3>
        <ul>
          <li>
            <strong>Your user account:</strong> your name, email, sign-in and access, and
            the device&rsquo;s notification token.
          </li>
          <li>
            <strong>The whole business:</strong> in addition, all shops, products, stock,
            customers, suppliers, bills, payments, reports and uploaded photos.
          </li>
        </ul>

        <h3>What we keep, and for how long</h3>
        <ul>
          <li>
            <strong>Tax invoices for your plan payments:</strong> kept for the period tax
            law requires (generally 5 years in Australia), then deleted.
          </li>
          <li>
            <strong>Backups:</strong> removed automatically within 30 days.
          </li>
        </ul>

        <h3>Timing</h3>
        <p>
          We confirm your request within 7 days and complete the deletion within{' '}
          <strong>30 days</strong>.
        </p>

        <h3>Only want to delete some data?</h3>
        <p>
          You can delete individual records, such as customers, products or held bills,
          in the app or on the website at any time. You can also email us to ask for
          specific data to be removed without closing your account.
        </p>
      </section>
    </main>
  )
}
