import React from 'react';

const LegalLayout: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="pt-32 pb-24 container mx-auto px-6 max-w-4xl">
        <h1 className="text-3xl md:text-5xl font-display font-bold mb-8 text-white">{title}</h1>
        <div className="prose prose-invert prose-sm md:prose-base max-w-none text-gray-400">
            {children}
        </div>
    </div>
);

export const PrivacyPage: React.FC = () => {
    return (
        <LegalLayout title="Privacy Policy">
            <p>Last updated: October 26, 2023</p>
            <h3>1. Introduction</h3>
            <p>Welcome to the Atari 7800+ landing page. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.</p>
            <h3>2. Data We Collect</h3>
            <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows: Identity Data, Contact Data, Technical Data, and Usage Data.</p>
            <h3>3. How We Use Your Data</h3>
            <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances: Where we need to perform the contract we are about to enter into or have entered into with you; Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</p>
        </LegalLayout>
    );
};

export const TermsPage: React.FC = () => {
    return (
        <LegalLayout title="Terms of Service">
             <h3>1. Agreement to Terms</h3>
            <p>By accessing our website, you agree to be bound by these Terms of Service and to comply with all applicable laws and regulations.</p>
            <h3>2. Use License</h3>
            <p>Permission is granted to temporarily download one copy of the materials (information or software) on this website for personal, non-commercial transitory viewing only.</p>
            <h3>3. Disclaimer</h3>
            <p>The materials on this website are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
        </LegalLayout>
    );
};

export const DisclosurePage: React.FC = () => {
    return (
        <LegalLayout title="Affiliate Disclosure">
            <p className="text-lg text-white font-bold">This website is a participant in the Amazon Services LLC Associates Program.</p>
            <p>An affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.</p>
            <p>As an Amazon Associate, we earn from qualifying purchases.</p>
            <p>This means that if you click on a link to a product on this site and make a purchase, we may receive a small commission at no extra cost to you. This helps support the maintenance of this website and allows us to continue providing content.</p>
            <p>We only recommend products that we believe add value to our readers. The Atari 7800+ is a product we genuinely believe in for retro gaming enthusiasts.</p>
        </LegalLayout>
    );
};