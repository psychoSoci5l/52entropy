# 🔒 52Entropy — Domande Frequenti (FAQ)

## Matematica e Entropia

### Perché 24 parole non equivalgono a 256 bit di entropia?

Un mazzo da 52 carte distinte ha `52!` ordini possibili: `log₂(52!) ≈ 225,58` bit è il massimo teorico, raggiunto solo se tutti gli ordini sono equiprobabili. L'app non può stimare l'entropia della tua mescolata dall'ordine ottenuto.

Il [formato BIP-39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki#generating-the-mnemonic) codifica così l'input:

- **12 parole:** 128 bit di input (i primi 16 byte del digest) + 4 bit di checksum.
- **24 parole:** 256 bit di input (tutti i 32 byte del digest) + 8 bit di checksum.

In entrambi i casi hash e checksum sono deterministici: non aggiungono entropia. Il formato a 12 parole può rappresentare al massimo 128 bit di entropia prima di un'eventuale passphrase, ma un mazzo inserito per intero non garantisce quel livello. Con 24 parole ottenute da un solo mazzo il massimo teorico resta 225,58 bit, e la mescolata reale può fornirne meno.

### Cosa significa "Codice di Lehmer" / "Factoradic"?

È un sistema matematico che assegna un numero univoco a ogni possibile permutazione di un insieme. Per 52 carte, ogni permutazione ha un rango compreso tra `0` e `52! - 1`. Questo rango **codifica esattamente l'ordine** — non c'è perdita di informazione.

### Perché fate SHA-256 del rango invece di usarlo direttamente?

I bit più significativi del rango hanno una distribuzione non uniforme anche se tutti gli ordini del mazzo sono equiprobabili. SHA-256 fornisce un digest di lunghezza fissa da cui ricaviamo l'input del mnemonico. Non rende imprevedibile un ordine prevedibile e non garantisce 256 bit di entropia.

### Che differenza c'è tra Factoradic e SHA-256 String?

Factoradic applica SHA-256 alla rappresentazione del rango di Lehmer; SHA-256 String lo applica alla sequenza canonica delle carte. Entrambi sono deterministici e partono dallo stesso limite della sorgente. Per riprodurre le stesse parole, usa lo stesso ordine, lo stesso motore e lo stesso numero di parole.

---

## Sicurezza e Air-Gap

### Come faccio a essere sicuro che l'app non rubi il mio seed?

52Entropy è progettato per funzionare **completamente offline**:

1. **Zero chiamate di rete**: Il codice non fa mai `fetch()`, `XMLHttpRequest`, WebSocket, o beacon.
2. **Nessuna dipendenza CDN**: Dal 31 luglio 2026, tutti i font sono system-native (nessun Google Fonts).
3. **Single-file HTML**: Il build produce un unico file `.html` auto-contenuto (~250 KB).
4. **Codice open-source**: Ogni riga è ispezionabile su GitHub.

**Procedura di verifica consigliata:**
1. Clona il repository
2. Ispeziona il codice (in particolare `src/utils/bip39.ts` e `src/utils/entropy.ts`)
3. Esegui `npm run build`
4. Copia `dist/index.html` su una chiavetta USB
5. Apri il file su un computer **mai connesso a Internet**
6. Verifica il seed generato con un wallet hardware (Trezor, Coldcard, Ledger)

### L'app funziona su un computer air-gapped?

Sì. Il file `dist/index.html` è completamente auto-contenuto. Aprilo con qualsiasi browser moderno (Chromium, Firefox, Safari) su un computer senza connessione di rete. Non serve installare nulla.

### Posso usarla su iPhone?

Per consultare o provare l'interfaccia sì, ma **non è il dispositivo consigliato per creare un seed con fondi reali**: un iPhone normalmente connesso non soddisfa il modello air-gapped del progetto. Scarica l'HTML standalone dalla [pagina Releases](https://github.com/psychoSoci5l/52entropy/releases/latest), conservalo in File e verifica l'hash pubblicato; per la generazione reale trasferiscilo su un computer offline che controlli.

### Come posso verificare che il seed generato sia corretto?

1. **Test vector integrato**: L'app viene testata automaticamente contro i vettori ufficiali BIP-39 (abandon...about + TREZOR).
2. **Verifica con wallet hardware**: Inserisci la frase mnemonica nel tuo Coldcard/Trezor/Ledger e verifica che generi gli stessi indirizzi.
3. **Ian Coleman Tool**: Usa lo [strumento BIP-39 di Ian Coleman](https://iancoleman.io/bip39/) (offline!) per verificare i seed.

---

## Utilizzo Pratico

### Devo per forza inserire tutte e 52 le carte?

Sì, per generare il seed BIP-39 è necessario l'ordine completo del mazzo. La progress bar ti mostra quante carte hai inserito.

### Cosa succede se sbaglio l'ordine di una carta?

Il seed generato sarà completamente diverso — anche un solo errore produce una permutazione diversa e quindi un seed diverso. Usa i pulsanti **Undo** per correggere o **Reset** per ricominciare.

### Posso usare un mazzo parziale (es. 32 carte)?

No, 52Entropy è progettato per il mazzo standard da 52 carte (francese). Mazzi diversi (ramino, poker ridotto) non sono supportati perché la matematica del rango di Lehmer dipende dal numero esatto di carte.

### Il pulsante "Copia" mette il seed nella clipboard: è sicuro?

La clipboard di sistema è **leggibile da altre applicazioni** (su alcuni sistemi anche da app installate di terze parti). È un rischio noto e accettato di qualsiasi strumento desktop. Consigli:

1. Copia il seed **solo quando sei pronto a incollarlo** nel wallet.
2. Incolla, verifica, e **svuota la clipboard subito dopo** (copia un testo innocuo, es. una spazio).
3. Su computer air-gapped il rischio è minimo: non ci sono altre app di sync o condivisione.
4. Per il massimo della sicurezza, trascrivi le parole **a mano** invece di copiarle.

### L'export HTML contiene il mio seed?

No. Il file esportato viene **sanitizzato**: le parole rivelate, la passphrase e l'hex del master seed vengono rimossi prima del download. Il file esportato riparte nello stato mascherato iniziale — puoi verificarlo aprendolo: non contiene traccia del seed generato prima dell'export. Il test automatico `Export sanitization` nella suite Vitest copre questo comportamento.

### La passphrase BIP-39 (25ª parola) è obbligatoria?

No, è opzionale. La passphrase aggiunge un ulteriore strato di sicurezza: anche se qualcuno scopre le tue 12/24 parole, senza la passphrase non può accedere ai fondi. Scegli una passphrase **memorabile ma non banale**.

### Quale derivation path viene usato?

L'app mostra il **BIP-39 Master Seed** (512 bit). La derivazione degli indirizzi specifici (BIP-84 per Native SegWit `bc1q...`) dipende dal wallet che usi. Il derivation path standard per Native SegWit è `m/84'/0'/0'/0/0`.

---

## Sviluppo e Community

### Perché è stato creato 52Entropy?

L'idea originale è di **Giacomo Zucco** ([@giacomozucco](https://x.com/giacomozucco)), che ha osservato:

> *"Un mazzo di 52 carte ben mescolato ha più di 128 bit. Un tool che parte dal mazzo e genera seed sul device sarebbe top."*

52Entropy è l'implementazione open-source di questa visione.

### Posso contribuire?

Certo! Il progetto è MIT-licensed. Apri una issue o una PR su GitHub. Vedi [CONTRIBUTING.md](CONTRIBUTING.md).

### Come faccio a eseguire i test?

```bash
git clone https://github.com/52Entropy/52entropy.git
cd 52entropy
npm install
npx vitest run
```

I test includono:
- Verifica del rango di Lehmer (0 e 52!-1)
- Test vector BIP-39 ufficiali (3 vettori, mnemonico + seed)
- Parsing delle carte e gestione duplicati
