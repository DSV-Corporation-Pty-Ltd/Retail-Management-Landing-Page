import { Link } from '../../router.jsx'
import { LegalPage, LAST_UPDATED, SUPPORT_EMAIL, COMPANY_ADDRESS } from './Shared.jsx'

const PUBLISHER = [
  ['App name', 'DSV Corp Retail'],
  ['Package name', 'com.dsvcorporationptyltd.rms'],
  ['Platforms', 'Android and iOS (phone and tablet), and the website'],
  ['Distributed through', 'Google Play and the Apple App Store'],
  ['Publisher', 'DSV Corporation Pty Ltd ("DSV Corp", "we", "us")'],
  ['Address', COMPANY_ADDRESS],
  ['Contact', SUPPORT_EMAIL],
]

const PERMISSIONS = [
  ['Internet', 'Sign in and sync your records', 'While the app is open'],
  ['Notifications', 'Send alerts you have turned on, such as low stock or maintenance notices. The app always asks for your permission first.', 'Only if you allow it'],
  ['Camera', 'Scan barcodes and serial numbers, and take product photos when you choose to. Scan images are not saved or sent; a product photo is kept only when you add it to the product.', 'Only when you tap scan or take a photo'],
  ['Photos / file picker', 'Add a product photo or import an Excel file. Only the item you pick is used.', 'Only when you choose one'],
]

const PROVIDERS = [
  ['Zoho (Zoho Catalyst)', 'Hosting, database, sign-in and sending emails'],
  ['Google Firebase', 'Push notifications'],
  ['Razorpay / Stripe', 'Plan payments'],
]

function Email() {
  return <a href={'mailto:' + SUPPORT_EMAIL}>{SUPPORT_EMAIL}</a>
}

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={"What the DSV Corp Retail app and website do with personal information \u2014 what we collect, why, who receives it, how long we keep it, and the rights you have."}
      meta={"Last updated: " + LAST_UPDATED + " \u00b7 Version 1.0"}
      current="/privacy"
    >

      <section className="legal__section">

        <p>
          This policy explains, plainly, what personal information the{' '}
          <strong>DSV Corp Retail</strong> app and website handle, why, who receives it,
          how long we keep it and what rights you have. If you do not agree with this
          policy, please do not use the Service.
        </p>

        <h3>At a glance</h3>
        <p>
          <strong>What we do</strong>
        </p>
        <ul>
          <li>
            Store the business records you and your team enter: bills, stock, customers,
            suppliers, purchases and expenses.
          </li>
          <li>Sign you in and host your data with Zoho Catalyst (Zoho&rsquo;s India data centre).</li>
          <li>Encrypt all data in transit (HTTPS).</li>
          <li>
            Keep an activity log of who changed what, so owners can see changes in their
            business.
          </li>
          <li>
            Keep bills on your phone when the internet drops, and send them as soon as it
            is back.
          </li>
        </ul>
        <p>
          <strong>What we never do</strong>
        </p>
        <ul>
          <li>Sell or rent personal information.</li>
          <li>Show ads, use an advertising ID or track you across other apps or websites.</li>
          <li>Include analytics, crash-reporting or social-media tools in the app.</li>
          <li>Access your location, contacts, microphone, SMS or call log.</li>
          <li>
            Use the camera for anything except scanning and the product photos you choose
            to take, and only when you open it.
          </li>
        </ul>
        <p>This summary is for convenience. The full text below governs.</p>

        <h3>The app and its publisher</h3>
        <div className="legal__tablewrap">
          <table>
            <tbody>
              {PUBLISHER.map((row) => (
                <tr key={row[0]}>
                  <td>
                    <strong>{row[0]}</strong>
                  </td>
                  <td>{row[1]}</td>
                </tr>
              ))}
              <tr>
                <td>
                  <strong>Account and data deletion</strong>
                </td>
                <td>
                  <Link to="/delete-account">Delete your account and data</Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>1. DSV Corp Retail in one minute</h3>
        <p>
          DSV Corp Retail is point-of-sale and shop management software for retail
          businesses. A business sets up its account and invites its own staff, giving
          each person a role and the shops they can access. There is no consumer sign-up,
          no advertising and no data-broker relationship. We are paid by the businesses
          that subscribe to our plans, not by selling data.
        </p>

        <h3>2. Who is responsible for your data</h3>
        <p>Responsibility is split, depending on the data:</p>
        <div className="legal__tablewrap">
          <table>
            <thead>
              <tr>
                <th>Data</th>
                <th>Who is responsible</th>
                <th>Our role</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  Records a business keeps about its own customers, suppliers, sales,
                  stock and staff
                </td>
                <td>
                  <strong>The business</strong>
                </td>
                <td>
                  We store and process it only on the business&rsquo;s behalf and only to
                  run the Service
                </td>
              </tr>
              <tr>
                <td>
                  Your user account, sign-in, the activity log, support emails and
                  technical server data
                </td>
                <td>
                  <strong>DSV Corporation Pty Ltd</strong>
                </td>
                <td>We are responsible for it</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <strong>Where to send a request:</strong> if it concerns records kept by a shop
          (for example, you are one of its customers), contact that shop first. For
          anything about your own account, sign-in or this policy, email <Email />.
        </p>

        <h3>3. What information we process</h3>
        <p>
          <strong>3.1 Account (all users)</strong>
        </p>
        <ul>
          <li>Name, email address, role, permissions and the shops you can access</li>
          <li>Your business, its plan and when the plan renews</li>
          <li>
            Sign-in and sessions, handled by Zoho Catalyst. We never see or store your
            password.
          </li>
          <li>Settings such as language and appearance, stored on your device only</li>
        </ul>
        <p>
          <strong>3.2 Business details</strong>
        </p>
        <ul>
          <li>
            Business name, address and tax numbers (GST, ABN, VAT), shops, warehouses and
            counters
          </li>
        </ul>
        <p>
          <strong>3.3 Customers and suppliers (entered by a business)</strong>
        </p>
        <ul>
          <li>Names, phone numbers, email and postal addresses, tax numbers</li>
          <li>Amounts owed (dues), store credit, loyalty points and gift cards</li>
        </ul>
        <p>
          <strong>3.4 Sales, stock and money</strong>
        </p>
        <ul>
          <li>Bills, payments, returns, credit notes, quotations, orders and held bills</li>
          <li>
            Products, prices, stock levels, batches, serial numbers, stock counts and
            transfers
          </li>
          <li>Purchase orders, supplier bills, supplier payments and expenses</li>
          <li>Shifts and cash at the counter</li>
          <li>Reports generated from all of the above</li>
        </ul>
        <p>
          <strong>3.5 Plan payments</strong>
        </p>
        <ul>
          <li>
            When a business pays for its plan, the payment is processed by Razorpay
            (India) or Stripe (elsewhere). We never see or store full card numbers.
          </li>
        </ul>
        <p>
          <strong>3.6 Photos and files</strong>
        </p>
        <ul>
          <li>Product photos you choose from your gallery or take with the camera</li>
          <li>Excel files you import: the file is read on your phone and only the rows are sent</li>
          <li>
            For Malaysia e-invoicing: the business&rsquo;s digital certificate, which is
            stored securely and used only to sign e-invoices
          </li>
        </ul>
        <p>
          <strong>3.7 Activity log</strong>
        </p>
        <ul>
          <li>
            Who created, changed or deleted records such as bills and products, and when
          </li>
        </ul>
        <p>
          <strong>3.8 Device information</strong>
        </p>
        <ul>
          <li>
            An installation ID, a push-notification token from Google Firebase, the app
            version and platform (Android or iOS). These are sent only when notifications
            are turned on, and are used only to deliver them.
          </li>
        </ul>
        <p>
          <strong>3.9 What we deliberately do not collect</strong>
        </p>
        <ul>
          <li>No location</li>
          <li>No contacts, calendar, microphone, SMS or call log</li>
          <li>No advertising ID and no tracking across apps or websites</li>
          <li>No analytics, attribution, advertising or crash-reporting tools in the app</li>
          <li>No biometric or health data</li>
          <li>No data about children</li>
        </ul>

        <h3>4. Permissions the app asks for, and why</h3>
        <div className="legal__tablewrap">
          <table>
            <thead>
              <tr>
                <th>Permission</th>
                <th>Why</th>
                <th>When</th>
              </tr>
            </thead>
            <tbody>
              {PERMISSIONS.map((row) => (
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
          You can decline any permission or change it later in your phone&rsquo;s
          settings. Declining only turns off the feature that needs it.
        </p>

        <h3>5. How we use information</h3>
        <ul>
          <li>To provide, run and improve the Service</li>
          <li>To sign you in and keep accounts secure</li>
          <li>To send notifications and service messages, such as planned maintenance</li>
          <li>To charge for plans and send plan invoices</li>
          <li>To meet legal and tax obligations</li>
        </ul>
        <p>
          We <strong>never sell</strong> personal information, and we don&rsquo;t use it
          for advertising or to train AI models.
        </p>

        <h3>6. Who we share it with</h3>
        <p>
          We share information only with service providers that help us run the Service,
          and they may use it only for that:
        </p>
        <div className="legal__tablewrap">
          <table>
            <thead>
              <tr>
                <th>Provider</th>
                <th>What for</th>
              </tr>
            </thead>
            <tbody>
              {PROVIDERS.map((row) => (
                <tr key={row[0]}>
                  <td>{row[0]}</td>
                  <td>{row[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Information may also go:</p>
        <ul>
          <li>
            <strong>To your business:</strong> people in the business see what their role
            allows.
          </li>
          <li>
            <strong>To tax authorities, when the business chooses:</strong> for example,
            e-invoices sent to MyInvois (Malaysia).
          </li>
          <li>
            <strong>Where the law requires it</strong>, or to protect the rights and
            safety of our users.
          </li>
          <li>
            <strong>To professional advisers, or to a buyer if the business is sold</strong>,
            under confidentiality.
          </li>
        </ul>

        <h3>7. Where data is stored</h3>
        <p>
          Data is stored by Zoho Catalyst in Zoho&rsquo;s <strong>India</strong> data
          centre. DSV Corporation Pty Ltd is based in Australia, so a small number of
          authorised staff may access data from Australia for support and maintenance.
          Where data is transferred between countries, we protect it in line with
          applicable law.
        </p>

        <h3>8. Security</h3>
        <ul>
          <li>All data is sent over encrypted connections (HTTPS).</li>
          <li>
            Each business&rsquo;s data is kept separate. Inside a business, access is
            controlled by roles and permissions.
          </li>
          <li>Sign-in is handled by Zoho, and we never store passwords.</li>
          <li>The activity log records changes to important records.</li>
        </ul>
        <p>
          No system is perfectly secure. If a data breach affects you, we will tell you,
          and the authorities, where the law requires it.
        </p>

        <h3>9. How long we keep data</h3>
        <ul>
          <li>While the business account is active, we keep its data.</li>
          <li>
            When an account is deleted, its data is deleted within <strong>30 days</strong>.
          </li>
          <li>
            Records we must keep by law, such as tax invoices for plan payments, are kept
            for the period the law requires (in Australia, generally 5 years) and then
            deleted.
          </li>
        </ul>

        <h3>10. Your rights</h3>
        <p>
          You can ask to see, correct, download or delete your personal information, or
          object to how we use it. Email <Email />. We reply within 30 days and may need
          to confirm your identity first. Never send us your password.
        </p>
        <p>
          We handle personal information in line with the Australian Privacy Act 1988 and
          the Australian Privacy Principles. We also follow the privacy laws of the
          countries our users are in, such as India&rsquo;s Digital Personal Data
          Protection Act 2023 and the GDPR. You can complain to the Office of the
          Australian Information Commissioner (oaic.gov.au) or to the privacy authority
          in your own country.
        </p>

        <h3>11. Storage on your device</h3>
        <p>The app keeps only what it needs on your phone:</p>
        <ul>
          <li>your sign-in session</li>
          <li>language and appearance</li>
          <li>bills made while offline, until they are sent</li>
          <li>your chosen shop and counter</li>
        </ul>
        <p>
          Uninstalling the app removes this, but it does <strong>not</strong> delete your
          account.
        </p>

        <h3>12. Deleting your account</h3>
        <p>
          See <Link to="/delete-account">Delete your account and data</Link>, or email{' '}
          <Email />.
        </p>

        <h3>13. Children</h3>
        <p>
          The Service is for businesses and their staff, and is not directed at children.
          We do not knowingly collect information from children under 13. If you believe
          a child&rsquo;s information has reached us, email <Email /> and we will delete
          it.
        </p>

        <h3>14. Changes to this policy</h3>
        <p>
          If we change this policy, we&rsquo;ll update the date and version at the top.
          If the changes are important, we&rsquo;ll also notify users in the app or by
          email.
        </p>

        <h3>15. Contact</h3>
        <p>
          DSV Corporation Pty Ltd
          <br />
          {COMPANY_ADDRESS}
          <br />
          Email: <Email />
        </p>
      </section>
    </LegalPage>
  )
}
