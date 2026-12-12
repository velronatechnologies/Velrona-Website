import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-24 pb-16 px-6 lg:px-16">
                <div className="container mx-auto max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        {/* Header */}
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                            Privacy Policy
                        </h1>
                        <p className="text-sm text-muted-foreground mb-12">
                            Last updated on December 12, 2026.
                        </p>

                        {/* Introduction */}
                        <div className="prose prose-slate max-w-none mb-8">
                            <p className="text-base lg:text-lg text-foreground leading-relaxed mb-6">
                                Velrona Technologies Private Limited ("Velrona", "we", "our", or "us") respects your
                                privacy and is committed to protecting your personal information. This Privacy Policy
                                explains how we collect, use, store, disclose, and protect your information when you
                                access or use our websites, applications, platforms, or services ("Services").
                            </p>
                            <p className="text-base lg:text-lg text-foreground leading-relaxed mb-12">
                                Please read this Privacy Policy carefully to understand our practices regarding your
                                personal information.
                            </p>
                        </div>

                        {/* Sections */}
                        <div className="space-y-10">
                            {/* Section 1 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    1. Scope of Privacy Policy
                                </h2>
                                <p className="text-base lg:text-lg text-foreground leading-relaxed mb-4">
                                    This Privacy Policy applies to Services offered by Velrona Technologies Private
                                    Limited and its group companies, including:
                                </p>
                                <ul className="list-disc pl-6 space-y-2 text-base lg:text-lg text-foreground">
                                    <li><strong>Onekit Inc</strong> – A creative marketing agency delivering branding, advertising, and digital marketing solutions.</li>
                                    <li><strong>Ticpin</strong> – A ticketing platform for events, dining, and turf bookings.</li>
                                    <li><strong>Ofran</strong> – Provides legal services for businesses.</li>
                                    <li><strong>Caury Farms</strong> – Produces products and manages coconut farms.</li>
                                    <li><strong>Baky</strong> – Brings you handcrafted desserts made with care, using quality ingredients and baked to perfection.</li>
                                    <li><strong>Paddl</strong> – Offers premium pickleball courts designed for every skill level, with well-maintained and high-quality spaces.</li>
                                </ul>
                                <p className="text-base lg:text-lg text-foreground leading-relaxed mt-4">
                                    Certain Services may have additional privacy notices specific to their business operations.
                                </p>
                            </section>

                            {/* Section 2 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    2. Information We Collect
                                </h2>
                                <p className="text-base lg:text-lg text-foreground leading-relaxed mb-6">
                                    Depending on the Services you use, we may collect the following categories of information:
                                </p>

                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-lg lg:text-xl font-semibold text-foreground mb-3">
                                            2.1 Personal Information
                                        </h3>
                                        <ul className="list-disc pl-6 space-y-2 text-base lg:text-lg text-foreground">
                                            <li>Full name;</li>
                                            <li>Email address;</li>
                                            <li>Mobile number;</li>
                                            <li>Billing and delivery address;</li>
                                            <li>Date of birth, where required;</li>
                                            <li>Account credentials;</li>
                                            <li>Business or organisation details;</li>
                                            <li>Identification documents, where necessary and legally permitted.</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3 className="text-lg lg:text-xl font-semibold text-foreground mb-3">
                                            2.2 Transaction and Booking Information
                                        </h3>
                                        <ul className="list-disc pl-6 space-y-2 text-base lg:text-lg text-foreground">
                                            <li>Order and purchase history;</li>
                                            <li>Event tickets and booking details;</li>
                                            <li>Dining, turf, and court reservation details;</li>
                                            <li>Payment method and transaction references;</li>
                                            <li>Billing and invoice information;</li>
                                            <li>Refund and cancellation details.</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3 className="text-lg lg:text-xl font-semibold text-foreground mb-3">
                                            2.3 Technical Information
                                        </h3>
                                        <ul className="list-disc pl-6 space-y-2 text-base lg:text-lg text-foreground">
                                            <li>IP address;</li>
                                            <li>Device type and operating system;</li>
                                            <li>Browser type and version;</li>
                                            <li>Website and application usage information;</li>
                                            <li>Device identifiers;</li>
                                            <li>Cookies and similar tracking technologies;</li>
                                            <li>Approximate or precise location information, where necessary and with appropriate permission.</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3 className="text-lg lg:text-xl font-semibold text-foreground mb-3">
                                            2.4 Communication Information
                                        </h3>
                                        <ul className="list-disc pl-6 space-y-2 text-base lg:text-lg text-foreground">
                                            <li>Customer support enquiries;</li>
                                            <li>Feedback and reviews;</li>
                                            <li>Communications through email, telephone, or other channels;</li>
                                            <li>Documents and information voluntarily submitted to us.</li>
                                        </ul>
                                    </div>
                                </div>
                            </section>

                            {/* Section 3 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    3. How We Collect Information
                                </h2>
                                <p className="text-base lg:text-lg text-foreground leading-relaxed mb-4">
                                    We may collect information through:
                                </p>
                                <ul className="list-disc pl-6 space-y-2 text-base lg:text-lg text-foreground">
                                    <li>Account registration and profile creation;</li>
                                    <li>Purchases, reservations, and online bookings;</li>
                                    <li>Website and application interactions;</li>
                                    <li>Contact forms and customer support requests;</li>
                                    <li>Cookies and analytics technologies;</li>
                                    <li>Authorised third-party integrations;</li>
                                    <li>Business partners and service providers, where permitted by law.</li>
                                </ul>
                            </section>

                            {/* Section 4 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    4. How We Use Your Information
                                </h2>
                                <p className="text-base lg:text-lg text-foreground leading-relaxed mb-4">
                                    Velrona and its group companies may use your information for the following purposes:
                                </p>
                                <ul className="list-disc pl-6 space-y-2 text-base lg:text-lg text-foreground">
                                    <li>Providing, operating, and maintaining our Services;</li>
                                    <li>Creating and managing user accounts;</li>
                                    <li>Processing payments, orders, and bookings;</li>
                                    <li>Delivering products and services;</li>
                                    <li>Sending booking confirmations, invoices, and transaction updates;</li>
                                    <li>Providing customer support;</li>
                                    <li>Improving website and application functionality;</li>
                                    <li>Personalising user experiences, where permitted;</li>
                                    <li>Sending promotional offers and marketing communications with appropriate consent;</li>
                                    <li>Detecting and preventing fraud, unauthorised access, and security threats;</li>
                                    <li>Resolving complaints and disputes;</li>
                                    <li>Complying with applicable legal, regulatory, and contractual obligations.</li>
                                </ul>
                                <p className="text-base lg:text-lg text-foreground leading-relaxed mt-4">
                                    We process personal information with your consent where required or where processing
                                    is otherwise permitted under applicable law.
                                </p>
                            </section>

                            {/* Section 5 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    5. Sharing and Disclosure of Information
                                </h2>
                                <p className="text-base lg:text-lg text-foreground leading-relaxed mb-6">
                                    We may share personal information only where necessary for the purposes described in
                                    this Privacy Policy.
                                </p>

                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-lg lg:text-xl font-semibold text-foreground mb-3">
                                            5.1 Group Companies
                                        </h3>
                                        <p className="text-base lg:text-lg text-foreground leading-relaxed mb-3">
                                            Information may be shared with relevant Velrona group companies to provide
                                            requested Services, manage transactions, offer customer support, and fulfil
                                            legitimate business and legal requirements.
                                        </p>
                                        <p className="text-base lg:text-lg text-foreground leading-relaxed">
                                            Such sharing will be limited to information necessary for the relevant purpose.
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="text-lg lg:text-xl font-semibold text-foreground mb-3">
                                            5.2 Third-Party Service Providers
                                        </h3>
                                        <p className="text-base lg:text-lg text-foreground leading-relaxed mb-3">
                                            We may share necessary information with:
                                        </p>
                                        <ul className="list-disc pl-6 space-y-2 text-base lg:text-lg text-foreground">
                                            <li>Payment gateway providers;</li>
                                            <li>Cloud hosting and infrastructure providers;</li>
                                            <li>Delivery and logistics partners;</li>
                                            <li>Event organisers and venue operators;</li>
                                            <li>Restaurant and booking partners;</li>
                                            <li>Communication and notification service providers;</li>
                                            <li>Analytics and technology service providers;</li>
                                            <li>Professional and legal advisers.</li>
                                        </ul>
                                        <p className="text-base lg:text-lg text-foreground leading-relaxed mt-3">
                                            Service providers are expected to handle personal information in accordance
                                            with applicable privacy and security requirements.
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="text-lg lg:text-xl font-semibold text-foreground mb-3">
                                            5.3 Legal Requirements
                                        </h3>
                                        <p className="text-base lg:text-lg text-foreground leading-relaxed mb-3">
                                            We may disclose personal information when required to:
                                        </p>
                                        <ul className="list-disc pl-6 space-y-2 text-base lg:text-lg text-foreground">
                                            <li>Comply with applicable laws or regulations;</li>
                                            <li>Respond to lawful government or court orders;</li>
                                            <li>Protect the rights, property, or safety of Velrona, its group companies, users, or the public;</li>
                                            <li>Investigate fraud, security incidents, or unlawful activities.</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3 className="text-lg lg:text-xl font-semibold text-foreground mb-3">
                                            5.4 Business Transfers
                                        </h3>
                                        <p className="text-base lg:text-lg text-foreground leading-relaxed">
                                            In the event of a merger, acquisition, restructuring, or transfer of business
                                            assets, personal information may be transferred to the relevant entity,
                                            subject to applicable data protection requirements.
                                        </p>
                                    </div>
                                </div>
                            </section>

                            {/* Section 6 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    6. Payment Information
                                </h2>
                                <div className="space-y-4 text-base lg:text-lg text-foreground leading-relaxed">
                                    <p>
                                        Payments made through our Services may be processed by authorised third-party
                                        payment gateway providers.
                                    </p>
                                    <p>
                                        Payment-related information is handled in accordance with applicable security
                                        requirements and the privacy policies of the respective payment providers.
                                    </p>
                                    <p>
                                        Velrona may retain transaction references, payment status, and billing
                                        information for order management, accounting, refunds, and legal compliance.
                                    </p>
                                </div>
                            </section>

                            {/* Section 7 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    7. Cookies and Tracking Technologies
                                </h2>
                                <p className="text-base lg:text-lg text-foreground leading-relaxed mb-4">
                                    Our websites and applications may use cookies and similar technologies to:
                                </p>
                                <ul className="list-disc pl-6 space-y-2 text-base lg:text-lg text-foreground">
                                    <li>Maintain user sessions;</li>
                                    <li>Remember user preferences;</li>
                                    <li>Improve website performance;</li>
                                    <li>Analyse website traffic and usage;</li>
                                    <li>Enhance security;</li>
                                    <li>Provide personalised content and relevant marketing, where permitted.</li>
                                </ul>
                                <p className="text-base lg:text-lg text-foreground leading-relaxed mt-4">
                                    Users may manage or disable cookies through their browser settings or available
                                    privacy controls. However, disabling certain essential cookies may affect the
                                    functionality of our Services.
                                </p>
                            </section>

                            {/* Section 8 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    8. Data Security
                                </h2>
                                <div className="space-y-4 text-base lg:text-lg text-foreground leading-relaxed">
                                    <p>
                                        Velrona and its group companies implement reasonable technical, administrative,
                                        and organisational security measures designed to protect personal information
                                        against unauthorised access, disclosure, alteration, loss, or misuse.
                                    </p>
                                    <p>
                                        These measures may include access controls, encryption, authentication
                                        mechanisms, secure infrastructure, and periodic security reviews, as appropriate.
                                    </p>
                                    <p>
                                        While we take reasonable precautions to protect your information, no electronic
                                        storage or internet transmission system can guarantee absolute security.
                                    </p>
                                    <p>
                                        Users are responsible for maintaining the confidentiality of their account credentials.
                                    </p>
                                </div>
                            </section>

                            {/* Section 9 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    9. Data Retention
                                </h2>
                                <p className="text-base lg:text-lg text-foreground leading-relaxed mb-4">
                                    We retain personal information only for as long as reasonably necessary to:
                                </p>
                                <ul className="list-disc pl-6 space-y-2 text-base lg:text-lg text-foreground">
                                    <li>Provide our Services;</li>
                                    <li>Maintain transaction and business records;</li>
                                    <li>Fulfil legal, regulatory, and accounting obligations;</li>
                                    <li>Resolve disputes;</li>
                                    <li>Prevent fraud and misuse;</li>
                                    <li>Enforce our agreements.</li>
                                </ul>
                                <p className="text-base lg:text-lg text-foreground leading-relaxed mt-4">
                                    When personal information is no longer required, it will be securely deleted,
                                    anonymised, or otherwise handled in accordance with applicable law.
                                </p>
                            </section>

                            {/* Section 10 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    10. Your Privacy Rights
                                </h2>
                                <p className="text-base lg:text-lg text-foreground leading-relaxed mb-4">
                                    Subject to applicable data protection laws, you may have the right to:
                                </p>
                                <ul className="list-disc pl-6 space-y-2 text-base lg:text-lg text-foreground">
                                    <li>Access information about your personal data;</li>
                                    <li>Request correction or updating of inaccurate information;</li>
                                    <li>Request deletion of your personal information;</li>
                                    <li>Withdraw previously provided consent;</li>
                                    <li>Opt out of promotional communications;</li>
                                    <li>Raise complaints regarding the processing of your personal information;</li>
                                    <li>Nominate another individual to exercise applicable data protection rights on your behalf in circumstances permitted by law.</li>
                                </ul>
                                <div className="space-y-4 text-base lg:text-lg text-foreground leading-relaxed mt-4">
                                    <p>
                                        You may exercise these rights by contacting us using the details provided in
                                        this Privacy Policy.
                                    </p>
                                    <p>We may verify your identity before processing certain requests.</p>
                                    <p>
                                        Withdrawal of consent may affect our ability to provide Services that require
                                        the relevant personal information.
                                    </p>
                                </div>
                            </section>

                            {/* Section 11 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    11. Account Deletion
                                </h2>
                                <div className="space-y-4 text-base lg:text-lg text-foreground leading-relaxed">
                                    <p>
                                        Users may request deletion of their accounts and associated personal information
                                        through the available account settings or by contacting our support team.
                                    </p>
                                    <p>
                                        Upon receiving and verifying a valid deletion request, we will process the
                                        request in accordance with applicable laws.
                                    </p>
                                    <p>
                                        Certain information may be retained where necessary for legal compliance,
                                        financial records, fraud prevention, security, or dispute resolution.
                                    </p>
                                </div>
                            </section>

                            {/* Section 12 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    12. Marketing Communications
                                </h2>
                                <div className="space-y-4 text-base lg:text-lg text-foreground leading-relaxed">
                                    <p>
                                        We may send information about products, services, events, offers, and
                                        promotional activities where permitted by law and with consent where required.
                                    </p>
                                    <p>
                                        You may opt out of promotional communications at any time by using the
                                        unsubscribe option or contacting us.
                                    </p>
                                    <p>
                                        However, essential service-related communications, including payment
                                        confirmations, booking updates, security alerts, and account notifications,
                                        may continue to be sent.
                                    </p>
                                </div>
                            </section>

                            {/* Section 13 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    13. Third-Party Websites and Services
                                </h2>
                                <div className="space-y-4 text-base lg:text-lg text-foreground leading-relaxed">
                                    <p>
                                        Our Services may contain links to third-party websites, applications, or
                                        platforms.
                                    </p>
                                    <p>
                                        Velrona and its group companies are not responsible for the privacy practices
                                        or content of independently operated third-party services.
                                    </p>
                                    <p>
                                        Users are encouraged to review the privacy policies of third-party platforms
                                        before providing personal information.
                                    </p>
                                </div>
                            </section>

                            {/* Section 14 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    14. Children's Privacy
                                </h2>
                                <div className="space-y-4 text-base lg:text-lg text-foreground leading-relaxed">
                                    <p>
                                        Our Services are intended for individuals who are at least 18 years of age, or
                                        the age of majority in their jurisdiction, in accordance with our{" "}
                                        <a href="/terms-conditions" className="text-accent hover:underline">
                                            Terms &amp; Conditions
                                        </a>.
                                    </p>
                                    <p>
                                        We do not knowingly collect personal information directly from individuals under
                                        18 without appropriate authorisation where legally permitted.
                                    </p>
                                    <p>
                                        If we become aware that personal information has been collected from a minor
                                        without the required authorisation, we will take appropriate steps to remove or
                                        otherwise lawfully handle such information.
                                    </p>
                                </div>
                            </section>

                            {/* Section 15 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    15. International Data Transfers
                                </h2>
                                <div className="space-y-4 text-base lg:text-lg text-foreground leading-relaxed">
                                    <p>
                                        Personal information may be stored or processed in India or other jurisdictions
                                        where our authorised service providers operate.
                                    </p>
                                    <p>
                                        Any international transfer of personal information will be carried out subject
                                        to applicable data protection laws, restrictions, and appropriate security
                                        safeguards.
                                    </p>
                                </div>
                            </section>

                            {/* Section 16 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    16. Personal Data Breaches
                                </h2>
                                <div className="space-y-4 text-base lg:text-lg text-foreground leading-relaxed">
                                    <p>
                                        In the event of a personal data breach, Velrona will take appropriate measures
                                        to investigate, contain, and address the incident.
                                    </p>
                                    <p>
                                        Affected individuals and relevant authorities will be notified where required
                                        under applicable laws and regulations.
                                    </p>
                                </div>
                            </section>

                            {/* Section 17 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    17. Governing Law and Jurisdiction
                                </h2>
                                <p className="text-base lg:text-lg text-foreground leading-relaxed mb-4">
                                    This Privacy Policy shall be governed by and construed in accordance with the laws
                                    of India, including applicable provisions of:
                                </p>
                                <ul className="list-disc pl-6 space-y-2 text-base lg:text-lg text-foreground">
                                    <li>The Information Technology Act, 2000;</li>
                                    <li>The Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011;</li>
                                    <li>The Digital Personal Data Protection Act, 2023;</li>
                                    <li>The Digital Personal Data Protection Rules, 2025, as and when applicable.</li>
                                </ul>
                                <p className="text-base lg:text-lg text-foreground leading-relaxed mt-4">
                                    Subject to mandatory statutory rights and remedies, disputes arising in connection
                                    with this Privacy Policy shall be subject to the jurisdiction of the competent
                                    courts in Coimbatore, India.
                                </p>
                            </section>

                            {/* Section 18 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    18. Changes to Privacy Policy
                                </h2>
                                <div className="space-y-4 text-base lg:text-lg text-foreground leading-relaxed">
                                    <p>
                                        Velrona reserves the right to update or modify this Privacy Policy from time to
                                        time to reflect changes in our Services, business practices, or applicable legal
                                        requirements.
                                    </p>
                                    <p>
                                        The revised Privacy Policy will be published on our website or application with
                                        the updated effective date.
                                    </p>
                                    <p>
                                        Where required by law, we will notify users of material changes and obtain fresh
                                        consent where necessary.
                                    </p>
                                </div>
                            </section>

                            {/* Section 19 */}
                            <section>
                                <h2 className="text-xl lg:text-2xl font-semibold text-foreground mb-4">
                                    19. Grievance Redressal and Contact Us
                                </h2>
                                <p className="text-base lg:text-lg text-foreground leading-relaxed mb-4">
                                    If you have any questions, concerns, complaints, or requests regarding this Privacy
                                    Policy or the handling of your personal information, please contact us at:
                                </p>
                                <div className="bg-muted/30 rounded-lg p-6 border border-border space-y-2 mb-4">
                                    <p className="text-base lg:text-lg text-foreground font-semibold">
                                        Velrona Technologies Private Limited
                                    </p>
                                    <p className="text-base lg:text-lg text-foreground">
                                        <strong>Grievance Officer:</strong> Dharun Balaji
                                    </p>
                                    <p className="text-base lg:text-lg text-foreground">
                                        <strong>Email:</strong>{" "}
                                        <a href="mailto:dharunbalaji@velrona.com" className="text-accent hover:underline">
                                            dharunbalaji@velrona.com
                                        </a>
                                    </p>
                                    <p className="text-base lg:text-lg text-foreground">
                                        <strong>Phone:</strong>{" "}
                                        <a href="tel:+917708850564" className="text-accent hover:underline">
                                            +91 77088 50564
                                        </a>
                                    </p>
                                    <p className="text-base lg:text-lg text-foreground">
                                        <strong>Registered Office:</strong> 1st Floor 22B Kambar Street, Kamachipuram, Ondipudur, Coimbatore - 641016
                                    </p>
                                    <p className="text-base lg:text-lg text-foreground">
                                        <strong>Website:</strong>{" "}
                                        <a
                                            href="https://www.velrona.com/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-accent hover:underline"
                                        >
                                            Velrona
                                        </a>
                                    </p>
                                </div>
                                <div className="space-y-4 text-base lg:text-lg text-foreground leading-relaxed">
                                    <p>
                                        We will acknowledge and address privacy-related grievances within the time
                                        limits prescribed by applicable law.
                                    </p>
                                    <p>
                                        Where applicable, users may also approach the appropriate statutory data
                                        protection authority after following the prescribed grievance redressal process.
                                    </p>
                                    <p className="text-sm text-muted-foreground pt-4">
                                        © 2026 Velrona Technologies Private Limited. All rights reserved.
                                    </p>
                                </div>
                            </section>
                        </div>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default PrivacyPolicy;
