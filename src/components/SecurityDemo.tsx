import {
  ArrowRight,
  CheckCircle2,
  Eye,
  FileSignature,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Skull,
  Zap,
} from 'lucide-react';

interface SecurityDemoProps {
  activeScenario: 'A' | 'B';
  onSelectScenario: (scenario: 'A' | 'B') => void;
}

export function SecurityDemo({ activeScenario, onSelectScenario }: SecurityDemoProps) {
  return (
    <section id="security-lab" className="space-y-8">
      {/* Educational Intro: How Malicious Sites Abuse User Trust */}
      <div className="t-card rounded-2xl p-6 sm:p-8">
        <span className="t-eyebrow-lime">CYBERSECURITY DEMONSTRATION</span>
        <h2 className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl">
          How malicious airdrop sites{' '}
          <span className="text-[#d3f372]">abuse user trust.</span>
        </h2>

        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#cecece]">
          Connecting your wallet is safe by itself—it only reveals your public address. Phishing
          sites exploit this by letting you connect normally first, then creating urgency to trick
          you into authorizing a dangerous transaction.
        </p>

        {/* 3-Step Visual Attack Lifecycle */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-[#d3f372]/30 bg-[#141414] p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold text-[#d3f372]">
                STEP 1 • SAFE
              </span>
              <Eye className="h-4 w-4 text-[#d3f372]" />
            </div>
            <h3 className="mt-2.5 font-display text-base font-medium text-white">
              Innocent Connection
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9a9a9a]">
              The site asks to connect your wallet. Your wallet only shares your public key. Zero
              funds can move at this stage.
            </p>
          </div>

          <div className="rounded-xl border border-amber-400/30 bg-[#141414] p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold text-amber-300">
                STEP 2 • BAIT
              </span>
              <Zap className="h-4 w-4 text-amber-300" />
            </div>
            <h3 className="mt-2.5 font-display text-base font-medium text-white">
              Fake Rewards &amp; Urgency
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9a9a9a]">
              The site shows a huge fake allocation and claims you must &ldquo;verify
              ownership&rdquo; before the pool closes.
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/35 bg-[#141414] p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold text-rose-400">
                STEP 3 • TRAP
              </span>
              <Skull className="h-4 w-4 text-rose-400" />
            </div>
            <h3 className="mt-2.5 font-display text-base font-medium text-white">
              Malicious Authorization
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9a9a9a]">
              A wallet popup requests a transaction signature that transfers SOL/tokens or grants{' '}
              <code className="text-rose-300">Approve</code> /{' '}
              <code className="text-rose-300">SetAuthority</code>.
            </p>
          </div>
        </div>
      </div>

      {/* Scenario A vs Scenario B */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Scenario A: Legitimate */}
        <div
          onClick={() => onSelectScenario('A')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onSelectScenario('A')}
          className={`cursor-pointer rounded-2xl p-6 transition-all sm:p-7 ${
            activeScenario === 'A' ? 't-card-lime' : 't-card opacity-85 hover:opacity-100'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#d3f372]">
              <ShieldCheck className="h-3.5 w-3.5" />
              SCENARIO A • LEGITIMATE
            </span>
            {activeScenario === 'A' && (
              <span className="font-mono text-[11px] text-[#d3f372]">ACTIVE</span>
            )}
          </div>

          <h3 className="mt-4 font-display text-xl font-medium text-white">
            Legitimate Read-Only Connection
          </h3>
          <p className="mt-2 text-sm text-[#9a9a9a]">
            User connects wallet. Website reads public wallet information only—no transaction is
            authorized.
          </p>

          <div className="mt-5 space-y-2.5 rounded-xl border border-white/10 bg-[#0b0c0b] p-4 font-mono text-xs">
            <div className="flex items-center justify-between text-[#d3f372]">
              <span>1. wallet.connect()</span>
              <span>PUBLIC KEY ONLY</span>
            </div>
            <div className="flex items-center justify-between text-[#cecece]">
              <span>2. connection.getBalance(pubkey)</span>
              <span>READ-ONLY RPC</span>
            </div>
            <div className="flex items-center justify-between text-[#cecece]">
              <span>3. connection.getParsedTokenAccountsByOwner()</span>
              <span>READ-ONLY RPC</span>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[#d3f372]">
              <span>4. Signature Requested?</span>
              <span className="font-bold">NONE (SAFE)</span>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-[#cecece]">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#d3f372]" />
            <span>Assets cannot leave your wallet during Scenario A.</span>
          </div>
        </div>

        {/* Scenario B: Simulated Malicious */}
        <div
          onClick={() => onSelectScenario('B')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onSelectScenario('B')}
          className={`cursor-pointer rounded-2xl p-6 transition-all sm:p-7 ${
            activeScenario === 'B' ? 't-card-danger' : 't-card opacity-90 hover:opacity-100'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-rose-400">
              <ShieldAlert className="h-3.5 w-3.5" />
              SCENARIO B • SIMULATED PHISHING
            </span>
            {activeScenario === 'B' && (
              <span className="font-mono text-[11px] text-rose-400">ACTIVE</span>
            )}
          </div>

          <h3 className="mt-4 font-display text-xl font-medium text-white">
            Simulated Malicious &ldquo;Airdrop Verification&rdquo;
          </h3>
          <p className="mt-2 text-sm text-[#9a9a9a]">
            A phishing site disguises a token-draining instruction as &ldquo;Airdrop
            Verification&rdquo;. Inspect the simulated transaction preview below.
          </p>

          <div className="mt-5 rounded-xl border border-rose-500/35 bg-[#0b0c0b] p-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="font-mono text-[11px] font-semibold uppercase text-rose-400">
                Simulated Transaction Preview (Fictional)
              </span>
              <span className="rounded-full bg-rose-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-rose-300">
                HIGH RISK
              </span>
            </div>

            <div className="mt-3 space-y-2 font-mono text-xs">
              <div className="flex justify-between text-[#cecece]">
                <span className="text-[#9a9a9a]">Claimed Purpose:</span>
                <span className="text-amber-300">&ldquo;Verify Airdrop Claim&rdquo;</span>
              </div>
              <div className="flex justify-between text-[#cecece]">
                <span className="text-[#9a9a9a]">Actual Instruction:</span>
                <span className="font-bold text-rose-400">SPL Approve / Transfer</span>
              </div>
              <div className="flex justify-between text-[#cecece]">
                <span className="text-[#9a9a9a]">Fictitious Spender:</span>
                <span className="text-rose-300">BadActor...9xQ2 (Simulated)</span>
              </div>
              <div className="flex justify-between text-[#cecece]">
                <span className="text-[#9a9a9a]">Simulated Impact:</span>
                <span className="font-bold text-rose-400">-12.50 SOL &amp; -1,240 USDC</span>
              </div>
            </div>

            <div className="mt-4 rounded-lg border border-amber-400/25 bg-[#141414] p-3 text-xs leading-relaxed text-[#cecece]">
              <strong className="text-amber-300">Educational Warning:</strong> Never approve a
              transaction showing outgoing asset transfers or unknown authority changes when
              claiming an airdrop. Nothing is ever sent in this demo.
            </div>
          </div>
        </div>
      </div>

      {/* Comparison: Connecting vs Signing vs Authorizing Transaction */}
      <div className="t-card rounded-2xl p-6 sm:p-8">
        <h3 className="font-display text-xl font-medium text-white">
          Connect vs. Sign Message vs. Authorize Transaction
        </h3>
        <p className="mt-1 text-sm text-[#9a9a9a]">
          Understanding what each wallet prompt can and cannot do is your strongest defense.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-[#d3f372]/30 bg-[#141414] p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#d3f372]">
              <Lock className="h-4 w-4" />
              <span>1. Connecting Wallet</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#cecece]">
              Shares only your <strong>public address</strong> so the app can display your identity
              and read public balances.
            </p>
            <div className="mt-3 inline-block rounded-full border border-[#d3f372]/35 px-2.5 py-0.5 font-mono text-[10px] text-[#d3f372]">
              CANNOT MOVE FUNDS
            </div>
          </div>

          <div className="rounded-xl border border-amber-400/30 bg-[#141414] p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
              <FileSignature className="h-4 w-4" />
              <span>2. Signing a Message</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#cecece]">
              Proves you own an address (e.g., login). Safe only when the text is human-readable
              plain text—never sign blind hex payloads.
            </p>
            <div className="mt-3 inline-block rounded-full border border-amber-400/35 px-2.5 py-0.5 font-mono text-[10px] text-amber-300">
              VERIFY TEXT FIRST
            </div>
          </div>

          <div className="rounded-xl border border-rose-500/35 bg-[#141414] p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-rose-400">
              <ArrowRight className="h-4 w-4" />
              <span>3. Authorizing a Transaction</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#cecece]">
              Executes on-chain instructions: can transfer SOL/tokens, delegate spending{' '}
              <code>Approve</code>, or change account authority.
            </p>
            <div className="mt-3 inline-block rounded-full border border-rose-500/35 px-2.5 py-0.5 font-mono text-[10px] text-rose-400">
              CAN DRAIN ASSETS
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
