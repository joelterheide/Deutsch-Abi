// Hauptfiguren je Werk: äußere und innere Charakterisierung und wichtigste Beziehungen.
// Nur die für das Verständnis wichtigen Merkmale; Vorgehen auf der Seite #/figuren.
export const hauptfiguren = {
  faust: [
    { name: 'Faust',
      aussen: ['Älterer Gelehrter mit Doktortitel, hat alle vier Fakultäten studiert', 'Lebt im engen, „gotischen“ Studierzimmer voller Bücher und Instrumente – Bild seiner geistigen Enge', 'Wird in der Hexenküche verjüngt; danach tritt er als Liebhaber auf'],
      innen: ['Unstillbarer Erkenntnisdrang und Verzweiflung an den Grenzen des Wissens („Da steh ich nun, ich armer Tor!“)', 'Innerlich zerrissen zwischen Geist und Sinnlichkeit („Zwei Seelen wohnen, ach! in meiner Brust“)', 'Rastlos und maßlos; gegenüber Gretchen liebend, aber verantwortungslos', 'Empfindet Reue und Schuld, als er Gretchens Schicksal erfährt'],
      beziehungen: ['Mephisto: Pakt bzw. Wette – gegenseitige Nutzung, Faust bleibt der Antreibende', 'Gretchen: Liebe mit starkem Gefälle (Alter, Bildung, Stand); er wird schuldig an ihrem Untergang', 'Wagner: Kontrastfigur – zufriedener Buchgelehrter']
    },
    { name: 'Gretchen (Margarete)',
      aussen: ['Junges Mädchen aus kleinbürgerlichem Haus', 'Lebt bei der strengen Mutter; der Bruder Valentin ist Soldat', 'Schlicht und arm; ihre ordentliche, enge Kammer spiegelt ihre Welt'],
      innen: ['Fromm, bescheiden, natürlich – und klug in ihrer Einfachheit (sie spürt Mephistos Bosheit)', 'Stellt Faust die entscheidende Frage nach seinem Glauben („Nun sag, wie hast du’s mit der Religion?“)', 'Liebt Faust bedingungslos; Sehnsucht und Unruhe („Meine Ruh ist hin“)', 'Entwicklung: vom unschuldigen Mädchen zur Schuldigen, die im Kerker sittliche Größe zeigt und die Flucht verweigert'],
      beziehungen: ['Faust: Liebe und Abhängigkeit; sie misstraut seinem Begleiter', 'Mutter und Valentin: Familie als Ort von Kontrolle und Ehre – beide sterben durch die Liebesgeschichte', 'Marthe und Lieschen: Kupplerin und Stimme der sozialen Kontrolle']
    }
  ],

  'maria-stuart': [
    { name: 'Maria Stuart',
      aussen: ['Königin von Schottland, seit Jahren in England gefangen (Schloss Fotheringhay)', 'Ihrer königlichen Würdezeichen und Briefe beraubt', 'Schön und anziehend – Schiller zeichnet sie jünger als die historische Maria'],
      innen: ['Stolz, leidenschaftlich, impulsiv', 'Trägt frühere Schuld (Duldung des Mordes an ihrem Mann Darnley)', 'Kämpft um ihr Recht und hofft auf Rettung', 'Entwicklung: Im 5. Aufzug nimmt sie den Tod als Sühne an und gewinnt innere Freiheit – sie wird zur erhabenen Figur'],
      beziehungen: ['Elisabeth: Rivalin; in III,4 kehrt Maria das Machtverhältnis im Gespräch um', 'Leicester: frühere Liebe, auf die sie hofft – er verrät sie', 'Mortimer: fanatischer Retter, vor dessen Leidenschaft sie erschrickt', 'Hanna Kennedy: treue Vertraute']
    },
    { name: 'Elisabeth I.',
      aussen: ['Regierende Königin von England, residiert in Westminster', 'Unverheiratet; der französische Thronfolger wirbt um sie', 'Umgeben von Beratern und vom Volk beobachtet'],
      innen: ['Klug und machtbewusst, aber unsicher (Zweifel an ihrer Legitimität)', 'Eitel und neidisch auf Marias Schönheit', 'Will milde erscheinen und zugleich Marias Tod, ohne die Verantwortung zu tragen', 'Entwicklung: Am Ende hat sie gesiegt und ist völlig allein – äußerlich frei, innerlich unfrei'],
      beziehungen: ['Maria: Konkurrenz um Thron und Anerkennung', 'Burleigh und Talbot: Staatsräson gegen Gewissen', 'Leicester: Günstling, der doppeltes Spiel treibt', 'Davison: wird zum Sündenbock gemacht']
    }
  ],

  'der-zerbrochne-krug': [
    { name: 'Dorfrichter Adam',
      aussen: ['Richter im Dorf Huisum, also Amtsperson', 'Klumpfuß, Glatze ohne Perücke, frische Wunden am Kopf – Spuren der Nacht', 'Sprechender Name: Adam und der „Fall“'],
      innen: ['Schlau, erfinderisch im Lügen und Ausweichen', 'Lüstern und skrupellos: hat seine Macht genutzt, um Eve zu nötigen', 'Feige und zunehmend panisch, je näher die Wahrheit rückt', 'Keine Einsicht – er flieht'],
      beziehungen: ['Eve: Machtmissbrauch und Erpressung', 'Walter: Kontrolleur von oben, dem er sich anbiedert', 'Licht: lauernder Rivale um sein Amt', 'Marthe und Ruprecht: Prozessparteien, die er gegeneinander ausspielt']
    },
    { name: 'Eve',
      aussen: ['Junge Bauerntochter, Tochter von Frau Marthe Rull', 'Verlobt mit Ruprecht', 'Steht als Beschuldigte vor Gericht, ohne viel zu sagen'],
      innen: ['Ängstlich, schweigt lange – um Ruprecht zu schützen und aus Furcht vor Adam', 'Moralisch stark: verlangt Vertrauen statt Beweise', 'Bricht am Ende ihr Schweigen'],
      beziehungen: ['Ruprecht: Liebe, belastet durch sein Misstrauen', 'Adam: Abhängigkeit durch Erpressung', 'Marthe: Ehre der Familie steht über ihrem Wohl']
    }
  ],

  sandmann: [
    { name: 'Nathanael',
      aussen: ['Student, der fern der Heimat studiert', 'Verlobt mit Clara', 'Als Kind erlebt er Coppelius und den Tod des Vaters bei einem nächtlichen Experiment'],
      innen: ['Empfindsam, fantasievoll, dichterisch', 'Von dem Kindheitstrauma geprägt, ängstlich, fühlt sich von dunklen Mächten verfolgt', 'Unfähig, Kritik anzunehmen; narzisstisch – Olimpia ist sein Spiegel', 'Entwicklung: zunehmender Wahnsinn bis zum Sturz vom Turm'],
      beziehungen: ['Clara: Vernunft gegen Fantasie; er beschimpft sie als „lebloses, verdammtes Automat“', 'Coppelius/Coppola: Schreckgestalt, Doppelgänger', 'Olimpia: Projektion seiner Wünsche', 'Lothar: Freund und Bruder Claras, später Duellgegner']
    },
    { name: 'Clara',
      aussen: ['Nathanaels Verlobte, Schwester seines Freundes Lothar', 'Wuchs nach dem Tod ihres Vaters in Nathanaels Familie auf', 'Erscheint am Ende glücklich verheiratet mit Kindern'],
      innen: ['Vernünftig, heiter, natürlich – „klar“ wie ihr Name', 'Erklärt Nathanaels Ängste psychologisch', 'Ob sie positives Gegenbild oder nüchterne Bürgerlichkeit verkörpert, ist eine Deutungsfrage'],
      beziehungen: ['Nathanael: Liebe, die an seinem Wahn zerbricht', 'Olimpia: Kontrastfigur (lebendige Frau gegen Automat)', 'Lothar: Bruder, der sie auf dem Turm rettet']
    }
  ],

  woyzeck: [
    { name: 'Franz Woyzeck',
      aussen: ['Einfacher Soldat (Füsilier), etwa 30 Jahre, arm', 'Verdient zusätzlich als Barbier des Hauptmanns und als Versuchsperson des Doktors (Erbsendiät)', 'Ständig in Eile, körperlich ausgezehrt', 'Hat mit Marie ein uneheliches Kind'],
      innen: ['Gutmütig und fürsorglich: gibt Marie sein Geld', 'Gehetzt, verängstigt, von Visionen und Stimmen verfolgt', 'Empfindet die soziale Ungerechtigkeit („Wir arme Leut“)', 'Entwicklung: Eifersucht und Demütigung steigern sich zum Wahn und zum Mord'],
      beziehungen: ['Hauptmann und Doktor: Ausbeutung und Abhängigkeit, ohne Möglichkeit der Gegenwehr', 'Marie: Liebe, Verantwortung, Eifersucht – am Ende Mord', 'Tambourmajor: überlegener Rivale, der ihn verprügelt', 'Andres: einziger Vertrauter']
    },
    { name: 'Marie',
      aussen: ['Arme junge Frau mit unehelichem Kind', 'Wird von der Nachbarin verspottet – sozial ausgegrenzt', 'Bekommt vom Tambourmajor Ohrringe geschenkt'],
      innen: ['Lebenshungrig, sinnlich, sehnt sich nach Anerkennung und einem schöneren Leben', 'Fühlt Schuld und sucht in der Bibel Trost', 'Weder Heilige noch „Hure“ – Gefangene ihrer Lage'],
      beziehungen: ['Woyzeck: Entfremdung, weil er ständig gehetzt ist', 'Tambourmajor: Verführung, Ansehen, Körperlichkeit', 'Kind: Liebe und Verantwortung']
    }
  ],

  'bahnwaerter-thiel': [
    { name: 'Thiel',
      aussen: ['Bahnwärter an einer Strecke im märkischen Kiefernwald, seit vielen Jahren pflichttreu im Dienst', 'Körperlich riesig und kräftig („herkulisch“)', 'Witwer nach Minnas Tod, dann mit Lene verheiratet; Vater von Tobias'],
      innen: ['Pflichtbewusst, fromm, gutmütig, aber passiv und sprachlos', 'Lebt in zwei Welten: das Wärterhäuschen als „Kapelle“ für die tote Minna, das Haus als Ort Lenes', 'Lene sexuell hörig; erkennt die Misshandlung von Tobias, handelt aber nicht', 'Entwicklung: Nach Tobias’ Tod bricht die unterdrückte Gewalt aus ihm heraus (Wahnsinn, Mord)'],
      beziehungen: ['Minna: verklärte Erinnerung, geistige Bindung', 'Lene: Abhängigkeit und Hörigkeit', 'Tobias: Liebe – und Versagen beim Schutz des Kindes']
    },
    { name: 'Lene',
      aussen: ['Thiels zweite Frau, früher Kuhmagd', 'Kräftig, tüchtig, derb', 'Bekommt mit Thiel einen eigenen Sohn'],
      innen: ['Hart, herrschsüchtig, jähzornig', 'Denkt an Besitz (der Acker an der Strecke)', 'Bevorzugt das eigene Kind, vernachlässigt und misshandelt Tobias'],
      beziehungen: ['Thiel: beherrscht ihn über seine Triebe', 'Tobias: Gewalt und Vernachlässigung', 'Minna: Kontrastfigur (Körper gegen Seele)']
    }
  ],

  'tod-in-venedig': [
    { name: 'Gustav von Aschenbach',
      aussen: ['Berühmter Schriftsteller, Anfang fünfzig, wegen seiner Verdienste geadelt', 'Verwitwet, lebt in München', 'Lässt sich in Venedig beim Friseur schminken und die Haare färben – lächerliche Verjüngung'],
      innen: ['Diszipliniert, ehrgeizig, würdevoll; Leistungsmoral („Durchhalten“)', 'Hat Gefühle und Leidenschaft jahrzehntelang unterdrückt', 'In Venedig: wachsende Leidenschaft für Tadzio, Selbsttäuschung, Verfall der Würde', 'Entwicklung: vom beherrschten Künstler zum Getriebenen, der stirbt'],
      beziehungen: ['Tadzio: Begehren aus der Ferne – die beiden sprechen nie miteinander', 'Die polnische Familie: er verschweigt ihr die Cholera', 'Die Todesboten: Spiegelfiguren seines Untergangs']
    },
    { name: 'Tadzio',
      aussen: ['Polnischer Junge, etwa vierzehn Jahre, mit Mutter und Schwestern im Hotel', 'Vollkommen schön, von Aschenbach mit griechischen Statuen verglichen', 'Etwas kränklich'],
      innen: ['Kaum zugänglich: Er wird nur von außen und durch Aschenbachs Blick gezeigt', 'Daher keine echte innere Charakterisierung möglich – das ist selbst eine wichtige Beobachtung'],
      beziehungen: ['Aschenbach: Projektionsfläche (Kunst, Eros, schließlich Todesführer)', 'Familie: verwöhnter Sohn im Kontrast zu den streng gekleideten Schwestern']
    }
  ],

  dreigroschenoper: [
    { name: 'Macheath (Mackie Messer)',
      aussen: ['Gangsterboss in London', 'Elegant, mit bürgerlichen Manieren und Buchführung', 'Heiratet Polly, die Tochter seines Gegenspielers'],
      innen: ['Skrupellos, eitel, berechnend', 'Denkt wie ein Unternehmer und will am Ende ins Bankgeschäft', 'Kann seinen Begierden nicht widerstehen – das bringt ihn ins Gefängnis'],
      beziehungen: ['Polly: Ehe als Geschäft', 'Peachum: Gegner im Kampf um Geld und Macht', 'Tiger-Brown: Kriegskamerad und Polizeichef – Korruption', 'Jenny: frühere Geliebte, die ihn verrät']
    },
    { name: 'Jonathan Jeremiah Peachum',
      aussen: ['Inhaber der Firma „Bettlers Freund“, die Bettler ausstattet', 'Familienvater (Frau Celia, Tochter Polly)'],
      innen: ['Zynisch und kühl kalkulierend: vermarktet das Mitleid der Menschen', 'Beruft sich auf die Bibel und rechtfertigt damit sein Geschäft', 'Sieht seine Tochter als Kapital'],
      beziehungen: ['Bettler: Ausbeutung als Arbeitskräfte', 'Macheath: Rivale, den er an den Galgen bringen will', 'Brown: setzt ihn mit der Drohung eines Bettleraufzugs unter Druck']
    }
  ],

  heimsuchung: [
    { name: 'Der Gärtner',
      aussen: ['Ohne Namen, ohne erzählte Herkunft', 'Arbeitet über Jahrzehnte für alle Besitzer des Grundstücks am See', 'Verschwindet eines Tages'],
      innen: ['Schweigsam, beständig – sein Inneres bleibt fast verborgen', 'Gerade die fehlende Innensicht ist bedeutsam: Er wirkt fast wie eine zeitlose, mythische Figur'],
      beziehungen: ['Zu allen Bewohnern: dient ihnen, ohne zu urteilen', 'Funktion: verbindet die Kapitel; steht für Natur und Zeit jenseits der politischen Systeme']
    },
    { name: 'Der Architekt',
      aussen: ['Berliner Architekt, der das Sommerhaus baut', 'Kauft das Nachbargrundstück der jüdischen Tuchfabrikantenfamilie günstig', 'Flieht später in den Westen und verliert das Haus'],
      innen: ['Tüchtig, pragmatisch, opportunistisch', 'Profitiert von der Verfolgung, ohne sich als Täter zu sehen', 'Hängt am Haus als Besitz und Lebenswerk'],
      beziehungen: ['Tuchfabrikantenfamilie: Nachbarn, deren Not er ausnutzt', 'Seine Frau: an das Haus gebunden', 'Gärtner: Angestellter, der bleibt, als er geht']
    }
  ],

  nathan: [
    { name: 'Nathan',
      aussen: ['Reicher jüdischer Kaufmann in Jerusalem', 'Kehrt zu Beginn von einer Geschäftsreise zurück', 'Pflegevater Rechas; hat seine Frau und sieben Söhne durch Christen verloren'],
      innen: ['Weise, besonnen, großzügig, mit Witz und Menschenkenntnis', 'Erzieht durch Fragen und Geschichten statt durch Befehle', 'Vorsichtig und klug: erkennt Saladins Frage als Falle', 'Keine Entwicklung nötig – er ist das Vorbild, an dem sich die anderen entwickeln'],
      beziehungen: ['Recha: Vater durch Liebe, nicht durch Blut', 'Saladin: vom Bittsteller zum Freund', 'Tempelherr: überwindet dessen Vorurteile', 'Patriarch: fanatischer Gegenspieler']
    },
    { name: 'Der Tempelherr',
      aussen: ['Junger christlicher Ritter, Gefangener Saladins, von ihm begnadigt', 'Rettet Recha aus dem brennenden Haus', 'Am Ende als Leu von Filnek erkannt, Rechas Bruder und Saladins Neffe'],
      innen: ['Mutig und ehrlich, aber voller Vorurteile gegen Juden', 'Aufbrausend und unbeherrscht; verrät Nathan beinahe an den Patriarchen', 'Entwicklung: lernt, seine Voreingenommenheit zu erkennen'],
      beziehungen: ['Nathan: von Ablehnung zu Freundschaft', 'Recha: Verliebtheit, am Ende Geschwister', 'Saladin: verdankt ihm das Leben', 'Patriarch: erkennt dessen Fanatismus']
    }
  ],

  'don-karlos': [
    { name: 'Don Karlos',
      aussen: ['Kronprinz von Spanien, 23 Jahre', 'Sohn König Philipps II.', 'Früher mit Elisabeth verlobt, die nun seine Stiefmutter ist'],
      innen: ['Leidenschaftlich, gefühlvoll, impulsiv – ein Held im Geist des Sturm und Drang', 'Schnell misstrauisch und leicht zu täuschen', 'Schwankt zwischen privater Liebe und politischer Aufgabe', 'Entwicklung: findet erst nach Posas Tod zur Entsagung'],
      beziehungen: ['Posa: Freundschaftsbund, belastet durch Posas Geheimpolitik', 'Elisabeth: verbotene Liebe; sie fordert Entsagung', 'Philipp: Vater-Sohn-Konflikt, Misstrauen', 'Eboli: zurückgewiesene Liebe, die zur Intrige wird']
    },
    { name: 'Marquis von Posa',
      aussen: ['Malteserritter, Karlos’ Jugendfreund', 'Kehrt aus den unterdrückten Niederlanden zurück', 'Wird vertrauter Berater des Königs'],
      innen: ['Idealist und Weltbürger; vertritt Gedankenfreiheit und Menschenwürde', 'Mutig und redegewandt, aber eigenmächtig: entscheidet über andere, ohne sie einzuweihen', 'Opferbereit bis zum Tod', 'Schiller selbst zeigt in den „Briefen über Don Karlos“ seine despotischen Züge'],
      beziehungen: ['Karlos: Freund – und Werkzeug für Flandern', 'Philipp: Vertrauen des Königs, das er für seinen Plan nutzt', 'Elisabeth: Verbündete; ihr vertraut er seinen letzten Auftrag an']
    }
  ],

  'lieutenant-gustl': [
    { name: 'Gustl',
      aussen: ['Junger Leutnant der k.u.k. Armee in Wien', 'Uniform und Säbel als Zeichen seines Standes', 'Stammt aus kleinen Verhältnissen (Familie in Graz), finanziell abhängig'],
      innen: ['Eitel, ungebildet, gelangweilt; sein Selbstwert hängt an Uniform und Ehre', 'Verachtet Zivilisten, Juden und Sozialisten; denkt in Klischees', 'Sprunghaft, voller Selbstmitleid und Angeberei', 'Keine Entwicklung: Nach Angst und Sentimentalität in der Nacht ist er am Morgen derselbe'],
      beziehungen: ['Bäckermeister Habetswallner: Demütigung durch einen „nicht satisfaktionsfähigen“ Bürger', 'Der Doktor: Duellgegner und Feindbild', 'Steffi: bequeme Liebschaft', 'Familie: weckt Sentimentalität, aber keine Verantwortung']
    },
    { name: 'Bäckermeister Habetswallner',
      aussen: ['Wohlhabender, kräftiger Bürger', 'Gast im Kaffeehaus, in dem Gustl verkehrt'],
      innen: ['Selbstbewusst, lässt sich von Gustls Uniform nicht einschüchtern', 'Wird nur von außen gezeigt – durch Gustls Gedanken'],
      beziehungen: ['Gustl: hält ihn am Säbel fest und beleidigt ihn – stürzt ihn in die Ehrenkrise', 'Funktion: Sein plötzlicher Tod „rettet“ Gustl – Satire auf den militärischen Ehrenkodex']
    }
  ],

  verwandlung: [
    { name: 'Gregor Samsa',
      aussen: ['Handlungsreisender, der die verschuldete Familie ernährt', 'Erwacht als ungeheures Ungeziefer: Panzer, viele Beinchen, später eine verletzte, faulende Stelle (Apfel)', 'Verliert die menschliche Stimme; sein Zimmer wird zum Gefängnis'],
      innen: ['Pflichtbewusst und unterwürfig: denkt zuerst an Zug, Chef und Familie', 'Aufopfernd; rechtfertigt das Verhalten der Familie', 'Sehnsucht nach Nähe und Schönheit (Geigenspiel der Schwester)', 'Entwicklung: zunehmende Vereinsamung; er stimmt seiner Beseitigung zu und stirbt an die Familie denkend'],
      beziehungen: ['Vater: Angst und Gewalt; Machtumkehr in der Familie', 'Grete: anfangs Pflege, am Ende Urteil', 'Mutter: Liebe ohne Kraft', 'Prokurist: kontrollierende Arbeitswelt']
    },
    { name: 'Grete Samsa',
      aussen: ['Gregors Schwester, 17 Jahre', 'Spielt Geige; Gregor wollte ihr das Konservatorium ermöglichen', 'Wird nach der Verwandlung berufstätig'],
      innen: ['Anfangs fürsorglich – die einzige Verbindung zu Gregor', 'Gewinnt durch diese Rolle Macht und Selbstbewusstsein', 'Wird zunehmend gleichgültig und spricht schließlich das Urteil über den Bruder', 'Entwicklung: vom Mädchen zur selbstständigen jungen Frau'],
      beziehungen: ['Gregor: von Fürsorge zur Ablehnung', 'Eltern: übernimmt die Führung in der Familie', 'Am Schluss Bild für Zukunft und Lebenskraft ohne Mitleid']
    }
  ]
};
