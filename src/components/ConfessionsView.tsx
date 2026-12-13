import { ScriptureLink } from './ScriptureLink';
import { ReaderSettings } from '../types/devotional';

const confessions = [
  { text: 'My Father loves me with the love He has for Jesus. I can rejoice in that love every day.', passages: ['John 17:23'] },
  { text: 'God has forgiven my sins. I can live free from guilt.', passages: ['1 John 1:9', 'Hebrews 8:12'] },
  { text: 'I can ask my Father to fill me with the Holy Spirit and give me strength for what He asks of me.', passages: ['Luke 11:13'] },
  { text: 'God has set the limits of my circumstances. I can be content where He has placed me.', passages: ['Acts 17:26', 'Hebrews 13:5'] },
  { text: 'Every command God gives is for my good. I want to obey each one.', passages: ['1 John 5:3', 'Deuteronomy 10:13'] },
  { text: 'God is sovereign over the people and events that touch my life. I can give thanks in every circumstance.', passages: ['Romans 8:28'] },
  { text: 'Jesus has freed me from Satan’s power. With the Lord as my helper, I can face each day without fear.', passages: ['Hebrews 2:14-15', 'Hebrews 13:6'] },
  { text: 'God wants to bless others through me. I trust Him to make me a blessing.', passages: ['Genesis 12:2', 'Galatians 3:14'] },
];

const fontSizes = { sm: 'text-sm', base: 'text-base', lg: 'text-lg', xl: 'text-xl' };

export function ConfessionsView({ settings }: { settings: ReaderSettings }) {
  return (
    <section aria-labelledby="confessions-title" className="space-y-5">
      <header className="space-y-2">
        <h2 id="confessions-title" className="text-2xl font-bold">Eight Daily Confessions</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Paraphrased from Zac Poonen’s{' '}
          <a
            className="font-medium text-amber-700 underline underline-offset-2 dark:text-amber-400"
            href="https://www.cfcindia.com/wftw/i-believe-therefore-i-confess"
            target="_blank"
            rel="noopener noreferrer"
          >
            I Believe – Therefore I Confess
          </a>
          .
        </p>
      </header>
      <ol className="list-decimal space-y-4 rounded-2xl border border-slate-200 bg-white py-5 pl-10 pr-5 marker:font-semibold marker:text-amber-700 dark:border-slate-800 dark:bg-slate-900 dark:marker:text-amber-400 sepia-theme:bg-amber-50">
        {confessions.map(({ text, passages }) => (
          <li key={passages[0]} className="space-y-2 pl-1">
            <p className={`leading-relaxed ${settings.fontFamily === 'serif' ? 'font-serif' : 'font-sans'} ${fontSizes[settings.fontSize]}`}>
              {text}
            </p>
            <div className="flex flex-wrap gap-2">
              {passages.map((passage) => (
                <ScriptureLink key={passage} passage={passage} translation={settings.bibleTranslation} />
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
