import type { EntropyCalculationResult, EntropyEngineType } from '../utils/entropy';
import { Calculator, Cpu, Hash, AlertTriangle } from 'lucide-react';

interface EntropyDisplayProps {
  entropyResult: EntropyCalculationResult | null;
  selectedEngine: EntropyEngineType;
  onEngineChange: (engine: EntropyEngineType) => void;
  lang: 'it' | 'en';
}

export const EntropyDisplay: React.FC<EntropyDisplayProps> = ({
  entropyResult,
  selectedEngine,
  onEngineChange,
  lang,
}) => {
  const isIt = lang === 'it';
  const isComplete = entropyResult?.isComplete ?? false;

  return (
    <div className="panel" style={{ padding: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 600 }}>
          <Calculator size={20} color="var(--accent)" />
          {isIt ? 'Limite di entropia del mazzo' : 'Deck entropy limit'}
        </h3>

        {/* Engine Switcher */}
        <div className="segmented-control">
          <button
            className={selectedEngine === 'factoradic' ? 'active' : ''}
            onClick={() => onEngineChange('factoradic')}
          >
            {isIt ? 'Factoradic 52!' : 'Factoradic 52!'}
          </button>
          <button
            className={selectedEngine === 'sha256_string' ? 'active' : ''}
            onClick={() => onEngineChange('sha256_string')}
          >
            {isIt ? 'SHA-256 String' : 'SHA-256 String'}
          </button>
        </div>
      </div>

      {/* Info Stats Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '12px',
          marginBottom: '1rem',
        }}
      >
        <div style={{ background: 'var(--bg-elevated)', padding: '14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
            {isIt ? 'Massimo teorico (52 carte)' : 'Theoretical maximum (52 cards)'}
          </div>
          <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
            {isIt ? '225,58 bit' : '225.58 bits'}
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', marginTop: '4px' }}>
            {isIt ? 'Se tutti gli ordini sono equiprobabili. Non è una misura della mescolata.' : 'If all orders are equally likely. This does not measure your shuffle.'}
          </div>
        </div>

        <div style={{ background: 'var(--bg-elevated)', padding: '14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
            {isIt ? 'Input BIP-39 (12 / 24 parole)' : 'BIP-39 input (12 / 24 words)'}
          </div>
          <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>
            128 / 256 Bits
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            {isIt ? 'SHA-256 e checksum non aggiungono entropia.' : 'SHA-256 and the checksum add no entropy.'}
          </div>
        </div>

        <div style={{ background: 'var(--bg-elevated)', padding: '14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
            {isIt ? 'Stato Algoritmo' : 'Algorithm State'}
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 700, color: isComplete ? 'var(--ok)' : 'var(--accent)' }}>
            {isComplete ? (isIt ? 'Permutazione Completa' : 'Full Permutation') : (isIt ? 'In Attesa carte' : 'Awaiting cards')}
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', marginTop: '4px' }}>
            {selectedEngine === 'factoradic'
              ? (isIt ? 'Codice di Lehmer 100% deterministico' : '100% deterministic Lehmer code')
              : (isIt ? 'Hash SHA-256 stringa canonica' : 'SHA-256 canonical string hash')}
          </div>
        </div>
      </div>

      {/* Deep Math Details */}
      {entropyResult && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {!isComplete && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              fontSize: '0.78rem', color: 'var(--text-secondary)',
              background: 'var(--bg-elevated)', padding: '8px 12px',
              borderRadius: 'var(--radius-sm)', border: '1px dashed var(--border-subtle)',
            }}>
              <AlertTriangle size={14} color="var(--accent)" style={{ flexShrink: 0 }} />
              <span>
                {isIt
                  ? 'Il digest è solo un’anteprima. Per generare le parole servono tutte e 52 le carte.'
                  : 'This digest is a preview only. All 52 cards are needed to generate the words.'}
              </span>
            </div>
          )}
          {selectedEngine === 'factoradic' && isComplete && entropyResult.lehmerRankBigInt && (
            <div style={{ background: 'var(--bg-elevated)', padding: '14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--accent)', marginBottom: '6px', fontWeight: 600 }}>
                <Cpu size={14} />
                <span>{isIt ? 'Rango di Lehmer / Factoradic (Decimal BigInt):' : 'Factoradic / Lehmer Rank (Decimal BigInt):'}</span>
              </div>
              <div className="mono-data" style={{ color: 'var(--text-primary)', wordBreak: 'break-all', opacity: 0.85 }}>
                {entropyResult.lehmerRankBigInt}
              </div>
            </div>
          )}

          <div style={{ background: 'var(--bg-elevated)', padding: '14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600 }}>
              <Hash size={14} />
              <span>{isIt ? 'Digest SHA-256 (256 bit, esadecimale):' : 'SHA-256 digest (256 bits, hexadecimal):'}</span>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-primary)', wordBreak: 'break-all', fontWeight: 600, opacity: 0.9 }}>
              {entropyResult.entropyHex}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
