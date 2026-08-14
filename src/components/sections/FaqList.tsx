import { faqs } from "@/lib/data";

export function FaqList() {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {faqs.map((item) => (
        <details
          key={item.question}
          className="group rounded-[1.4rem] border border-mist bg-ice px-6 py-5"
        >
          <summary className="cursor-pointer list-none font-display text-lg font-semibold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan">
            {item.question}
          </summary>
          <p className="mt-3 text-sm leading-7 text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
