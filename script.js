// Předdefinovaná sada kartiček s pojmy z dokumentu "Politologie a mezinárodní vztahy"
let flashcards = [
    { 
        question: "Kdo se podílí na realizaci Cílů udržitelného rozvoje do roku 2030?", 
        answer: "-Podnikatelský sektor, veřejná správa a neziskové organizace" 
    },
    { 
        question: "Charakterizujte vztah mezi etikou a právem:", 
        answer: "-Mají společný zájem o záležitost zásadního společ. zájmu a často sdílejí určité principy<br>-Právo a etika se překrývají, ale jsou odlišné<br>-Zákon je reaktivní a etika je proaktivní" 
    },
    { 
        question: "Princip užitku:", 
        answer: "-ospravedlňuje rozhodnutí, které přináší co největší blaho pro co nejvíce lidí" 
    },
    { 
        question: "Podnikatelská etika:", 
        answer: "-představuje odpovědné podnikání v souladu s představami dané společnosti o morálce<br>-začala se rozvíjet v USA<br>-je poměrně mladá akademická disciplína" 
    },
    { 
        question: "Carrollova pyramida:", 
        answer: "-představuje dimenze společenské odpovědnosti firmy (CSR)" 
    },
    { 
        question: "Hlavní problémy corporate governance jsou:", 
        answer: "-kvalita výkonu funkce členů správních orgánů<br>-zvýšení odpovědnosti členů správních orgánů<br>-role institucionálních investorů (investičních fondů) a jejich hlasování<br>-transparentnost a zveřejňování relevantních informací" 
    },
    { 
        question: "Prevence proti korupci zahrnuje:", 
        answer: "-mezinárodní konvence<br>-e-government<br>-Legislativu<br>-etické kodexy<br>-aktivní neziskové organizace fungující jako \"hlídací psi\"" 
    },
    { 
        question: "Charakterizujte systém compliance:", 
        answer: "-Compliance musí vycházet z analýzy fungování organizace a rizik<br>-Funkce compliance musí mít v organizaci nezávislé postavení a musí mít možnost přímé komunikace s vrcholovým vedením<br>-Compliance představuje soulad se zákony, dalšími normami a etickými principy" 
    },
    { 
        question: "Princip \"Zlatého pravidla\":", 
        answer: "-znamená chovat se k ostatním tak, jak si přeji, aby se oni chovali ke mně<br>-znamená nečinit druhým to, co si nepřeji, aby činili oni mně" 
    },
    { 
        question: "Existuje souvislost mezi společenskou odpovědností firmy (CSR) a udržitelným rozvojem?", 
        answer: "-Ano, ale koncept udržitelného rozvoje se primárně týkal ochrany životního prostředí a teprve později se jeho chápání rozšířilo i na další oblasti<br>-Ano, ale CSR se týká firmy (organizace), zatímco udržitelný rozvoj vnikl jako makroekonomický koncept<br>-Ano, oba koncepty se překrývají" 
    },
    { 
        question: "Charakterizujte teorii participujících skupin - stakeholders theory:", 
        answer: "-Je založena na stanovisku, že podnik má širší odpovědnost než jen vůči svým vlastníkům<br>-Stakeholders theory poukazuje na nutnost brát ohled na ty jednotlivce či skupiny, kteří jsou ovlivňováni fungováním organizace nebo se na něm nějak podílejí<br>-Teorie je v protikladu k základním tezím amerického ekonoma Miltona Friedmana, podle kterého je hlavním cílem podniku maximalizace zisku" 
    },
    { 
        question: "Který nástroj etického řízení je nejvíce rozšířený?", 
        answer: "-Etický kodex" 
    },
    { 
        question: "Kohlbergova teorie morálního vývoje:", 
        answer: "-ukazuje, jak se lidé snaží řešit etické konflikty<br>-charakterizuje stádia morálního vývoje" 
    },
    { 
        question: "Úloha vlády v podpoře CSR:", 
        answer: "-vytváří národní akční plán<br>-oceňuje firmy angažující se v CSR<br>-naplňuje nařízení EU<br>-penalizuje firmy, které se nevěnují CSR" 
    },
    { 
        question: "Hlavní nedostatky corporate governance v ČR jsou:", 
        answer: "-nízký počet společností se zavedenými etickými kodexy<br>-nízký počet společností s programy proti podvodům, korupci a praní špinavých peněz<br>-systémy odměňování neodrážejí dlouhodobé výsledky<br>-řada společností spadajících pod nadnárodní koncerny nenaplňuje deklarované programy" 
    },
    { 
        question: "Utilitarismus je teorie etiky, která posuzuje činy podle očekávaných následků. Jaké jsou jeho základní charakteristiky?", 
        answer: "-Utilitarismus znamená dosahování většího dobra než zla<br>-Utilitarismus je jednou z nejrozšířenějších etických teorií<br>-Vychází z „principu užitečnosti\", který znamená, že v každé situaci, která vyžaduje mravní rozhodování, by měl člověk udělat to, co povede k co největšímu blahu co největšího počtu lidí<br>-Teorii utilitarismu zformuloval Jeremy Bentham a rozvinul J. S. Mill" 
    },
    { 
        question: "Řízení a správa společnosti (corporate governance):", 
        answer: "-získala významný impuls v podobě tzv. Sarbanes - Oxley Act v r. 2002<br>-získala významný impuls v podobě Principů vypracovaných OECD v r. 1999<br>-je výsledkem legisl. rámce, finančních trhů, vlastnických vztahů a podnikatelského prostředí" 
    },
    { 
        question: "Kantova morální teorie:", 
        answer: "-zaujímá kritický postoj vůči \"Zlatému pravidlu\"<br>-vyžaduje takové jednání, jaké by se mohlo stát obecnou normou<br>-je založena na respektu lidské důstojnosti<br>-je založena na racionalitě" 
    },
    { 
        question: "Charakteristika CSR z hlediska sociálního zahrnuje:", 
        answer: "-definování vztahu k zákazníkům investorům a dodavatelům<br>-ochranu duševního vlastnictví<br>-dodržování lidských práv na pracovišti<br>-zákaz dětské práce<br>-rozvoj lidského kapitálu" 
    },
    { 
        question: "Firma má odpovědnost:", 
        answer: "-vůči vlastníkům, zaměstnancům a dalším zainteresovaným stranám (stakeholders)" 
    },
    { 
        question: "Co je charakteristické pro etický audit?", 
        answer: "-Neexistence závazných pravidel" 
    },
    { 
        question: "Spravedlnost:", 
        answer: "-je ovlivněna výchozí situací<br>-závisí na okolnostech<br>-je zkoumána řadou teorií<br>-může být posuzována řadou kritérií" 
    },
    { 
        question: "Podle H.R.Bowena (1953) mají firmy a podnikatelé zodpovědnost za:", 
        answer: "-společenské dopady řízení<br>-enviromentální dopady průmyslové činnosti<br>-chování podniků v kulturně odlišném prostředí" 
    },
    { 
        question: "Co je podstatou udržitelného rozvoje?", 
        answer: "-Rozvoj, který je ekonomicky životaschopný, sociálně žádoucí a ekologicky udržitelný" 
    },
    { 
        question: "Směrnice OECD pro nadnárodní společnosti:", 
        answer: "-stanoví vládám členských států povinnost založit Národní kontaktní místa pro monitorování implementace této směrnice a poskytování podpory nadnárodním společnostem<br>-nastavuje standardy pro nadnárodní společnosti, které by měly být inspirací i pro společnosti národní<br>-je nejstarší směrnicí upravující standardy v podnikání<br>-obsahuje doporučení pro ochranu životního prostředí<br>-obsahuje protikorupční opatření<br>-od svého přijetí v r. 1976 byla již 2x revidována<br>-obsahuje kapitolu věnovanou lidským právům" 
    },
    { 
        question: "Která organizace přijala Cíle udržitelného rozvoje do roku 2030?", 
        answer: "-OSN" 
    },
    { 
        question: "Etické řízení:", 
        answer: "-V etickém řízení se využívají nástroje, jako jsou např. etické kodexy, etický audit, řízení rizik, vzdělávání a trénink<br>-Etické řízení vyžaduje od managementu etický leadership<br>-Etické řízení je součástí systému řízení<br>-Etické řízení je spojeno s utvářením takové kultury, které podporuje etické jednání a netoleruje porušování etických norem<br>-Při realizaci etického řízení pomáhá compliance zahrnující soulad se zákony i s etickými normami" 
    },
    { 
        question: "Z pohledu vlád je společenská odpovědnost byznysu vnímána jako:", 
        answer: "-doplněk vládních snah<br>-legitimizace vládních politik" 
    },
    { 
        question: "Charakterizujte teorie spravedlnosti:", 
        answer: "-Využívají různá kritéria spravedlnosti<br>-Egalitářské teorie propagují stejný přístup k základním statkům<br>-Pracují s jedním nebo více kritérii spravedlnosti<br>-Některé egalitářské teorie uznávají ospravedlňující diference (zásluhy)" 
    },
    { 
        question: "Charakterizujte teorii participujících skupin - stakeholders theory:", 
        answer: "-Stakeholdeři jsou subjekty, které mají zájem na činnosti firmy nebo jsou jí nějak ovlivňovány<br>-Sekundární stakeholděři jsou např. místní společenství, veřejní aktivisté, média, stát a místní zastupitelství, veřejnost<br>-Stakeholders theory je i svými kritiky uznávána, protože upozorňuje na subjekty, které musí byznys brát v úvahu" 
    },
    { 
        question: "Jaké problémy jsou spojeny s delegováním moci?", 
        answer: "-Asymetrie informací<br>-Morální hazard<br>-Kontrola agenta principálem" 
    },
    { 
        question: "Společenská odpovědnost firmy představuje:", 
        answer: "-dobrovolnou integraci sociálních a ekologických ohledů do podnikatelské činnosti<br>-koncept, který mění tradiční vztahy mezi byznysem, vládou a neziskovým sektorem" 
    },
    { 
        question: "Jaký model corporate governance byl zaveden v ČR?", 
        answer: "-Model kombinující prvky anglosaského a německého modelu" 
    },
    { 
        question: "Moderní nástroje etického řízení představují:", 
        answer: "-Compliance<br>-Whistleblowing<br>-etický audit<br>-řízení rizik<br>-etický leadership" 
    },
    { 
        question: "Vysvětlete pojem ctnost:", 
        answer: "-Etika ctností byla hlavním tématem pro Platona, Aristotela a Tomáše Akvinského<br>-Člověk nejedná pod tlakem, ale podle svých naučených morálních postojů odrážejících ctnosti<br>-Různé kultury mohou vyznávat různé ctnosti<br>-Ctnosti nejsou vrozené, člověk si je osvojuje během života<br>-Ctnost je získaná lidská vlastnost, která dává člověku schopnost chovat se a jednat mravně" 
    },
    { 
        question: "Etika se zabývá situacemi, v nichž:", 
        answer: "-dochází ke skutečné nebo potencionální újmě jednotlivce nebo skupiny" 
    },
    { 
        question: "Charakterizujte důvody pro etické chování podniku:", 
        answer: "-Dochází k úspoře nákladů<br>-Etické chování vede k dlouhodobému úspěchu<br>-Vytváří se důvěra mezi organizacemi a jejími stakeholdery<br>-Organizace získává konkurenční výhody<br>-Vytváří se pozitivní etické klima v organizaci" 
    },
    { 
        question: "Koncept triple bottom line Johna Elkingtona (1997) vysvětluje, že firmy musí vedle dosahování zisku sledovat také:", 
        answer: "-dlouhodobou udržitelnost firmy a orientaci na dopady působení firmy v oblasti sociální a environmentální<br>-výsledky v oblasti sociální a environmentální<br>-dopady na ekologické a sociální působení firmy v komunitě" 
    },
    { 
        question: "Firemní kultura:", 
        answer: "-je nejvíce ovlivňována osobním příkladem vedení<br>-je produktem skupinové zkušenosti<br>-odráží hodnoty a etické postoje firmy" 
    },
    { 
        question: "Argumenty pro studium etiky jsou:", 
        answer: "-uznání etické dimenze podnikání<br>-řešení konfliktních zájmů stakeholderů<br>-globalizace a přímé střetávání různých kultur<br>-ekonomizace takových oblastí, jako jsou sport či kultura" 
    },
    { 
        question: "Motivace firem k CSR může být:", 
        answer: "-specificky odvětvová<br>-zlepšení vztahů se stakeholdery<br>-pravděpodobné zvýšení přidané hodnoty, jež vznikne<br>-specificky firemní" 
    },
    { 
        question: "Komu jsou určeny Cíle udržitelného rozvoje do roku 2030?", 
        answer: "-Všem zemím" 
    },
    { 
        question: "Ekonomické důvody pro uplatňování podnikatelské etiky jsou:", 
        answer: "-řešení problému \"principál-agent\"<br>-snižování transakčních nákladů<br>-orientace na dlouhodobou prosperitu<br>-zvyšování důvěry zákazníků" 
    },
    { 
        question: "Whistleblowing znamená:", 
        answer: "-upozornění na nekalé praktiky v organizaci zaměstnancem<br>-systém umožňující zaměstnanci upozornit na podezření z nekalého jednání, aniž by byl vystaven postihu" 
    },
    { 
        question: "Typologie nástrojů etického řízení:", 
        answer: "-Tradiční nástroj etického řízení jsou etické vzory<br>-Nástroje etického řízení tvoří základ etické infrastruktury podniku" 
    },
    { 
        question: "Mezi faktory stimulující společenskou odpovědnost firem patří:", 
        answer: "-směrnice EU<br>-vznik organizací podporujících společenskou odpovědnost firem<br>-tlak investorů<br>-zájem médií" 
    },
    { 
        question: "Jaká témata jsou řešena v Principech OECD pro corporate governance?", 
        answer: "-Vztahy ke stakeholderům<br>-Ochrana akcionářů<br>-Odpovědnost členů správních orgánů<br>-Fungování kapitálových trhů" 
    },
    { 
        question: "Jaký je vztah mezi etikou a morálkou?", 
        answer: "-Etika vysvětluje původ, podstatu a funkci morálky" 
    },
    { 
        question: "Koncept CSR pochází:", 
        answer: "-z USA" 
    }
];

let currentCardIndex = 0;
const flashcardElement = document.getElementById('flashcard');
const questionElement = document.getElementById('question');
const answerElement = document.getElementById('answer');
const flipCardButton = document.getElementById('flip-card');
const nextCardButton = document.getElementById('next-card');
const addCardButton = document.getElementById('add-card-btn');
const newQuestionInput = document.getElementById('new-question');
const newAnswerInput = document.getElementById('new-answer');
const messageBox = document.getElementById('message-box');

// --- Funkce pro zobrazení a správu kartiček ---

/** Zobrazí aktuální kartičku na obrazovce. */
function displayCard() {
    if (flashcards.length === 0) {
        questionElement.textContent = "Žádné kartičky. Přidejte nějaké!";
        answerElement.textContent = "Žádné kartičky.";
        return;
    }

    const card = flashcards[currentCardIndex];
    questionElement.textContent = card.question;
    
    // Používáme innerHTML pro zobrazení zalomení řádků (<br>)
    answerElement.innerHTML = card.answer; 
    flashcardElement.classList.remove('is-flipped'); // Zajistí, že je vidět otázka
}

/** Přetočí kartičku. */
function flipCard() {
    flashcardElement.classList.toggle('is-flipped');
}

/** Zobrazí další kartičku v pořadí. */
function nextCard() {
    // Resetuje třídu, aby se kartička hned nepřetočila, pokud byla předtím otočená
    flashcardElement.classList.remove('is-flipped'); 
    
    // Přejde na další kartičku a pokud je poslední, začne znovu
    currentCardIndex = (currentCardIndex + 1) % flashcards.length; 
    
    // Krátká prodleva pro vizuální efekt
    setTimeout(displayCard, 300); 
}

// --- Funkce pro přidání nové kartičky ---

/** Zobrazí zprávu (úspěch/chyba) pro uživatele. Používá vlastní box místo alert(). */
function showMessage(text, isError = false) {
    messageBox.textContent = text;
    messageBox.style.display = 'block';
    
    // Změna barvy pro chybu
    if (isError) {
        messageBox.style.backgroundColor = '#fce8e8'; // Světle červená
        messageBox.style.color = '#c00'; // Tmavě červená
        messageBox.style.borderColor = '#c00';
    } else {
        messageBox.style.backgroundColor = '#e6ffed'; // Světle zelená
        messageBox.style.color = '#00701a'; // Tmavě zelená
        messageBox.style.borderColor = '#00701a';
    }

    // Skryje zprávu po 3 sekundách
    setTimeout(() => {
        messageBox.style.display = 'none';
    }, 3000);
}

/** Zpracuje přidání nové kartičky ze vstupních polí. */
function addNewCard() {
    const question = newQuestionInput.value.trim();
    
    // Nahradí zalomení řádku z textarea za HTML tagy <br> pro správné zobrazení odstavců/bodů.
    let answer = newAnswerInput.value.trim();
    answer = answer.replace(/\n\s*\n/g, '<br><br>').replace(/\n/g, '<br>');

    // Validace vstupů
    if (question === "" || answer === "") {
        showMessage("Vyplňte prosím obě pole (otázku i odpověď)!", true);
        return;
    }

    // Vytvoří novou kartičku
    const newCard = { question: question, answer: answer };
    flashcards.push(newCard);

    // Zpráva o úspěchu a reset formuláře
    showMessage("Nová kartička byla úspěšně přidána!", false);
    newQuestionInput.value = "";
    newAnswerInput.value = "";
    
    // Pokud je to první kartička, okamžitě ji zobrazí
    if (flashcards.length === 1) {
        currentCardIndex = 0;
        displayCard();
    }
}

// --- Spuštění a naslouchání událostem ---

// Připojení event listenerů
flipCardButton.addEventListener('click', flipCard);
nextCardButton.addEventListener('click', nextCard);
addCardButton.addEventListener('click', addNewCard);

// Inicializace zobrazení první kartičky při načtení
displayCard();