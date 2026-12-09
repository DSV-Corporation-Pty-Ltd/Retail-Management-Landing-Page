import { Link } from '../router.jsx'

/*
 * One legal page with three anchored sections, as the Play Console needs:
 *   /legal#privacy          — Privacy Policy
 *   /legal#terms            — Terms & Conditions
 *   /legal#delete-account   — Account & data deletion
 * Values still to be decided render as highlighted [placeholders].
 */

function Ph({ children }) {
  return <mark className="ph">[{children}]</mark>
}

const LAST_UPDATED = '9 December 2026'

const COLLECTED = [
  ['Account details', 'Name, email address, role, the shops you can access', 'To sign you in and control what you can see and do'],
  ['Business details', 'Business name, address, tax numbers (GST/ABN/VAT), shops, counters', 'To run the Service and print correct bills'],
  ['Customer and supplier details entered by a business', 'Names, phone numbers, email and postal addresses, amounts owed', 'So the business can bill, collect dues and keep records'],
  ['Sales and purchase records', 'Bills, payments, quotations, orders, returns, stock, expenses', 'This is the core of the Service'],
  ['Payment details for your plan', 'Processed by Razorpay or Stripe. We never see or store full card numbers', 'To charge for your plan'],
  ['Photos and files you choose', 'Product photos, Excel files you import', 'To show products and import data'],
  ['Device information', 'A push-notification token from Firebase, app version, device language', "To send notifications you've turned on and keep the app working"],
]

export default function Legal() {
  return (
    <main className="legal">
      <div className="legal__head">
        <h1>Legal</h1>
        <p>
          The policies for the <strong>DSV Corp Retail</strong> website and mobile app,
          provided by DSV Corporation Pty Ltd.
        </p>
        <nav className="legal__chips" aria-label="Legal sections">
          <Link to="/legal#privacy">Privacy Policy</Link>
          <Link to="/legal#terms">Terms &amp; Conditions</Link>
          <Link to="/legal#delete-account">Delete account</Link>
        </nav>
      </div>

      {/* ================= Privacy ================= */}
      <section id="privacy" className="legal__section">
        <h2>Privacy Policy</h2>
        <p className="legal__updated">Last updated: {LAST_UPDATED}</p>

        <p>
          This policy explains how DSV Corporation Pty Ltd (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;) collects, uses and protects information when you use the{' '}
          <strong>DSV Corp Retail</strong> website and mobile app (together, &ldquo;the
          Service&rdquo;). DSV Corporation Pty Ltd is registered in Australia, ABN{' '}
          <Ph>ABN</Ph>.
        </p>

        <h3>Who this applies to</h3>
        <ul>
          <li>
            <strong>Account users:</strong> business owners and the staff they invite.
          </li>
          <li>
            <strong>Your customers and suppliers:</strong> people whose details a
            business enters into the Service. For this information the business is
            responsible for it, and we store and process it on the business&rsquo;s
            behalf.
          </li>
        </ul>

        <h3>What we collect</h3>
        <div className="legal__tablewrap">
          <table>
            <thead>
              <tr>
                <th>Information</th>
                <th>Examples</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              {COLLECTED.map((row) => (
                <tr key={row[0]}>
                  <td>{row[0]}</td>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          <strong>We do not collect:</strong> your location, contacts, call logs or SMS.
          We don&rsquo;t track you across other apps or websites, and the app has no
          advertising.
        </p>

        <h3>Camera</h3>
        <p>
          The camera is used only to scan barcodes and serial numbers, and only when you
          tap the scan button. Images from the camera are not saved or sent to us.
        </p>

        <h3>Offline bills</h3>
        <p>
          If the internet drops, bills are kept on the phone and sent to our servers when
          it comes back. Once they&rsquo;ve been sent, they&rsquo;re removed from the
          phone.
        </p>

        <h3>How we use information</h3>
        <ul>
          <li>to provide, run and improve the Service</li>
          <li>to sign you in and keep accounts secure</li>
          <li>to send notifications and service messages, such as planned maintenance</li>
          <li>to charge for your plan and send invoices</li>
          <li>to meet legal and tax obligations</li>
        </ul>
        <p>
          We <strong>never sell</strong> personal information, and we don&rsquo;t use it
          for advertising.
        </p>

        <h3>Who we share it with</h3>
        <p>
          We share information only with service providers that help us run the Service:
        </p>
        <ul>
          <li>
            <strong>Zoho (Zoho Catalyst):</strong> hosting, database and sign-in
          </li>
          <li>
            <strong>Google Firebase:</strong> push notifications
          </li>
          <li>
            <strong>Razorpay / Stripe:</strong> plan payments
          </li>
          <li>
            <strong>
              <Ph>Email provider, if any</Ph>:
            </strong>{' '}
            sending emails
          </li>
        </ul>
        <p>
          We may also share information when the law requires it, or to protect the
          rights and safety of our users.
        </p>

        <h3>Where data is stored</h3>
        <p>
          Data is stored on Zoho&rsquo;s servers in <Ph>REGION</Ph>. Some providers may
          process data in other countries. Where they do, they protect it in line with
          applicable law.
        </p>

        <h3>Security</h3>
        <p>
          All data is sent over encrypted connections (HTTPS). Access inside a business
          is controlled by roles and permissions, and sign-in is handled by Zoho.
        </p>

        <h3>How long we keep data</h3>
        <p>
          We keep data while the business account is active. When an account is deleted,
          we delete its data within <strong>30 days</strong>. The only exception is
          records we must keep by law, such as tax invoices, which we keep for the period
          the law requires (in Australia, generally 5 years) and then delete.
        </p>

        <h3>Your rights</h3>
        <p>
          You can ask to see, correct, download or delete your personal information.
          Email us at <Ph>SUPPORT EMAIL</Ph>. We reply within 30 days. If you&rsquo;re a
          customer of a business that uses our Service, please contact that business
          first.
        </p>
        <p>
          We handle personal information in line with the Australian Privacy Act 1988 and
          the Australian Privacy Principles. We also follow the privacy laws of the
          countries where our users are based, such as India&rsquo;s Digital Personal
          Data Protection Act 2023 and the GDPR.
        </p>

        <h3>Children</h3>
        <p>
          The Service is meant for businesses and is not intended for children under 13.
        </p>

        <h3>Changes</h3>
        <p>
          If we change this policy, we&rsquo;ll update the date at the top. If the
          changes are important, we&rsquo;ll also notify users in the app or by email.
        </p>

        <h3>Contact</h3>
        <p>
          DSV Corporation Pty Ltd
          <br />
          <Ph>ADDRESS</Ph>
          <br />
          Email: <Ph>SUPPORT EMAIL</Ph>
        </p>
      </section>

      {/* ================= Terms ================= */}
      <section id="terms" className="legal__section">
        <h2>Terms &amp; Conditions</h2>
        <p className="legal__updated">Last updated: {LAST_UPDATED}</p>

        <p>
          These terms apply to your use of the <strong>DSV Corp Retail</strong> website
          and app (&ldquo;the Service&rdquo;), provided by DSV Corporation Pty Ltd
          (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By using the Service, you agree to them.
        </p>

        <ol className="legal__terms">
          <li>
            <strong>Accounts.</strong> You must give accurate information and keep your
            sign-in details safe. The business owner is responsible for the people they
            invite and the access they give them.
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
            details. We use it only as our Privacy Policy describes.
          </li>
          <li>
            <strong>Acceptable use.</strong> Don&rsquo;t use the Service for anything
            illegal, don&rsquo;t try to break into it or disrupt it, and don&rsquo;t
            resell it without our written permission.
          </li>
          <li>
            <strong>Tax and records.</strong> The Service helps you keep records and
            prepare tax returns (GST/VAT). You&rsquo;re responsible for checking them and
            for what you file.
          </li>
          <li>
            <strong>Availability.</strong> We work to keep the Service running, but it
            may sometimes be unavailable, for example during planned maintenance, which
            we announce in advance. You can keep billing offline in the app.
          </li>
          <li>
            <strong>Changes to the Service.</strong> We may add, change or remove
            features. If we make important changes to these terms, we&rsquo;ll let you
            know.
          </li>
          <li>
            <strong>Ending.</strong> You can close your account at any time (see
            &ldquo;Delete your account&rdquo; below). We may suspend accounts that break
            these terms.
          </li>
          <li>
            <strong>Liability.</strong> To the extent the law allows, the Service is
            provided &ldquo;as is&rdquo;, and we&rsquo;re not liable for indirect losses
            such as lost profits. Nothing in these terms limits your rights under the
            Australian Consumer Law.
          </li>
          <li>
            <strong>Governing law.</strong> These terms are governed by the laws of{' '}
            <Ph>STATE</Ph>, Australia.
          </li>
          <li>
            <strong>Contact:</strong> <Ph>SUPPORT EMAIL</Ph>
          </li>
        </ol>
      </section>

      {/* ================= Delete account ================= */}
      <section id="delete-account" className="legal__section">
        <h2>Delete your account and data</h2>
        <p className="legal__updated">DSV Corp Retail</p>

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
