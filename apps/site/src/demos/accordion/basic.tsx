import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const QUESTIONS = [
  {
    value: "own",
    question: "Do I own the code?",
    answer: "Yes. The files live in your repository.",
  },
  {
    value: "engine",
    question: "Which engines are there?",
    answer: "Panda CSS and Tailwind CSS v4.",
  },
  { value: "license", question: "What is the license?", answer: "MIT." },
];

export default function Example() {
  return (
    <Accordion defaultValue={["own"]} collapsible>
      {QUESTIONS.map(({ value, question, answer }) => (
        <AccordionItem key={value} value={value}>
          <AccordionTrigger>{question}</AccordionTrigger>
          <AccordionContent>{answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
