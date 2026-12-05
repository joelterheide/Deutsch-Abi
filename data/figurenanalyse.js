// Methodenseite „Figuren analysieren“: äußere und innere Charakterisierung, Beziehungen, Vorgehen.
const w = (id, text) => `<a href="#/werk/${id}">${text}</a>`;

const uebung = ({ titel, art, aufgabe, loesung }) => `<div class="card task uebung">
<p class="task__format">Übungsaufgabe · ${art}</p>
<h3 style="margin-top:.2em">${titel}</h3>
${aufgabe}
<details class="block"><summary>Lösungsskizze (Erwartungshorizont)</summary><div class="block__body solution">${loesung}</div></details>
</div>`;

export const figurenSeite = {
  titel: 'Figuren analysieren',
  eyebrow: 'Methode',
  intro: 'So charakterisierst du eine Figur (äußere und innere Merkmale) und analysierst ihre Beziehungen zu anderen Figuren. Wichtig: Es geht nicht um eine vollständige Liste, sondern um die Merkmale, die für das Verständnis des Textes <strong>bedeutsam</strong> sind. Die Hauptfiguren jeder Lektüre findest du so aufbereitet im Reiter „Figuren“ der Werkseiten.',
  abschnitte: [
    { titel: 'Überblick: Was gehört zur Figurenanalyse?', html: `<div class="grid grid--2">
<div class="card"><h4 style="margin-top:0">Charakterisierung (eine Figur)</h4><ul><li><strong>Äußere Merkmale:</strong> Was man von außen sieht oder weiß.</li><li><strong>Innere Merkmale:</strong> Wie die Figur denkt, fühlt, handelt und was sie antreibt.</li><li><strong>Entwicklung:</strong> Verändert sie sich – oder bleibt sie gleich?</li></ul></div>
<div class="card"><h4 style="margin-top:0">Figurenkonstellation (mehrere Figuren)</h4><ul><li><strong>Beziehungen:</strong> Wer steht wem wie nahe – Liebe, Familie, Freundschaft, Feindschaft?</li><li><strong>Machtverhältnisse:</strong> Wer bestimmt, wer ist abhängig?</li><li><strong>Gruppen und Gegensätze:</strong> Wer gehört zusammen, wer bildet einen Kontrast?</li></ul></div>
</div>
<div class="def"><p><strong>Faustregel:</strong> Nimm nur auf, was eine Funktion hat. Dass Thiel „herkulisch“ gebaut ist, ist wichtig (Kontrast zu seiner seelischen Schwäche); Haarfarbe oder Größe einer Figur, die nichts bedeuten, lässt du weg.</p></div>` },

    { titel: 'Äußere Merkmale', html: `<p>Äußere Merkmale sind die „Daten“ einer Figur. Sie werden meist knapp genannt und dienen als Grundlage für die Deutung.</p>
<div class="table-wrap"><table class="table"><thead><tr><th>Merkmal</th><th>Leitfrage</th><th>Beispiel aus den Lektüren</th></tr></thead><tbody>
<tr><td>Name</td><td>Ist er „sprechend“ oder fehlt er bewusst?</td><td>Adam und Eve (Sündenfall) im ${w('der-zerbrochne-krug', 'Krug')}; der namenlose Gärtner in ${w('heimsuchung', 'Heimsuchung')}</td></tr>
<tr><td>Alter, Geschlecht</td><td>Spielt es für Konflikt oder Machtgefälle eine Rolle?</td><td>Der ältere Gelehrte Faust und das junge Gretchen</td></tr>
<tr><td>Aussehen, Körper, Kleidung</td><td>Was verraten Körper und Kleidung über Rolle und Inneres?</td><td>Adams Klumpfuß und Glatze; Gustls Uniform; Gregors Panzer in der ${w('verwandlung', 'Verwandlung')}</td></tr>
<tr><td>Stand, Beruf, Besitz</td><td>Welche soziale Stellung hat die Figur, wovon lebt sie?</td><td>Woyzeck als armer Soldat; Peachum als Geschäftsmann des Elends</td></tr>
<tr><td>Lebensumstände, Herkunft, Wohnort</td><td>In welchem Milieu lebt sie, was hat sie geprägt?</td><td>Maria Stuart als Gefangene; Nathanaels Kindheitserlebnis im ${w('sandmann', 'Sandmann')}</td></tr>
</tbody></table></div>` },

    { titel: 'Innere Merkmale', html: `<p>Innere Merkmale sind der Kern jeder Charakterisierung. Sie müssen fast immer <strong>erschlossen</strong> werden – aus dem, was die Figur sagt, tut und denkt.</p>
<ul>
<li><strong>Charakterzüge und Verhalten:</strong> z. B. pflichtbewusst, eitel, misstrauisch, mutig, passiv.</li>
<li><strong>Gefühle und Gedanken:</strong> Ängste, Wünsche, Sehnsüchte, Selbstbild.</li>
<li><strong>Werte und Einstellungen:</strong> Woran glaubt die Figur (Ehre, Religion, Vernunft, Geld)?</li>
<li><strong>Ziele und Motive:</strong> Was will sie – und warum?</li>
<li><strong>Konflikte:</strong> innerer Konflikt (zwei Seiten in einer Figur, z. B. Pflicht und Neigung) oder äußerer Konflikt (mit anderen, mit der Gesellschaft).</li>
<li><strong>Entwicklung:</strong> Wandel (Maria Stuart wird innerlich frei) oder Stillstand (Gustl ist am Morgen derselbe wie vorher).</li>
</ul>
<div class="apply"><p><strong>Tipp:</strong> Formuliere Eigenschaften als Adjektive und belege jede mit einer Textstelle: „Thiel ist passiv: Obwohl er sieht, wie Lene Tobias misshandelt, greift er nicht ein.“</p></div>` },

    { titel: 'Woher weiß man das? Direkte und indirekte Charakterisierung', html: `<div class="grid grid--2">
<div class="card"><h4 style="margin-top:0">Direkte Charakterisierung</h4><p>Eigenschaften werden ausdrücklich genannt:</p><ul><li><strong>durch den Erzähler</strong> (Epik), z. B. Kommentar oder Beschreibung</li><li><strong>durch andere Figuren</strong> (Fremdcharakterisierung) – Vorsicht: Sie urteilen aus eigener Sicht und nicht immer zutreffend</li><li><strong>durch die Figur selbst</strong> (Selbstcharakterisierung), z. B. im Monolog</li><li>im Drama auch durch <strong>Regieanweisungen</strong> und das Personenverzeichnis</li></ul></div>
<div class="card"><h4 style="margin-top:0">Indirekte Charakterisierung</h4><p>Eigenschaften müssen erschlossen werden:</p><ul><li><strong>Handeln und Verhalten</strong>, besonders in Entscheidungssituationen</li><li><strong>Sprache:</strong> Wortwahl, Satzbau, Dialekt, Pathos oder Schweigen</li><li><strong>Verhalten gegenüber anderen</strong></li><li><strong>Umgebung, Raum, Gegenstände</strong> (Gretchens ordentliche Kammer, Gregors Zimmer)</li><li>Darstellung der Gedanken (innerer Monolog, erlebte Rede)</li></ul></div>
</div>
<div class="apply"><p><strong>Beispiel Fremdcharakterisierung:</strong> Der Hauptmann sagt über Woyzeck, er habe keine Moral. Das charakterisiert vor allem den Hauptmann (Moral als Privileg der Besitzenden) – Woyzeck selbst zeigt sich als fürsorglich gegenüber Marie und dem Kind.</p></div>` },

    { titel: 'Beziehungen und Figurenkonstellation', html: `<h4>1. Figuren ordnen</h4>
<ul><li><strong>Haupt- und Nebenfiguren</strong>; <strong>Protagonist</strong> (Hauptfigur) und <strong>Antagonist</strong> (Gegenspieler)</li><li><strong>Gruppen und Lager</strong> (z. B. Hof und Volk, Bürger und Adel, Familie und Außenwelt)</li><li><strong>Kontrastfiguren</strong> (Clara und Olimpia, Minna und Lene) und <strong>Parallelfiguren</strong> (ähnliche Lage, z. B. Woyzeck und Marie als Gefangene ihrer Armut)</li></ul>
<h4>2. Beziehungen beschreiben</h4>
<ul><li><strong>Art:</strong> Familie, Liebe, Freundschaft, Rivalität, Feindschaft, Arbeits- oder Abhängigkeitsverhältnis</li><li><strong>Machtverhältnis:</strong> symmetrisch (gleichrangig) oder asymmetrisch (einer bestimmt) – erkennbar an Redeanteilen, Anrede (du/Sie/Er), Befehlen, Unterbrechungen, Körpersprache</li><li><strong>Gefühlslage:</strong> Vertrauen, Misstrauen, Abhängigkeit, Bewunderung, Verachtung</li></ul>
<h4>3. Entwicklung verfolgen</h4>
<p>Beziehungen verändern sich: Gretchens Liebe führt in die Katastrophe; Grete wird von der Pflegerin zur Richterin ihres Bruders; Philipp vertraut Posa – und wird hintergangen. Frage immer: <em>Wodurch</em> ändert sich die Beziehung, und <em>was bedeutet</em> das für die Aussage des Textes?</p>
<h4>4. Schaubild anlegen</h4>
<p>Zeichne die Figuren als Namen, die Hauptfigur in die Mitte, Gruppen nah beieinander. Verbinde sie mit Pfeilen (einseitig) oder Linien (gegenseitig) und beschrifte sie knapp („liebt“, „beherrscht“, „verrät“, „Rivalität“). Oben/unten kann Macht zeigen. Im Aufsatz erläuterst du das Schaubild in Sätzen – das Bild allein ist keine Analyse.</p>` },

    { titel: 'Vorgehen: eine Charakterisierung schreiben', html: `<ol>
<li><strong>Text erschließen:</strong> alle Stellen markieren, an denen die Figur auftritt, spricht oder über sie gesprochen wird.</li>
<li><strong>Stichpunkte sammeln</strong> in einer Tabelle: Merkmal – Beleg (Zitat mit Stelle) – Deutung.</li>
<li><strong>Ordnen:</strong> Was ist äußerlich, was innerlich? Was ist zentral, was nebensächlich? Gibt es eine Entwicklung?</li>
<li><strong>Schreiben</strong> im Präsens, Belege einbauen, deuten statt nacherzählen.</li>
</ol>
<h4>Aufbau</h4>
<ul>
<li><strong>Einleitung:</strong> Autor, Titel, Gattung, Jahr; wer die Figur ist und welche Stellung sie im Werk hat; Kernthese in einem Satz („Thiel ist ein Mann, der äußerlich stark und innerlich wehrlos ist.“).</li>
<li><strong>Hauptteil:</strong> äußere Merkmale knapp; innere Merkmale ausführlich und belegt; Verhalten und Sprache; Beziehungen zu wichtigen Figuren; Entwicklung.</li>
<li><strong>Schluss:</strong> Gesamtbild, Funktion der Figur im Werk (z. B. Träger einer Idee, Opfer der Verhältnisse, Kontrastfigur), Bezug zur Epoche oder begründete Bewertung.</li>
</ul>
<h4>Formulierungshilfen</h4>
<ul><li>Die Figur erscheint zunächst als … · Dieser Eindruck wird bestätigt/relativiert, als …</li><li>Dass sie …, zeigt ihre … · Ihr Verhalten gegenüber … lässt erkennen, dass …</li><li>Im Gegensatz zu … verkörpert sie … · Im Verlauf der Handlung wandelt sie sich von … zu …</li></ul>
<h4>Typische Fehler</h4>
<ul><li>Nacherzählen statt Eigenschaften zu benennen und zu deuten.</li><li>Eigenschaften ohne Beleg behaupten.</li><li>Fremdurteile anderer Figuren ungeprüft übernehmen.</li><li>Alle äußeren Details aufzählen, auch bedeutungslose.</li><li>Die Figur wie einen realen Menschen bewerten, statt nach ihrer Funktion im Text zu fragen.</li></ul>` },

    { titel: 'Übungen', html: `${uebung({
  titel: 'Gregor Samsa charakterisieren',
  art: 'Charakterisierung',
  aufgabe: `<p>Charakterisieren Sie Gregor Samsa in Kafkas ${w('verwandlung', '„Die Verwandlung“')}. Berücksichtigen Sie dabei seine Entwicklung bis zum Schluss.</p>`,
  loesung: `<h4>Einleitung</h4><ul><li>Kafka, „Die Verwandlung“ (1915), Erzählung; Gregor, Handlungsreisender, erwacht als Ungeziefer.</li><li>These: Gregor ist äußerlich zum Tier geworden, bleibt innerlich aber der pflichtbewusste Sohn, der sich selbst aufgibt.</li></ul>
<h4>Äußere Merkmale (knapp)</h4><ul><li>Handlungsreisender, ernährt die verschuldete Familie; lebt in einem kleinen Zimmer der elterlichen Wohnung.</li><li>Nach der Verwandlung: Panzer, viele Beinchen, verliert die menschliche Stimme – der Körper isoliert ihn.</li></ul>
<h4>Innere Merkmale</h4><ul><li>Pflichtbewusst und unterwürfig: Sein erster Gedanke gilt dem verpassten Zug und dem Chef, nicht dem eigenen Zustand.</li><li>Aufopfernd: Er rechtfertigt das Verhalten der Familie und schämt sich, ihr zur Last zu fallen.</li><li>Sehnsucht nach Nähe und Schönheit: Das Geigenspiel der Schwester berührt ihn.</li></ul>
<h4>Beziehungen</h4><ul><li>Vater: Angst und Gewalt (Apfelwurf) – Machtumkehr in der Familie.</li><li>Grete: anfangs Fürsorge, am Ende Urteil über ihn.</li><li>Mutter: Liebe ohne Kraft.</li></ul>
<h4>Entwicklung und Schluss</h4><ul><li>Zunehmende Vereinsamung; er stimmt seiner Beseitigung innerlich zu und stirbt „mit Rührung und Liebe“ an die Familie denkend.</li><li>Funktion: Bild für Entfremdung und Selbstverleugnung; die Familie blüht nach seinem Tod auf – bittere Pointe.</li></ul>`
})}
${uebung({
  titel: 'Figurenkonstellation in „Woyzeck“',
  art: 'Figurenkonstellation',
  aufgabe: `<p>Stellen Sie die Figurenkonstellation in Büchners ${w('woyzeck', '„Woyzeck“')} in einem Schaubild dar und erläutern Sie die Machtverhältnisse.</p>`,
  loesung: `<h4>Schaubild (Aufbau)</h4><ul><li>Mitte: Woyzeck.</li><li>Oben (Macht): Hauptmann und Doktor (Ausbeutung, Demütigung), Tambourmajor (körperliche Überlegenheit, Rivale).</li><li>Gleiche Ebene: Marie und das Kind (Liebe, Verantwortung), Andres (Kamerad, einziger Vertrauter).</li><li>Pfeile: Hauptmann/Doktor → Woyzeck („benutzen“), Tambourmajor → Marie („verführt“), Tambourmajor → Woyzeck („verprügelt“), Woyzeck → Marie („Eifersucht, Mord“).</li></ul>
<h4>Erläuterung</h4><ul><li>Woyzeck ist von allen Seiten abhängig: Er braucht das Geld von Hauptmann und Doktor für Marie und das Kind.</li><li>Die Mächtigen behandeln ihn als Objekt (Moralpredigt, Experiment); er kann sich nicht wehren.</li><li>Die Gewalt, die er erfährt, richtet sich am Ende gegen die Schwächste, Marie – die Machtverhältnisse werden nach unten weitergegeben.</li><li>Deutung: Büchner zeigt die soziale Ordnung als Ursache des Verbrechens.</li></ul>`
})}
${uebung({
  titel: 'Eine Beziehung in einer Szene analysieren',
  art: 'Beziehungsanalyse',
  aufgabe: `<p>Analysieren Sie die Beziehung zwischen Maria und Elisabeth in der Begegnungsszene (${w('maria-stuart', 'Maria Stuart')}, III,4).</p>`,
  loesung: `<ul><li><strong>Ausgangslage:</strong> asymmetrisch – Elisabeth ist frei und mächtig, Maria gefangen und bittet um Gnade.</li><li><strong>Verhalten:</strong> Maria kniet und spricht demütig; Elisabeth antwortet kühl, demütigend und mit Vorwürfen.</li><li><strong>Umschlag:</strong> Maria verliert die Beherrschung und greift Elisabeths Legitimität an („Bastard“); im Gespräch dreht sich das Machtverhältnis um.</li><li><strong>Gefühle:</strong> Rivalität, Neid und verletzter Stolz auf beiden Seiten.</li><li><strong>Folge und Deutung:</strong> Marias moralischer Sieg besiegelt ihren Tod – die Szene ist der Wendepunkt des Dramas.</li></ul>`
})}` }
  ],
  quellen: [
    { titel: 'ISB Bayern: Checkliste Abitur Deutsch (PDF)', url: 'https://www.isb.bayern.de/fileadmin/user_upload/Gymnasium/Faecher/Deutsch/Abitur/1609_Checkliste_Abitur_Deutsch_Abiturienten.pdf' },
    { titel: 'Manfred Pfister: Das Drama. Theorie und Analyse (Figurenkonzeption und Figurenkonstellation) – Standardwerk' },
    { titel: 'Matías Martínez / Michael Scheffel: Einführung in die Erzähltheorie (Figurendarstellung)' }
  ]
};
