import Link from 'next/link';
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">NodeGuard</span>
        <Link href="/auth" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Get Started</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop production outages caused by missing circuit breakers during</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of Backend engineers, tech leads, and DevOps teams managing Node.js microservice architectures at scale (10+ services) who preventing 3am production pages</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ Backend engineers, tech leads, and DevOps teams managing Node.js microservice architectures at scale (10+ services)</p>
        <Link href="/auth" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Start Free Today</Link>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: Production outages caused by missing circuit breakers during downstream service failures</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">AST-based static analysis engine that parses JS/TS files to detect hardcoded HTTP URLs and service endpoints outside of config files</h3><p className="text-slate-400 text-sm">Streamline your workflow with ast-based static analysis engine that parses js/ts files to detect hardcoded http urls and service endpoints outside of config files.</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Circuit breaker pattern detection analyzing package.json for resilience libraries (opossum, resilience4j) and verifying implementation in HTTP client code</h3><p className="text-slate-400 text-sm">Streamline your workflow with circuit breaker pattern detection analyzing package.json for resilience libraries (opossum, resilience4j) and verifying implementation in http client code.</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Health check validation scanning Express/Fastify/NestJS route definitions to ensure proper /health and /ready endpoints exist with correct response formats</h3><p className="text-slate-400 text-sm">Streamline your workflow with health check validation scanning express/fastify/nestjs route definitions to ensure proper /health and /ready endpoints exist with correct response formats.</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">NodeGuard</h2><p className="text-slate-300 mb-6">SaaS platform that automatically scans Node.js microservice repositories to detect distributed systems anti-patterns (ha</p></div></section>
    </main>
  );
}
