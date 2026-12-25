// End-to-end test: start `vite preview`, klik door de hele app en test offline gebruik.
// Gebruik: npm run build && npm run e2e
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
const { chromium, devices } = createRequire(import.meta.url)('playwright');

const PORT = 4173;
const BASE = `http://localhost:${PORT}/`;
const SHOTS = process.env.SHOTS_DIR;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'pipe' });
await new Promise((res, rej) => {
  const t = setTimeout(() => rej(new Error('preview start timeout')), 20000);
  server.stdout.on('data', (d) => d.toString().includes('localhost') && (clearTimeout(t), res()));
});

let failures = 0;
const ok = (cond, msg) => {
  if (cond) console.log('  ✓', msg);
  else {
    failures++;
    console.log('  ✗', msg);
  }
};
const browser = await chromium.launch();
const ctx = await browser.newContext({ ...devices['iPhone 13'], serviceWorkers: 'allow' });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && !m.text().includes('favicon') && errors.push(m.text()));

const shot = async (name) => SHOTS && page.screenshot({ path: `${SHOTS}/${name}.png` });
const progress = () => page.evaluate(() => JSON.parse(localStorage.getItem('papia-progress-v1') || '{}'));

/** Beantwoord vragen tot het eindscherm verschijnt. */
let judgeSeen = 0;
async function playRun(maxSteps = 60) {
  const any = '[data-testid=finish], [data-testid=mc-option], [data-testid=match-L], [data-testid=build-token], [data-testid=translate-input], [data-testid=order-line], [data-testid=judge-option]';
  for (let i = 0; i < maxSteps; i++) {
    await page.locator(any).first().waitFor({ timeout: 5000 });
    if (await page.locator('[data-testid=finish]').count()) return true;
    if (await page.locator('[data-testid=mc-option]').count()) {
      await page.locator('[data-testid=mc-option]').first().click();
    } else if (await page.locator('[data-testid=judge-option]').count()) {
      // Afwisselend goed en fout antwoorden.
      const want = i % 3 === 0 ? 'false' : 'true';
      await page.locator(`[data-testid=judge-option][data-correct="${want}"]`).click();
      judgeSeen++;
    } else if (await page.locator('[data-testid=match-L]').count()) {
      const ids = await page.locator('[data-testid=match-L]:not([disabled])').evaluateAll((els) => els.map((e) => e.dataset.pair));
      // Eén foute poging om de foutregistratie te testen, daarna alles goed.
      if (ids.length > 1) {
        await page.locator(`[data-testid=match-L][data-pair="${ids[0]}"]`).click();
        await page.locator(`[data-testid=match-R][data-pair="${ids[1]}"]`).click();
        await page.waitForTimeout(550);
      }
      for (const id of ids) {
        await page.locator(`[data-testid=match-L][data-pair="${id}"]`).click();
        await page.locator(`[data-testid=match-R][data-pair="${id}"]`).click();
      }
    } else if (await page.locator('[data-testid=order-line]').count()) {
      // Klik de regels in de juiste volgorde (data-index = juiste positie).
      const n = await page.locator('[data-testid=order-line]').count();
      for (let k = 0; k < n; k++) await page.locator(`[data-testid=order-line][data-index="${k}"]`).click();
      await page.locator('[data-testid=check]').click();
      if (!(await page.locator('[data-testid=feedback]').textContent()).includes('Bon!')) throw new Error('volgorde in juiste orde werd fout gerekend');
    } else if (await page.locator('[data-testid=build-token]').count()) {
      await page.locator('[data-testid=build-token]').first().click();
      await page.locator('[data-testid=check]').click();
    } else if (await page.locator('[data-testid=translate-input]').count()) {
      await page.locator('[data-testid=translate-input]').fill('test');
      await page.locator('[data-testid=check]').click();
    }
    await page.locator('[data-testid=next]').click({ timeout: 3000 });
  }
  return !!(await page.locator('[data-testid=finish]').count());
}

/** Speel een chatgesprek; optioneel eerst één fout antwoord. */
async function playChat(makeMistake) {
  let mistake = makeMistake;
  for (let i = 0; i < 40; i++) {
    await page.locator('[data-testid=chat-option], [data-testid=chat-finished]').first().waitFor({ timeout: 6000 });
    if (await page.locator('[data-testid=chat-finished]').count()) break;
    if (mistake) {
      await page.locator('[data-testid=chat-option][data-correct="0"]').first().click();
      mistake = false;
      if (!(await page.locator('[data-testid=chat-hint]').isVisible())) return false;
    }
    await page.locator('[data-testid=chat-option][data-correct="1"]').click();
    await page.waitForTimeout(150);
  }
  const ok = await page.locator('[data-testid=chat-finished]').isVisible();
  if (ok) await page.locator('[data-testid=chat-done]').click();
  return ok;
}

try {
  console.log('Dashboard');
  await page.goto(BASE);
  await page.getByRole('heading', { name: 'Vandaag' }).waitFor();
  ok(await page.locator('[data-testid=streak]').isVisible(), 'streak zichtbaar');
  ok(await page.locator('[data-testid=word-of-the-day]').isVisible(), 'woord van de dag zichtbaar');
  await shot('01-dashboard');

  console.log('Les 1');
  await page.goto(BASE + '#/lessen');
  ok((await page.locator('[data-testid=lesson-link]').count()) >= 45, 'minstens 45 lessen');
  await page.locator('[data-testid=lesson-link]').first().click();
  await shot('02-les-intro');
  await page.locator('[data-testid=start-lesson]').click();
  await shot('03-les-vraag');
  ok(await playRun(), 'les doorlopen tot eindscherm');
  await shot('04-les-klaar');
  let p = await progress();
  ok(p.completedLessons?.['l-01'], 'les 1 opgeslagen als voltooid');
  ok(p.xp > 0 && p.streak === 1, `XP (${p.xp}) en streak (${p.streak}) opgeslagen`);
  ok(Object.values(p.items).some((s) => s.wrong > 0), 'fouten geregistreerd in herhalingssysteem');
  await page.locator('[data-testid=done]').click();

  console.log('Oefenmodi');
  for (const mode of ['mix', 'reply', 'order', 'blocks', 'grammar', 'judge', 'ezelsbrug', 'mc', 'match', 'build', 'translate']) {
    await page.goto(BASE + '#/oefenen');
    await page.locator(`[data-testid=mode-${mode}]`).click();
    if (mode === 'translate') await shot('05-vertalen');
    if (mode === 'build') await shot('06-zinnen-bouwen');
    if (mode === 'match') await shot('07-verbinden');
    ok(await playRun(), `oefenmodus ${mode} werkt`);
  }
  await page.goto(BASE + '#/oefenen');
  await page.locator('[data-testid=cat-voetbal]').click();
  await page.locator('[data-testid=mode-mc]').click();
  ok(await playRun(), 'categoriefilter voetbal werkt');

  console.log('Herhalingsmodus');
  await page.goto(BASE + '#/oefenen');
  await page.locator('[data-testid=review-mode]').click();
  await shot('08-herhaling');
  ok(await playRun(), 'herhalingsmodus doorlopen');
  p = await progress();
  const today = Object.keys(p.activity)[0];
  ok(p.activity[today].reviews >= 1, 'herhaling gelogd voor dagplan');

  console.log('Flitskaarten');
  await page.goto(BASE + '#/kaarten');
  await page.locator('[data-testid=direction]').click();
  for (let i = 0; i < 10; i++) {
    await page.locator('[data-testid=flashcard]').click();
    await page.waitForTimeout(150);
    if (i === 0) await shot('09-flitskaart');
    await page.locator(i % 3 ? '[data-testid=card-known]' : '[data-testid=card-unknown]').click();
    await page.waitForTimeout(300);
  }
  ok(await page.locator('[data-testid=cards-finished]').isVisible(), 'stapel van 10 kaarten afgerond');
  await page.locator('[data-testid=cards-restart]').click();
  ok(await page.locator('[data-testid=flashcard]').isVisible(), 'nieuwe stapel gestart');

  console.log('Grammatica');
  console.log('Zinsbouw');
  await page.goto(BASE + '#/grammatica');
  await page.locator('[data-testid=grammar-structure]').click();
  await page.locator('[data-testid=blueprint]').waitFor();
  ok((await page.locator('[data-testid=step-count]').textContent()) === '1/8', 'bouwstappen beginnen bij 1');
  const s1 = await page.locator('[data-testid=step-sentence]').textContent();
  for (let k = 0; k < 7; k++) await page.locator('[data-testid=step-next]').click();
  ok((await page.locator('[data-testid=step-count]').textContent()) === '8/8', 'alle bouwstappen doorlopen');
  ok(await page.locator('[data-testid=step-next]').isDisabled(), 'laatste stap: volgende uitgeschakeld');
  await page.locator('[data-testid=step-prev]').click();
  ok((await page.locator('[data-testid=step-sentence]').textContent()) !== s1, 'stap terug werkt');
  await page.locator('[data-testid=toggle-analysed]').click();
  ok((await page.locator('[data-testid=analysed-sentence]').count()) >= 20, 'alle ontlede zinnen getoond');
  ok((await page.locator('[data-testid=structure-topic]').count()) === 10, '10 zinsbouw-onderwerpen');
  await page.locator('[data-testid=step-prev]').scrollIntoViewIfNeeded();
  await shot('10e-zinsbouw');
  await page.locator('[data-testid=practice-blocks]').click();
  await page.locator('[data-testid=build-token]').first().waitFor();
  ok(await page.locator('text=Bouw de zin met blokken').isVisible(), 'blokkenoefening geopend');
  await page.locator('[data-testid=build-token]').first().click();
  await page.locator('[data-testid=check]').click();
  ok(await page.locator('[data-testid=block-roles]').isVisible(), 'rollen van de blokken getoond na controle');
  await shot('10f-blokken');
  await page.goto(BASE + '#/grammatica');
  ok((await page.locator('[data-testid=grammar-link]').count()) === 40, '40 grammatica-onderwerpen');
  ok((await page.locator('main h2, h2').filter({ hasText: 'Voorzetsels' }).count()) === 1, 'grammatica gegroepeerd');
  await shot('10a-grammatica-overzicht');
  await page.locator('[data-testid=grammar-mnemonics]').click();
  await page.locator('[data-testid=group-mnemonic]').first().waitFor();
  ok((await page.locator('[data-testid=group-mnemonic]').count()) >= 6, 'groeps-ezelsbruggetjes getoond');
  ok(await page.locator('[data-testid=group-mnemonic-body]').isVisible(), 'eerste geheugensteun open');
  await page.locator('[data-testid=group-mnemonic] button', { hasText: 'NA – DI – PA – KU' }).click();
  ok((await page.locator('[data-testid=group-mnemonic-body]').textContent()).includes('KUmpel'), 'voorzetsels-ezelsbrug opent');
  ok((await page.locator('[data-testid=mnemo-card]').count()) === 40, '40 ezelsbruggetjes-kaarten');
  await page.locator('[data-testid=mnemo-card]').first().click();
  await page.waitForTimeout(400);
  ok(await page.locator('.flip-inner.flipped').count() === 1, 'kaart draait om');
  await shot('10b-ezelsbruggetjes');
  await page.locator('[data-testid=mnemo-quiz]').click();
  ok(await playRun(), 'ezelsbruggetjes-quiz doorlopen');
  await page.goto(BASE + '#/grammatica/mas');
  await page.locator('[data-testid=grammar-quiz]').click();
  await page.locator('[data-testid=judge-option], [data-testid=mc-option], [data-testid=translate-input]').first().waitFor();
  await shot('10c-grammatica-quiz');
  ok(await playRun(), 'quiz nieuw onderwerp (mas) doorlopen');
  ok(judgeSeen > 0, `goed/fout-vragen beantwoord (${judgeSeen})`);
  await page.goto(BASE + '#/oefen/judge');
  await page.locator('[data-testid=judge-option]').first().waitFor();
  await page.locator('[data-testid=judge-option][data-correct=false]').click();
  ok(await page.locator('[data-testid=feedback]').textContent().then((x) => x.includes('Niet helemaal')), 'fout oordeel geeft uitleg');
  await shot('10d-goed-of-fout');
  await page.goto(BASE + '#/grammatica');
  await page.goto(BASE + '#/grammatica/pasobra');
  ok((await page.locator('[data-testid=mnemonic]').textContent()).length > 10, 'ezelsbruggetje getoond');
  await shot('10-grammatica');
  await page.locator('[data-testid=grammar-learned]').click();
  p = await progress();
  ok(p.studiedGrammar.includes('pasobra'), 'grammatica als geleerd gemarkeerd');
  await page.locator('[data-testid=grammar-quiz]').click();
  ok(await playRun(), 'grammaticaquiz doorlopen');

  console.log('Gesprekken');
  await page.goto(BASE + '#/gesprekken');
  ok((await page.locator('[data-testid=conversation-link]').count()) >= 15, 'minstens 15 gesprekken');
  await page.locator('[data-testid=conversation-link]').nth(1).click();
  await page.locator('[data-testid=toggle-practice]').click();
  const hidden = await page.locator('[data-testid=hidden-line]').count();
  ok(hidden > 0, 'oefenmodus verbergt eigen zinnen');
  await page.locator('[data-testid=hidden-line]').first().click();
  ok((await page.locator('[data-testid=hidden-line]').count()) === hidden - 1, 'zin onthuld na tikken');
  await page.locator('[data-testid=toggle-nl]').click();
  await shot('11-gesprek');
  await page.locator('[data-testid=conversation-done]').click();
  p = await progress();
  ok(p.conversationsDone.length === 1, 'gesprek afgerond opgeslagen');
  await page.locator('[data-testid=conversation-play]').click();
  ok(await playChat(true), 'gesprek gespeeld (met één fout antwoord)');
  await shot('11b-chat');

  await page.goto(BASE + '#/gesprekken/c-telefoon');
  await page.locator('[data-testid=conversation-order]').click();
  await shot('16-volgorde');
  ok(await playRun(), 'gesprek op volgorde gezet (3 rondes)');

  console.log('Gespreksbasis');
  await page.goto(BASE + '#/gespreksbasis');
  ok((await page.locator('[data-testid=basics-conversation]').count()) >= 6, 'oefengesprekken op gespreksbasis');
  await shot('14-gespreksbasis');
  await page.locator('[data-testid=basics-conversation]').first().click();
  await page.locator('[data-testid=conversation-play]').click();
  ok(await playChat(false), 'basisgesprek gespeeld zonder fouten');
  await page.goto(BASE + '#/gespreksbasis');
  await page.locator('[data-testid=basics-reply]').click();
  await page.locator('[data-testid=mc-option], [data-testid=translate-input]').first().waitFor();
  await shot('15-wat-antwoord-je');
  ok(await playRun(), 'oefening "Wat antwoord je?" doorlopen');
  await page.goto(BASE + '#/les/l-24');
  ok(await page.locator('[data-testid=lesson-responses]').isVisible(), 'les 24 toont "Zo reageer je"');
  await page.locator('[data-testid=start-lesson]').click();
  ok(await playRun(), 'les 24 (gesprek beginnen) doorlopen');
  p = await progress();
  ok(p.completedLessons['l-24'], 'les 24 voltooid');

  console.log('Audio');
  await page.goto(BASE + '#/audio');
  await page.getByRole('button', { name: 'Afspelen', exact: true }).click();
  await page.waitForTimeout(700);
  const audioState = await page.evaluate(() => {
    const a = document.querySelector('audio');
    return { paused: a.paused, t: a.currentTime, err: !!a.error };
  });
  ok(!audioState.err && !audioState.paused && audioState.t > 0, `MP3 speelt af (t=${audioState.t.toFixed(2)})`);
  await page.getByRole('button', { name: 'Pauzeren' }).click();
  ok(await page.evaluate(() => document.querySelector('audio').paused), 'pauzeren werkt');
  await page.getByRole('button', { name: 'Herhalen aan/uit' }).click();
  ok(await page.evaluate(() => document.querySelector('audio').loop), 'herhalen (loop) aan');
  await page.getByRole('button', { name: 'Opnieuw afspelen' }).click();
  await page.waitForTimeout(300);
  ok(!(await page.evaluate(() => document.querySelector('audio').paused)), 'opnieuw afspelen werkt');
  await page.getByRole('button', { name: 'Afspeelsnelheid' }).click();
  ok((await page.evaluate(() => document.querySelector('audio').playbackRate)) === 0.75, 'snelheid 0.75×');
  await shot('12-audio');

  console.log('Voortgang & instellingen');
  await page.goto(BASE + '#/voortgang');
  await page.locator('[data-testid=daily-goal]').selectOption('100');
  p = await progress();
  ok(p.dailyGoal === 100, 'dagdoel aangepast');
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('[data-testid=export]').click()]);
  ok(download.suggestedFilename().startsWith('papia-voortgang'), 'export download');
  await shot('13-voortgang');
  await page.goto(BASE + '#/controle');
  ok((await page.locator('[data-testid=flag-item]').count()) > 10, 'lijst met te controleren vertalingen');
  await page.goto(BASE + '#/voortgang');
  const badgesOn = await page.locator('[data-testid=badges] [data-unlocked="1"]').count();
  ok(badgesOn >= 2, `badges ontgrendeld (${badgesOn})`);
  await page.locator('[data-testid=badges]').scrollIntoViewIfNeeded();
  await shot('17-badges');

  console.log('Persistentie');
  const xpBefore = (await progress()).xp;
  await page.reload();
  ok((await progress()).xp === xpBefore, 'voortgang blijft na herladen');

  console.log('Offline');
  await page.goto(BASE);
  await page.evaluate(async () => {
    const reg = await navigator.serviceWorker.ready;
    return !!reg.active;
  });
  await page.waitForTimeout(1500);
  await ctx.setOffline(true);
  await page.reload();
  await page.getByRole('heading', { name: 'Vandaag' }).waitFor({ timeout: 5000 });
  ok(true, 'app laadt offline');
  await page.goto(BASE + '#/les/l-02');
  await page.locator('[data-testid=start-lesson]').click();
  ok(await playRun(), 'les offline doorlopen');
  await page.goto(BASE + '#/audio');
  await page.getByRole('button', { name: 'Afspelen', exact: true }).click();
  await page.waitForTimeout(700);
  ok(await page.evaluate(() => !document.querySelector('audio').paused && !document.querySelector('audio').error), 'MP3 speelt offline af');
  await ctx.setOffline(false);

  console.log('Reset');
  page.once('dialog', (d) => d.accept());
  await page.goto(BASE + '#/voortgang');
  await page.locator('[data-testid=reset]').click();
  ok((await progress()).xp === 0, 'voortgang gewist');

  ok(errors.length === 0, `geen JS-fouten in console${errors.length ? ': ' + errors.join(' | ') : ''}`);
} catch (e) {
  failures++;
  console.error('FOUT:', e);
  await shot('error');
} finally {
  await browser.close();
  server.kill();
}
console.log(failures ? `\n${failures} test(s) mislukt` : '\nAlle e2e-tests geslaagd');
process.exit(failures ? 1 : 0);
