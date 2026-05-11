export default function Home() {
  const faqs = [
    {
      q: "Which countries are supported?",
      a: "We cover 50+ countries with active censorship, including China, Iran, Russia, Turkey, and more — with region-specific tool recommendations."
    },
    {
      q: "Are these tools legal to use?",
      a: "Legality varies by country. We provide clear legal status notes for each tool per region so you can make an informed decision."
    },
    {
      q: "How often is availability data updated?",
      a: "Our database is refreshed weekly using crowdsourced reports and automated testing to reflect real-time tool availability."
    }
  ];

  const tools = [
    { name: "Tor Browser", type: "Anonymity Network", regions: "Global" },
    { name: "Psiphon", type: "Proxy / VPN Hybrid", regions: "CN, IR, RU" },
    { name: "Lantern", type: "P2P Proxy", regions: "CN, IR" },
    { name: "Shadowsocks", type: "Encrypted Proxy", regions: "CN, RU, TR" },
    { name: "Obfs4 Bridge", type: "Tor Bridge", regions: "CN, BY, RU" },
    { name: "Meek", type: "Domain Fronting", regions: "CN, IR, EG" }
  ];

  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-16">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
          Privacy Tools
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Bypass Censorship.<br />
          <span className="text-[#58a6ff]">Find What Works in Your Region.</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Get country-specific recommendations for VPN alternatives, proxies, and circumvention tools — with live availability status.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Access — $5/mo
        </a>
      </section>

      {/* Tool Preview */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold text-white mb-4 text-center">Sample Tools in Our Database</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {tools.map((tool) => (
            <div key={tool.name} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-white text-sm">{tool.name}</span>
                <span className="text-xs bg-[#0d1117] border border-[#30363d] text-[#58a6ff] px-2 py-0.5 rounded-full">{tool.type}</span>
              </div>
              <p className="text-[#8b949e] text-xs">Active in: {tool.regions}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-16">
        <h2 className="text-xl font-semibold text-white mb-6 text-center">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Full Access</p>
          <p className="text-5xl font-bold text-white mb-1">$5</p>
          <p className="text-[#8b949e] text-sm mb-6">per month, cancel anytime</p>
          <ul className="text-left text-sm text-[#c9d1d9] space-y-2 mb-8">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> 50+ country profiles</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Weekly availability updates</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Legal status notes per region</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Setup guides for each tool</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Priority support</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-xl font-semibold text-white mb-6 text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <p className="font-semibold text-white mb-2">{faq.q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
