import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/ui/Accordion";

type SymptomProps = {
  text: string;
};

const Symptom = ({ text }: SymptomProps) => {
  return (
    <div className="border-base-primary text-base-primary rounded-lg border border-dashed p-1 ps-3 pe-3 text-sm md:text-lg lg:text-xl">
      {text}
    </div>
  );
};

export const SymptomsAccordion = ({ symptoms }: { symptoms: string[] }) => {
  return (
    <Accordion>
      <AccordionItem value="symptoms">
        <AccordionTrigger>Frequent symptoms</AccordionTrigger>
        <AccordionContent>
          {symptoms.map((symptom) => {
            return <Symptom key={symptom} text={symptom} />;
          })}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};
