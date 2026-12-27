import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './Privacy.css';

const Privacy = () => {
    return (
        <div className="privacy-page">
            <div className="privacy-wrap">
                <p className="privacy-kicker">Legal</p>
                <h1>Privacy Policy</h1>
                <p className="privacy-updated">Last updated: 27 December 2026</p>

                <section>
                    <h2>Overview</h2>
                    <p>
                        This website (www.daarshannexaa.in) is the personal portfolio of Darshan Satbhai.
                        It is a static website that does not create user accounts and does not store personal
                        data on its own servers. This page explains what limited data is handled when you use
                        the site.
                    </p>
                </section>

                <section>
                    <h2>Contact messages</h2>
                    <p>
                        When you send a message through the contact form, the details you enter (name, email
                        address and message) are used only to reply to your inquiry. If you send the message
                        with your own email app, the message goes directly to
                        <a href="mailto:darshansatbhai38@gmail.com"> darshansatbhai38@gmail.com</a> and is
                        stored in that email inbox. If a third-party form service is connected, it only
                        forwards the message to that same inbox. Your details are not sold or shared for
                        marketing.
                    </p>
                </section>

                <section>
                    <h2>Cookies and advertising</h2>
                    <p>
                        This site may show Google AdSense ads. Google and its partners may use cookies to
                        show relevant ads based on your visits to this and other websites. You can manage
                        personalized advertising through
                        <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">
                            Google Ads Settings
                        </a>
                        . The site itself does not set tracking cookies.
                    </p>
                </section>

                <section>
                    <h2>External links and third-party services</h2>
                    <p>
                        The portfolio links to GitHub, LinkedIn, Instagram, VS Code Marketplace, Vercel and
                        other project websites. It also loads fonts from Google Fonts and live GitHub data
                        from the GitHub API. These services have their own privacy policies. Their requests
                        may share standard technical data such as your IP address and browser type.
                    </p>
                </section>

                <section>
                    <h2>Analytics and server logs</h2>
                    <p>
                        The site is hosted on Vercel, which keeps standard access logs (such as IP address,
                        browser and requested page) for security and performance. No analytics profiles are
                        built from this data by Darshan Satbhai.
                    </p>
                </section>

                <section>
                    <h2>Your choices</h2>
                    <p>
                        You can ask to have any contact email you sent deleted by writing to
                        <a href="mailto:darshansatbhai38@gmail.com"> darshansatbhai38@gmail.com</a>. You can
                        also use your browser settings to block cookies or third-party requests.
                    </p>
                </section>

                <section>
                    <h2>Contact</h2>
                    <p>
                        For any question about this policy, email
                        <a href="mailto:darshansatbhai38@gmail.com"> darshansatbhai38@gmail.com</a> or use the
                        <Link to="/contact"> contact page</Link>.
                    </p>
                </section>

                <Link to="/" className="privacy-back">
                    BACK TO HOME <ArrowUpRight size={18} />
                </Link>
            </div>
        </div>
    );
};

export default Privacy;
