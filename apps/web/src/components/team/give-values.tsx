/**
 * The company values, set as the word they spell. Each letter is large enough
 * to read as part of "GIVE" and sits beside the value it stands for.
 *
 * The one-line meanings restate commitments already published on this site.
 * Change them here only with the company's sign-off.
 */
const GIVE_VALUES = [
  {
    letter: 'G',
    title: 'Give a damn',
    text: 'Every placement starts with the household: their needs, their pets and their routines.',
  },
  {
    letter: 'I',
    title: 'Integrity',
    text: 'Clean documentation, transparent pricing and status updates on every placement.',
  },
  {
    letter: 'V',
    title: 'Value',
    text: "Furnished homes that fit the family's needs, budget and timeline.",
  },
  {
    letter: 'E',
    title: 'Efficiency',
    text: 'One team handles every detail from the first call to move-in, at any hour.',
  },
];

export function GiveValues() {
  return (
    <section aria-labelledby="give-values-heading" className="mt-20" data-testid="block-give-values">
      <div className="md:flex md:items-end md:justify-between md:gap-12 mb-8 md:mb-10">
        <div>
          <p className="text-sm uppercase tracking-widest text-primary font-semibold mb-3">Our Values</p>
          <h2
            id="give-values-heading"
            className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground leading-tight"
          >
            What GIVE stands for
          </h2>
        </div>
        <p className="mt-3 md:mt-0 text-base text-muted-foreground leading-relaxed md:max-w-sm md:text-right">
          Four values the Nova Havens team works by, so a family has a home when they need it most.
        </p>
      </div>

      <dl className="border-t border-white/10 lg:grid lg:grid-cols-4">
        {GIVE_VALUES.map((value) => (
          <div
            key={value.letter}
            className="grid grid-cols-[3.5rem_1fr] gap-x-4 py-6 border-b border-white/10 lg:block lg:py-8 lg:px-8 lg:border-b-0 lg:border-l lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
            data-testid={`value-give-${value.letter.toLowerCase()}`}
          >
            <span
              aria-hidden="true"
              className="row-span-2 text-6xl lg:text-8xl font-extrabold leading-none tracking-tight text-primary lg:block lg:mb-6"
            >
              {value.letter}
            </span>
            <dt className="text-xl font-bold text-foreground leading-snug self-end">{value.title}</dt>
            <dd className="mt-1 lg:mt-2 text-base text-muted-foreground leading-relaxed">{value.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
