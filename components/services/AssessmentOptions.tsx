import Link from "next/link";

const columns = ["Free self-assessment (ours)", "Free outside assessment", "CSA site assessment"];

const rows: Array<[string, string, string, string]> = [
  ["Who does it", "You, in about 20 minutes", "Local police, your insurer or a community security program", "Civic Safety Advisors, in your building"],
  ["When", "Today", "When their schedule allows", "A date set on your first call"],
  ["Who you deal with", "No one, unless you book the free call", "Whoever is assigned", "The same person from first call to follow-up"],
  ["What you get", "Scores for eight areas and your ten highest-priority fixes", "Varies, from a walk-through and conversation to a written report", "A written report with ranked fixes and cost estimates, ready for a board, insurer or grant reviewer"],
  ["Independently verified", "No. It records what you believe about your building", "Yes", "Yes"],
  ["Cost", "Free", "Free", "Quoted in a written proposal after a free first call"],
  ["Best when", "You want to see where you stand", "You have time and the provider serves your kind of organization", "You have a deadline, a grant application or a board decision coming"],
];

/** Comparison of the free and paid routes to a security assessment. Shown on the assessment service page. */
export function AssessmentOptions() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-2xl font-bold tracking-tight text-ink-900">Three ways to get a security assessment</h2>
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="w-36 px-4 py-3"><span className="sr-only">Compared on</span></th>
                {columns.map((c) => (
                  <th key={c} scope="col" className="px-4 py-3 font-semibold text-ink-900">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, ...cells]) => (
                <tr key={label} className="border-t border-slate-200 align-top">
                  <th scope="row" className="px-4 py-3 font-semibold text-ink-900">{label}</th>
                  {cells.map((cell, i) => (
                    <td key={i} className="px-4 py-3 leading-6 text-slate-700">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-base leading-7 text-slate-600">
          If a free option fits your situation, use it. We will tell you on the first call if we think it does. Our{" "}
          <Link href="/assessment" className="font-semibold text-ink-900 underline">free self-assessment</Link> takes about 20 minutes.
        </p>
      </div>
    </section>
  );
}
