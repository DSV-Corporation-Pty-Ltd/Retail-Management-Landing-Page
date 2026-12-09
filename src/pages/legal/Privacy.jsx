import { LegalHead, Ph, LAST_UPDATED } from './Shared.jsx'

const COLLECTED = [
  ['Account details', 'Name, email address, role, the shops you can access', 'To sign you in and control what you can see and do'],
  ['Business details', 'Business name, address, tax numbers (GST/ABN/VAT), shops, counters', 'To run the Service and print correct bills'],
  ['Customer and supplier details entered by a business', 'Names, phone numbers, email and postal addresses, amounts owed', 'So the business can bill, collect dues and keep records'],
  ['Sales and purchase records', 'Bills, payments, quotations, orders, returns, stock, expenses', 'This is the core of the Service'],
  ['Payment details for your plan', 'Processed by Razorpay or Stripe. We never see or store full card numbers', 'To charge for your plan'],
  ['Photos and files you choose', 'Product photos, Excel files you import', 'To show products and import data'],
  ['Device information', 'A push-notification token from Firebase, app version, device language', "To send notifications you've turned on and keep the app working"],
]

export default function Privacy() {
  return (
    <main className="legal">
      <LegalHead title="Privacy Policy" current="/privacy" />

      <section className="legal__section">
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
    </main>
  )
}
