"use client";

import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQSection({ title, faqs: initialFaqs }: { title?: string, faqs?: any[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [faqList, setFaqList] = useState<any[]>([]);

  useEffect(() => {
    if (initialFaqs) {
      setFaqList(initialFaqs);
    }
  }, [initialFaqs]);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (faqList.length === 0) return null;

  return (
    <section className="w-full pb-20">
      <div className="w-full mx-auto px-4 md:px-8 xl:px-[5vw]">
        
        {/* Title */}
        <div className="flex items-center justify-center mb-10 overflow-hidden w-full">
          <div className="h-px bg-gray-300 w-full"></div>
          <h2 className="text-[20px] md:text-[24px] font-medium tracking-wide px-5 md:px-8 whitespace-nowrap text-[#333] font-avenir">
            {title || "FAQ"}
          </h2>
          <div className="h-px bg-gray-300 w-full"></div>
        </div>

        {/* Accordions List */}
        <div className="flex flex-col border-gray-200">
          {faqList.map((faq, index) => {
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
