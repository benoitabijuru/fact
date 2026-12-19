import React from 'react';
import { Mail, Phone } from 'lucide-react';
import Image from 'next/image';
import SocialsLinks from '@/components/SocialsLinks';

const EMAIL = 'factcustom1@gmail.com';
const PHONE_DISPLAY = '+250 781 885 103';
const PHONE_HREF = 'tel:+250781885103';

const Contact: React.FC = () => {
  return (
    <section className="min-h-screen bg-white text-black">
      <div className="mx-auto max-w-6xl px-4 py-10 grid lg:grid-cols-2 gap-10 items-center">
        {/* Image */}
        <div className="overflow-hidden rounded-lg shadow-xl">
          <Image
            src="/assets/photo4.jpg"
            alt="Our team at work"
            width={800}
            height={800}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>

        {/* Content */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Love to hear from you
          </h1>
          <p className="text-gray-600 text-lg max-w-md mb-10">
            Have a question or an idea? Email or call us, or follow along and
            say hello on our socials.
          </p>

          <div className="mb-10">
            <h2 className="text-lg font-semibold mb-4">Contact us</h2>
            <div className="space-y-5">
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 group">
                <span className="w-12 h-12 bg-black rounded-full flex items-center justify-center transition-colors group-hover:bg-gray-800">
                  <Mail className="w-6 h-6 text-white" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-gray-500">Email</span>
                  <span className="text-xl font-semibold underline-offset-4 group-hover:underline">
                    {EMAIL}
                  </span>
                </span>
              </a>

              <a href={PHONE_HREF} className="flex items-center gap-4 group">
                <span className="w-12 h-12 bg-black rounded-full flex items-center justify-center transition-colors group-hover:bg-gray-800">
                  <Phone className="w-6 h-6 text-white" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-gray-500">Phone</span>
                  <span className="text-xl font-semibold underline-offset-4 group-hover:underline">
                    {PHONE_DISPLAY}
                  </span>
                </span>
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-3">Visit our socials</h2>
            <SocialsLinks />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;