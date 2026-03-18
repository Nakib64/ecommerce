"use client";

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Do I need to size up or down for Yeezys?",
    answer: "Generally speaking, the Yeezy Boost 350 V2 sneaker runs half a size small. Thus, it's recommended going for half a size or a full size bigger, compared to your regular shoe size be it UK or US sizing. For example if you're a size 9 UK, it's preferable to opt for a UK 9.5 for a Yeezy. For Yeezy Slides in fact, it's recommended to go at least one whole size up."
  },
  {
    question: "Do I need to size up or down for Air Jordan's, Dunks or New Balance?",
    answer: "For most Air Jordans and Nike Dunks, they fit true to size. We recommend grabbing your standard sneaker size. New Balance 550s also generally run true to size, though some people prefer going half a size up if they have wider feet."
  },
  {
    question: "How many days does Hype Fly India take to deliver shoes?",
    answer: "Orders are typically processed within 1-2 business days. Based on your location, shipping usually takes an additional 3-7 business days."
  },
  {
    question: "How do we check if our sneakers are legit or not?",
    answer: "Every single item sold on our platform is run through a rigorous multi-step authentication process by our team of expert verifiers before it gets shipped to you, ensuring 100% authenticity."
  },
  {
    question: "Does Hype Fly have a store?",
    answer: "Currently, we operate exclusively as an online platform to ensure we can provide the best inventory and pricing directly to our customers nationwide."
  },
  {
    question: "What payment options does Hype Fly offer on its website?",
    answer: "We offer completely secure checkout processing all major Credit/Debit Cards, Net Banking, and native UPI platforms."
  },
  {
    question: "Do you offer international shipping?",
    answer: "Yes, we ship globally! International delivery usually takes 7-14 business days depending on customs processing and local couriers in your destination country."
  },
  {
    question: "Can I cancel or modify my order after placing it?",
    answer: "Because we process orders almost immediately to ensure fast delivery and authentication, we cannot guarantee cancellations or modifications once an order is placed. Please reach out to our support team within 1 hour of placing your order if you need assistance."
  },
  {
    question: "Are the prices inclusive of all taxes?",
    answer: "Yes, all our prices displayed on the website are fully inclusive of GST. There are absolutely no hidden fees or extra tax charges at checkout."
  },
  {
    question: "How can I track my order's delivery status?",
    answer: "Once your order has passed authentication and is dispatched, you will receive an email and SMS containing your live tracking link. You can also view updates directly from your Account Dashboard."
  },
  {
    question: "Do you buy sneakers from customers or accept trade-ins?",
    answer: "Currently, we only curate our exclusive inventory through our verified network of authorized premium suppliers and trusted boutiques. We do not accept direct trade-ins or buy-backs from customers."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null); // Default open first one to match screenshot

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full pb-20">
      <div className="w-full mx-auto px-4 md:px-8 xl:px-[5vw]">
        
        {/* Title */}
        <div className="flex items-center justify-center mb-10 overflow-hidden w-full">
          <div className="h-px bg-gray-300 w-full"></div>
          <h2 className="text-[20px] md:text-[24px] font-medium tracking-wide px-5 md:px-8 whitespace-nowrap text-[#333] font-avenir">
            FAQ
          </h2>
          <div className="h-px bg-gray-300 w-full"></div>
        </div>

        {/* Accordions List */}
        <div className="flex flex-col border-gray-200">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className="border-b border-gray-200 overflow-hidden"
              >
                <button 
                  onClick={() => toggleFAQ(index)}
                  className={`w-full flex items-center justify-between p-5 md:px-6 md:py-5 text-left focus:outline-none transition-colors duration-300 ${isOpen ? 'bg-[#f8f9fa]' : 'bg-white hover:bg-gray-50'}`}
                >
                  <span className="font-semibold text-[13px] md:text-[18px] text-black font-avenir pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown 
                    size={18} 
                    strokeWidth={2.5}
                    className={`text-black transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'rotate-180' : 'rotate-0'}`} 
                  />
                </button>
                
                <div 
                  className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden bg-white">
                    <div className="p-5 md:p-6 md:pt-4 text-[13px] md:text-[18px] text-gray-500 leading-loose font-avenir">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
