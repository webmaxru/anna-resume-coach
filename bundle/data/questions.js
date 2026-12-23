// The practice bank and the words that never count as a keyword.
// Questions are grouped by the kind of job the person is going for.

export const CATEGORIES = {
  general: { en: "Any job", nb: "Alle jobber" },
  tech: { en: "Engineering", nb: "Utvikling" },
  product: { en: "Product and design", nb: "Produkt og design" },
  customer: { en: "Customer facing", nb: "Kunderettet" },
  leadership: { en: "Leadership", nb: "Ledelse" },
};

export const QUESTIONS = [
  { cat: "general", en: "Tell me about yourself, in two minutes.", nb: "Fortell om deg selv, på to minutter." },
  { cat: "general", en: "Why do you want this job, and why us?", nb: "Hvorfor vil du ha denne jobben, og hvorfor oss?" },
  { cat: "general", en: "What are you looking for that you do not have today?", nb: "Hva ser du etter som du ikke har i dag?" },
  { cat: "general", en: "Tell me about a time you failed. What did you change after it?", nb: "Fortell om en gang du mislyktes. Hva endret du etterpå?" },
  { cat: "general", en: "How do you decide what to do first when everything is urgent?", nb: "Hvordan avgjør du hva du gjør først når alt haster?" },
  { cat: "general", en: "What do you want to be doing in three years?", nb: "Hva vil du jobbe med om tre år?" },
  { cat: "tech", en: "Walk me through a system you built and the trade-offs you made.", nb: "Gå gjennom et system du har bygget og avveiningene du gjorde." },
  { cat: "tech", en: "Tell me about a bug that took you a long time to find. How did you find it?", nb: "Fortell om en feil som tok lang tid å finne. Hvordan fant du den?" },
  { cat: "tech", en: "How do you decide when a piece of code is good enough to ship?", nb: "Hvordan avgjør du når kode er god nok til å sendes ut?" },
  { cat: "tech", en: "Describe a time you disagreed with a technical decision. What happened?", nb: "Beskriv en gang du var uenig i en teknisk beslutning. Hva skjedde?" },
  { cat: "tech", en: "How do you keep a codebase you inherited from becoming a problem?", nb: "Hvordan hindrer du at en kodebase du overtok blir et problem?" },
  { cat: "tech", en: "Tell me about a time you had to learn something quickly to finish a task.", nb: "Fortell om en gang du måtte lære noe raskt for å bli ferdig." },
  { cat: "product", en: "How do you decide what goes on the roadmap and what does not?", nb: "Hvordan avgjør du hva som kommer på veikartet og ikke?" },
  { cat: "product", en: "Tell me about a feature you shipped that did not work out.", nb: "Fortell om en funksjon du lanserte som ikke fungerte." },
  { cat: "product", en: "How do you find out what users actually need, rather than what they ask for?", nb: "Hvordan finner du ut hva brukerne faktisk trenger, ikke bare hva de ber om?" },
  { cat: "product", en: "Walk me through a decision you made with incomplete data.", nb: "Gå gjennom en beslutning du tok med ufullstendige data." },
  { cat: "product", en: "How do you work with engineers when the scope has to shrink?", nb: "Hvordan jobber du med utviklere når omfanget må krympes?" },
  { cat: "product", en: "Describe a design or product you admire and why it works.", nb: "Beskriv et design eller produkt du beundrer og hvorfor det virker." },
  { cat: "customer", en: "Tell me about a difficult customer and how you handled it.", nb: "Fortell om en vanskelig kunde og hvordan du håndterte det." },
  { cat: "customer", en: "How do you say no to a request without losing the relationship?", nb: "Hvordan sier du nei til en forespørsel uten å miste relasjonen?" },
  { cat: "customer", en: "Describe a time you turned a complaint into something better.", nb: "Beskriv en gang du gjorde en klage om til noe bedre." },
  { cat: "customer", en: "How do you keep promises when several customers want the same thing at once?", nb: "Hvordan holder du løfter når flere kunder vil det samme samtidig?" },
  { cat: "customer", en: "Tell me about a sale or a case you lost. What would you do differently?", nb: "Fortell om et salg eller en sak du tapte. Hva ville du gjort annerledes?" },
  { cat: "customer", en: "How do you learn what a customer needs before you pitch anything?", nb: "Hvordan finner du ut hva en kunde trenger før du presenterer noe?" },
  { cat: "leadership", en: "Tell me about someone you helped get better at their job.", nb: "Fortell om noen du hjalp med å bli bedre i jobben sin." },
  { cat: "leadership", en: "How do you handle a team member who is not delivering?", nb: "Hvordan håndterer du en teammedlem som ikke leverer?" },
  { cat: "leadership", en: "Describe a decision you made that was unpopular. How did you carry it?", nb: "Beskriv en beslutning som var upopulær. Hvordan gjennomførte du den?" },
  { cat: "leadership", en: "How do you run a meeting that people do not dread?", nb: "Hvordan leder du et møte folk ikke gruer seg til?" },
  { cat: "leadership", en: "Tell me about a time you had to give hard feedback.", nb: "Fortell om en gang du måtte gi tøff tilbakemelding." },
  { cat: "leadership", en: "How do you know your team is healthy, not just busy?", nb: "Hvordan vet du at teamet har det bra, ikke bare at det er travelt?" },
];

// Words that say nothing about whether a CV fits a job.
export const STOPWORDS = new Set(`a about above after again against all am an and any are as at be because been before being below between both but by can cannot could did do does doing down during each few for from further had has have having he her here hers herself him himself his how i if in into is it its itself just me more most my myself no nor not now of off on once only or other our ours ourselves out over own same she should so some such than that the their theirs them themselves then there these they this those through to too under until up very was we were what when where which while who whom why will with would you your yours yourself yourselves
arbeid arbeider arbeidet arbeidsgiver alle alltid annen annet også av bare begge blant ble bli blir blitt bør da de deg dem den denne der dere deres det dette disse du eller en enn er et etter for fra før ha hadde han hans har her hos hun hva hvem hvor hvordan hvis hvorfor ikke inn kan man mange med meg men mer mest min mot må måtte når ned noe noen nokså ny nye og også om opp oss over på seg selv si sin sine sitt skal skulle slik som stor store så til under ut ved vi vil ville være vært å
søker søke stilling stillingen jobb jobben arbeidsoppgaver ansvar vi du din ditt deg oss
about company team teams role position candidate candidates applicant we you your our their they them this that with within without across using use used will shall must may can also more most other new year years month months day days week weeks time times work working works experience experienced knowledge skills ability abilities good great strong excellent understanding relevant including include includes etc via per as well as looking join seeking offer offers ensure closely together various several able ability opportunity role duties tasks help support drive driving deliver delivering high level levels day today plus value values benefit benefits bonus nice`.split(/\s+/).filter(Boolean));

// Two-word phrases that are worth matching as one thing.
export const PHRASES = [
  "react native", "node js", "type script", "rest api", "ci cd", "unit testing", "user research",
  "product owner", "product manager", "scrum master", "machine learning", "data science",
  "kundeservice", "salg og marked", "prosjektledelse", "brukerinnsikt", "teknisk gjeld",
  "front end", "back end", "full stack", "design system", "a b testing", "power bi",
];
