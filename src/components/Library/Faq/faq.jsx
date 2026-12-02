"use client"
import { useEffect, useRef } from "react"
import Paragraph from "../Paragraph/paragraph"
import Script from "next/script";

function handleClickFaq(faq, index){
    var singleLine = faq.children[index];
    var risposta = singleLine.querySelector('.risposta');
    singleLine.classList.toggle('open');
    if (risposta.style.height && risposta.style.height !== '0px') {
        risposta.style.height = '0px';
    } else {
        risposta.style.height = `${risposta.scrollHeight}px`;
    }
}

export default function Faq({faq}){
    const ref = useRef([]);

    const toPlainText = (value) => {
        if (typeof value !== 'string') return '';
        return value
            .replace(/<[^>]*>/g, ' ')
            .replace(/&nbsp;/gi, ' ')
            .replace(/&amp;/gi, '&')
            .replace(/&quot;/gi, '"')
            .replace(/&#039;|&apos;/gi, "'")
            .replace(/\s+/g, ' ')
            .trim();
    };

    const faqPage = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: (Array.isArray(faq) ? faq : [])
            .map((elem) => ({
                '@type': 'Question',
                name: toPlainText(elem?.domanda),
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: toPlainText(elem?.risposta),
                },
            }))
            .filter((elem) => elem.name && elem.acceptedAnswer.text),
    };

    console.log(faqPage);
    
    return <>
        {faqPage.mainEntity.length > 0 && (
            <Script id="faq-schema" type="application/ld+json" strategy="afterInteractive">
                {JSON.stringify(faqPage)}
            </Script>
        )}
        <div ref={ref} className="flex flex-col items-start w-full">
        {
            faq.map((elem, index) => {
                return <div onClick={() => handleClickFaq(ref.current, index)} key={index} className="single-line w-full py-2 border-b-[1px] border-b-[var(--color-primary)] [&:first-child]:border-t-[1px] [&:first-child]:border-t-[var(--color-primary)] cursor-pointer transition-all duration-500 [&:hover:not(.open)]:py-[25px]">
                    <div className="domanda w-full flex items-center">
                        <div className="flex items-center gap-4 max-m:gap-2 max-w-[calc(100%-50px)] max-m:max-w-[calc(100%-40px)]">
                            <span>{index+1}</span>
                            <span>{elem.domanda}</span>
                        </div>
                        <div className={`w-3 h-3 max-m:w-2 max-m:h-2 ml-auto relative transition-all duration-500 [.single-line:hover:not(.open)_&]:rotate-180`}>
                            <div className='hor absolute top-[50%] translate-y-[-50%] h-[2px] w-full bg-[var(--color-foreground)] rounded-[2px]'></div>
                            <div className='vert absolute top-[50%] translate-y-[-50%] h-[2px] w-full bg-[var(--color-foreground)] rounded-[2px] rotate-[-90deg] transition-all duration-[0.3s] ease [.open_&]:opacity-0'></div>
                        </div>
                    </div>     
                    <div className="risposta w-full h-0 overflow-hidden transition-all duration-300">
                        <Paragraph className="inner block pt-2">{elem.risposta}</Paragraph>
                    </div>     
                </div>
            })
        }
        </div>
    </>
}