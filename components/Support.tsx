import React from 'react';
import { Button } from './Button';
import { FileText, ShieldCheck, Mail } from 'lucide-react';

export const ManualsPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 container mx-auto px-6 min-h-[60vh]">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-8 border-b border-gray-800 pb-8">Product Manuals</h1>
        <div className="grid gap-4 max-w-2xl">
            {['Atari 7800+ Quick Start Guide', 'CX78+ Controller Manual', 'Crystal Quest Game Manual'].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-6 bg-gray-900 border border-gray-800 rounded hover:bg-gray-800 transition-colors">
                    <div className="flex items-center gap-4">
                        <FileText className="text-atari-red" />
                        <span className="font-bold">{item}</span>
                    </div>
                    <span className="text-sm text-gray-500 uppercase tracking-wider">PDF Download</span>
                </div>
            ))}
        </div>
    </div>
  );
};

export const WarrantyPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 container mx-auto px-6 max-w-4xl">
        <div className="flex items-center gap-4 mb-6">
            <ShieldCheck className="w-12 h-12 text-atari-red" />
            <h1 className="text-4xl md:text-5xl font-display font-bold">Warranty Information</h1>
        </div>
        <div className="prose prose-invert prose-lg text-gray-300">
            <p className="lead text-xl text-white">Your Atari 7800+ is covered by a 1-Year Limited Manufacturer Warranty.</p>
            <p>Atari guarantees that the hardware product shall be free from defects in material and workmanship for a period of one (1) year from the date of original retail purchase. If a defect exists, at its option Atari will (1) repair the product at no charge, using new or refurbished replacement parts, or (2) exchange the product with a product that is new or which has been manufactured from new or serviceable used parts and is at least functionally equivalent to the original product.</p>
            <h3 className="text-white font-bold text-2xl mt-8 mb-4">How to Obtain Service</h3>
            <p>To obtain warranty service, please contact our support team to receive a Return Merchandise Authorization (RMA) number. Products sent without an RMA number will not be accepted.</p>
            <div className="mt-8">
                 <Button variant="secondary">Start Warranty Claim</Button>
            </div>
        </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
                <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Contact Us</h1>
                <p className="text-gray-400 mb-8 text-lg">
                    Have questions about your order, compatibility, or technical issues? 
                    Our dedicated retro support team is here to help.
                </p>
                <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center text-atari-red shrink-0">
                            <Mail />
                        </div>
                        <div>
                            <h3 className="font-bold text-white text-lg">Email Support</h3>
                            <p className="text-gray-400">support@atari-7800plus-official.com</p>
                            <p className="text-sm text-gray-500 mt-1">Average response time: 24 hours</p>
                        </div>
                    </div>
                     <div className="p-6 bg-gray-900/50 border border-gray-800 rounded-lg mt-8">
                        <h4 className="font-bold text-white mb-2">Mailing Address</h4>
                        <p className="text-gray-400 text-sm">
                            Atari Interactive, Inc.<br/>
                            286 Madison Avenue<br/>
                            New York, NY 10017<br/>
                            United States
                        </p>
                    </div>
                </div>
            </div>

            <div className="bg-gray-900 p-8 rounded-lg border border-gray-800">
                <h3 className="text-2xl font-display font-bold mb-6">Send a Message</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-400 mb-1">First Name</label>
                            <input type="text" className="w-full bg-black border border-gray-700 rounded p-3 text-white focus:border-atari-red outline-none transition-colors" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-400 mb-1">Last Name</label>
                            <input type="text" className="w-full bg-black border border-gray-700 rounded p-3 text-white focus:border-atari-red outline-none transition-colors" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-400 mb-1">Email Address</label>
                        <input type="email" className="w-full bg-black border border-gray-700 rounded p-3 text-white focus:border-atari-red outline-none transition-colors" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-400 mb-1">Subject</label>
                         <select className="w-full bg-black border border-gray-700 rounded p-3 text-white focus:border-atari-red outline-none transition-colors">
                            <option>Order Inquiry</option>
                            <option>Technical Support</option>
                            <option>Wholesale</option>
                            <option>Other</option>
                         </select>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-400 mb-1">Message</label>
                        <textarea rows={4} className="w-full bg-black border border-gray-700 rounded p-3 text-white focus:border-atari-red outline-none transition-colors"></textarea>
                    </div>
                    <Button fullWidth className="mt-2">Send Message</Button>
                </form>
            </div>
        </div>
    </div>
  );
};