import type { Metadata } from 'next';
import HashGeneratorTool from './components/HashGeneratorTool';

export const metadata: Metadata = {
  title: 'Hash Generator — Generate SHA-1 and SHA-256 Hashes',
  description: 'Generate cryptographic hashes from text. Create SHA-1 and SHA-256 hashes instantly in your browser.',
  keywords: 'hash generator, sha256, sha1, md5, cryptographic hash, checksum',
};

const featurePillars = [
  { title: 'Multiple algorithms', description: 'Generate SHA-1 and SHA-256 hashes from any text input.' },
  { title: 'Instant generation', description: 'Create hashes immediately with cryptographically secure algorithms.' },
  { title: 'Privacy-first', description: 'All hashing happens in your browser. Your data never leaves your device.' },
];

const seoContent = [
  {
    title: 'What are cryptographic hashes',
    body: [
      'Cryptographic hashes are one-way functions that convert data into fixed-length strings. The same input always produces the same hash, but you cannot reverse the hash to get the original data. This property makes hashes useful for verifying data integrity and storing passwords securely.',
      'Hash functions process data of any size and output fixed-length strings. SHA-256 always produces 64 hexadecimal characters regardless of input length. This consistency makes hashes ideal for comparing files and detecting changes.',
      'Different hash algorithms offer different security levels. MD5 is fast but cryptographically broken. SHA-1 is deprecated for security applications. SHA-256 remains secure and is widely used for passwords, certificates, and blockchain technology.',
      'Hashes detect data corruption and tampering. Download sites provide hash values for files. Users generate hashes of downloaded files and compare them. Matching hashes confirm the file was not corrupted or modified during download.',
      'Password storage uses hashes for security. Systems hash passwords before storing them. When users log in, the system hashes the entered password and compares it to the stored hash. This prevents password exposure even if databases are compromised.',
    ],
  },
  {
    title: 'Understanding hash algorithms',
    body: [
      'SHA-256 (Secure Hash Algorithm 256-bit) is part of the SHA-2 family. It produces 256-bit (32-byte) hashes displayed as 64 hexadecimal characters. SHA-256 is computationally intensive, making brute-force attacks impractical. Bitcoin and other cryptocurrencies use SHA-256.',
      'SHA-1 produces 160-bit (20-byte) hashes shown as 40 hexadecimal characters. While faster than SHA-256, SHA-1 has known vulnerabilities. Security researchers demonstrated collision attacks where different inputs produce identical hashes. Use SHA-256 for security-critical applications.',
      'Hash collisions occur when different inputs produce the same hash. Good hash functions make collisions extremely unlikely. MD5 and SHA-1 have known collision vulnerabilities. SHA-256 has no known practical collision attacks.',
      'Avalanche effect means small input changes drastically alter the hash. Changing one character completely changes the output hash. This property prevents attackers from predicting how input modifications affect hashes.',
      'Deterministic hashing always produces the same output for the same input. This consistency enables hash-based verification. File integrity checks, digital signatures, and password verification all rely on deterministic hashing.',
    ],
  },
  {
    title: 'Common hash generation scenarios',
    body: [
      'File integrity verification uses hash comparisons. Software downloads include hash values. Users generate hashes of downloaded files using a [Hash Generator] and compare results. Matching hashes confirm authentic, unmodified files.',
      'Password hashing protects user credentials. Applications hash passwords before database storage. Even if attackers access the database, they cannot reverse hashes to obtain passwords. Salting adds random data before hashing for additional security.',
      'Digital signatures use hashes for efficiency. Signing large documents is slow. Instead, systems hash the document and sign the hash. Recipients hash the document and verify the signature matches. This proves document authenticity.',
      'Blockchain technology relies on hashing. Each block contains a hash of the previous block, creating an immutable chain. Changing any block changes its hash, breaking the chain. This property makes blockchains tamper-evident.',
      'Version control systems use hashes as identifiers. Git generates SHA-1 hashes for commits, files, and trees. These hashes uniquely identify content. Identical content produces identical hashes, enabling efficient storage and comparison.',
    ],
  },
  {
    title: 'Best practices for hash generation',
    body: [
      'Use SHA-256 or stronger algorithms for security. Avoid MD5 and SHA-1 for security-critical applications. These algorithms have known vulnerabilities. SHA-256 provides adequate security for most use cases.',
      'Salt passwords before hashing. Adding random data (salt) to passwords before hashing prevents rainbow table attacks. Each user should have a unique salt. Store salts alongside hashed passwords.',
      'Use key derivation functions for passwords. PBKDF2, bcrypt, and Argon2 are designed for password hashing. These functions are intentionally slow, making brute-force attacks impractical. Simple hash functions are too fast for password security.',
      'Verify hash integrity in secure channels. When comparing hashes for verification, obtain the expected hash through a secure channel. Attackers who can modify files can also modify published hashes.',
      'Understand hash limitations. Hashes verify integrity but not authenticity. An attacker can create a file with a specific hash. Digital signatures provide authenticity. Use hashes with signatures for complete verification.',
    ],
  },
];

const faqs = [
  { question: 'Can I reverse a hash to get the original text?', answer: 'No. Hashes are one-way functions. You cannot reverse them to obtain the original input. This is a fundamental property of cryptographic hashes.' },
  { question: 'Why is MD5 not available?', answer: 'MD5 is cryptographically broken and should not be used. Modern browsers do not provide MD5 in the Web Crypto API. Use SHA-256 instead.' },
  { question: 'Are these hashes secure for passwords?', answer: 'For password storage, use specialized functions like bcrypt or Argon2. Simple hashes are too fast and vulnerable to brute-force attacks.' },
  { question: 'Will the same text always produce the same hash?', answer: 'Yes. Hash functions are deterministic. The same input always produces the same output hash.' },
];

export default function Home() {
  return (
    <div className="bg-grid-slate min-h-screen">
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex flex-col gap-1">
            <a className="text-2xl font-semibold tracking-tight text-white" href="/">Hash Generator</a>
            <p className="text-sm text-slate-400">Generate cryptographic hashes</p>
          </div>
          <nav className="flex items-center gap-4 text-sm text-slate-300">
            <a className="transition hover:text-white" href="/">Home</a>
            <a className="transition hover:text-white" href="mailto:support@lightning.studio">Support</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <HashGeneratorTool />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {featurePillars.map((pillar) => (
            <div key={pillar.title} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
              <h3 className="mb-2 text-lg font-semibold text-white">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{pillar.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 space-y-12">
          <h2 className="text-3xl font-semibold text-white">In-depth guide</h2>
          {seoContent.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-xl font-semibold text-white">{section.title}</h3>
              <div className="space-y-4">
                {section.body.map((paragraph, idx) => {
                  const linkMatch = paragraph.match(/\[Hash Generator\]/);
                  if (linkMatch) {
                    const parts = paragraph.split('[Hash Generator]');
                    return (
                      <p key={idx} className="leading-relaxed text-slate-300">
                        {parts[0]}
                        <a href="https://toolsvana.com/tool/hash-generator" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors underline decoration-cyan-400/30 hover:decoration-cyan-300">Hash Generator</a>
                        {parts[1]}
                      </p>
                    );
                  }
                  return <p key={idx} className="leading-relaxed text-slate-300">{paragraph}</p>;
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <h2 className="mb-8 text-3xl font-semibold text-white">Frequently asked questions</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
                <h3 className="mb-2 text-lg font-semibold text-white">{faq.question}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <footer className="mt-16 border-t border-white/10 bg-slate-950/80 py-8 text-center text-sm text-slate-400">
        <p>All processing happens locally in your browser. Powered by Lightning Studio.</p>
      </footer>
    </div>
  );
}
