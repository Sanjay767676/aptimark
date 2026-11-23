import { FAQS } from '../../content';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { Reveal } from '../motion';
import { SectionHeading } from './SectionHeading';

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="bg-paper py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="FAQ"
            title={<span id="faq-title">Straight answers.</span>}
            intro="Including the questions agencies usually avoid."
          />
        </div>
        <Reveal className="lg:col-span-7 lg:col-start-6">
          <Accordion type="single" collapsible className="border-t border-line">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`q-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
