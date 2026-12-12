import {Accordion, AccordionItem} from '@/components/ui/accordion';

const situations = [
  ['Possible poisoning', 'Move your pet away from the source if safe. Call your veterinarian or poison control immediately, even if your pet seems well. Have the package, time and possible amount ready. Do not induce vomiting or give medicine unless a veterinary professional directs you.'],
  ['Heavy bleeding', 'Leave for emergency care immediately. If safe, press a clean cloth firmly against the wound. Keep pressure on it during transport with help from another person. If blood soaks through, add another layer on top.'],
  ['Overheating or collapse in the heat', 'Move into shade or air conditioning and begin cooling while arranging emergency transport. Apply room-temperature water to the neck, armpits and groin and use moving air. Avoid ice or a cold bath. Continue to the hospital even if your pet seems better.'],
  ['Seizure', 'Clear hazards and keep away from the mouth. Do not restrain your pet. Time the episode if safe. Call the emergency veterinarian now, especially for an ongoing or repeated seizure. Keep the area quiet as your pet recovers.'],
];

export function PetFirstAid() {
  return (
    <section id="first-aid" aria-labelledby="first-aid-title" className="mt-8 mb-8 grid gap-3 scroll-mt-24 rounded-xl border border-line bg-surface px-5 py-5">
      <h2 className="text-lg font-semibold" id="first-aid-title">Pet first aid quick reference</h2>
      <p className="text-sm leading-6">
        <strong>Trouble breathing, collapse, severe bleeding or a seizure?</strong> Seek emergency veterinary care immediately.
        Call ahead if you can do so safely. First aid cannot replace veterinary treatment.
      </p>
      <p className="text-sm leading-6">
        US <a className="text-link" href="https://www.aspca.org/pet-care/aspca-poison-control">ASPCA Poison Control</a>{' '}
        <a className="text-link underline" href="tel:+18884264435">(888) 426-4435</a> is available 24/7. A fee may apply.
      </p>
      <Accordion className="grid gap-x-6 md:grid-cols-2">
        {situations.map(([title, text]) => <AccordionItem title={title} key={title}><p>{text}</p></AccordionItem>)}
      </Accordion>
      <p className="text-sm text-muted">
        VCA veterinary guidance for{' '}
        <a className="text-link" href="https://vcahospitals.com/veterinary-care/primary/know-your-pet/first-aid-for-dogs">dogs</a> and{' '}
        <a className="text-link" href="https://vcahospitals.com/veterinary-care/primary/know-your-pet/first-aid-for-cats">cats</a>.
      </p>
    </section>
  );
}

