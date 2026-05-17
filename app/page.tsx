export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Project Managers
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Audit Contractor Timesheets for{" "}
          <span className="text-[#58a6ff]">Billing Accuracy</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Correlate Git commits, code complexity, and reported hours to automatically flag time padding and billing anomalies — before you pay the invoice.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Auditing — $14/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No contracts.</p>
      </section>

      {/* How it works */}
      <section className="mb-20 grid sm:grid-cols-3 gap-6 text-center">
        {[
          { icon: "📂", title: "Upload Timesheets", desc: "Import CSV or PDF timesheets from any contractor." },
          { icon: "🔗", title: "Connect Git Repo", desc: "Link GitHub, GitLab, or Bitbucket to pull commit history." },
          { icon: "🤖", title: "AI Audit Report", desc: "Get a detailed anomaly report with flagged discrepancies." }
        ].map((s) => (
          <div key={s.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-3xl mb-3">{s.icon}</div>
            <h3 className="text-white font-semibold mb-2">{s.title}</h3>
            <p className="text-[#8b949e] text-sm">{s.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$14</p>
          <p className="text-[#8b949e] text-sm mb-6">/month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited timesheet uploads",
              "Connect up to 10 Git repos",
              "AI-powered anomaly detection",
              "Exportable PDF audit reports",
              "Email alerts for flagged hours"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Which Git providers are supported?",
              a: "GitHub, GitLab, and Bitbucket are fully supported. You connect via OAuth or a personal access token."
            },
            {
              q: "What timesheet formats can I upload?",
              a: "We accept CSV and PDF timesheets. Most contractor invoicing tools export in these formats."
            },
            {
              q: "How does the AI detect time padding?",
              a: "It cross-references commit timestamps, diff sizes, and reported hours to surface statistical outliers and suspicious patterns."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="text-white font-semibold mb-2">{item.q}</p>
              <p className="text-[#8b949e] text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Contractor Time Audit Tool. All rights reserved.
      </footer>
    </main>
  );
}
