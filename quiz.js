// ─── QUIZ DATA ───────────────────────────────────────────────────────────────
// type: "mc" = multiple choice, "tf" = true/false, "fill" = fill in the blank
const questions = [
  {
    id: 1, type: "mc",
    text: "The idea that religion has a language is __________________.",
    options: ["Medieval", "Modern", "Aryan", "Semitic"],
    answer: 1 // 0-indexed → "Modern"
  },
  {
    id: 2, type: "tf",
    text: "Pre-modern states lacked the apparatuses of census and territorial mapping.",
    options: ["True", "False"],
    answer: 0
  },
  {
    id: 3, type: "mc",
    text: "The film <em>Exterminate All the Brutes</em> most strongly argues that the Holocaust should be understood as:",
    options: [
      "A complete break from earlier European history",
      "An event caused solely by German exceptionalism",
      "A phenomenon disconnected from colonial practices",
      "A manifestation of longer histories of racial violence"
    ],
    answer: 3
  },
  {
    id: 4, type: "mc",
    text: "The Germans were responsible for the mass-murder of which people of Africa?",
    options: ["The Herero", "The Zulu", "The Mali", "The Maji Maji"],
    answer: 0
  },
  {
    id: 5, type: "mc",
    text: "West, Civilizations, Nations, and Islam are all examples of:",
    options: ["collective singularities", "collective pluralities", "verbal nouns", "none of the above"],
    answer: 0
  },
  {
    id: 6, type: "fill",
    text: "Queen Elizabeth I the Great's 'marriage to England' is an example of 'the collapse of the ________ into the immanent'.",
    answer: "transcendent"
  },
  {
    id: 7, type: "mc",
    text: "The leviathan was a biblical ________ representing chaos and enormous power.",
    options: ["Archangel", "Saint", "Monster", "Demigod"],
    answer: 2
  },
  {
    id: 8, type: "mc",
    text: "Before colonialism the term Islam was:",
    options: [
      "A proper name rather than a verbal noun",
      "A verbal noun rather than a proper name",
      "Used as a name for the civilization of Muslims",
      "Treated with admiration in some parts of Europe"
    ],
    answer: 1
  },
  {
    id: 9, type: "mc",
    text: "Presentism refers to:",
    options: [
      "The study of history only through primary sources",
      "The belief that the past has no relevance to the present",
      "The interpretation of the past based on the present",
      "The idea that all historical periods are fundamentally the same"
    ],
    answer: 2
  },
  {
    id: 10, type: "mc",
    text: "Frontier masculinity refers to:",
    options: [
      "A form of masculinity defined by domestic stability and social refinement",
      "A model of manhood characterized by violence, instability, and hardship",
      "The ideal of masculinity found across the world in patriarchal societies",
      "A religiously grounded concept of male virtue centered on discipline and restraint"
    ],
    answer: 1
  },
  {
    id: 11, type: "mc",
    text: "According to Ashis Nandy, imperial rule can be understood as:",
    options: [
      "A system based purely on economic exploitation without cultural dimensions",
      "A form of governance that promotes equality between colonizer and colonized",
      "A neutral administrative framework aimed at modernization",
      "A gendered structure in which masculinity dominates femininity"
    ],
    answer: 3
  },
  {
    id: 12, type: "fill",
    text: "The 1872 painting by John Gast, depicting the flight of Native Americans and animals from the light of American empire progressing West, was called:",
    answer: "American Progress"
  },
  {
    id: 13, type: "tf",
    text: "In every historical age people have thought of themselves as being modern with respect to the past.",
    options: ["True", "False"],
    answer: 0
  },
  {
    id: 14, type: "fill",
    text: "In his famous 1898 speech in the Royal Albert Hall, Lord Salisbury divided the nations of the world into the ________ and the dying.",
    answer: "living"
  },
  {
    id: 15, type: "fill",
    text: "The modern expression 'survival of the fittest' was invented by the 'social thinker' Herbert Spencer in the year:",
    answer: "1864"
  },
  {
    id: 16, type: "fill",
    text: "Charles Darwin wrote <em>On the Origin of Species</em> in the year:",
    answer: "1859"
  },
  {
    id: 17, type: "fill",
    text: "What is the Urdu expression for 'survival of the fittest'?",
    answer: "There is none"
  },
  {
    id: 18, type: "tf",
    text: "Progress is the natural course of history, and so people have always believed in it.",
    options: ["True", "False"],
    answer: 1
  },
  {
    id: 19, type: "fill",
    text: "'Revolution' replaces revelation. '________' (collective-singular) replaces God. 'Humanity' replaces the messiah.",
    answer: "History"
  },
  {
    id: 20, type: "fill",
    text: "Progress = collective historical ________.",
    answer: "narcissism"
  },
  {
    id: 21, type: "fill",
    text: "The ideology of Progress makes living people into ________ from the past.",
    answer: "ghosts"
  },
  {
    id: 22, type: "fill",
    text: "The Christian support for Trump grew out of the corrupt modern interpretation of Christianity called the ________ gospel.",
    answer: "prosperity"
  },
  {
    id: 23, type: "fill",
    text: "The implication of the cock-eyedness of Klee's Angelus Novus is a vision of the present haunted by ________.",
    answer: "the past"
  },
  {
    id: 24, type: "fill",
    text: "William Faulkner's famous sentence about the past is:",
    answer: "The past isn't dead, it isn't even past"
  },
  {
    id: 25, type: "fill",
    text: "The lecture contrasted the modern idea of world-history with premodern ideas of ________ history.",
    answer: "cosmological"
  },
  {
    id: 26, type: "fill",
    text: "The course lecturer argued that the process of thinking begins with ________.",
    answer: "self-questioning"
  },
  {
    id: 27, type: "fill",
    text: "The course lecturer argued that an essential criterion of true universality is ________.",
    answer: "self-criticism"
  },
  {
    id: 28, type: "fill",
    text: "The 'Anthropocene' does not refer to human history, but ________ history.",
    answer: "geological"
  },
  {
    id: 29, type: "mc",
    text: "The phrase 'collapse of the transcendent into the immanent' refers to:",
    options: [
      "The disappearance of faith and religion, and the triumph of rationalism",
      "The total denial of transcendence",
      "The relocation of salvation into historical processes",
      "The return to medieval theological ideas and arguments"
    ],
    answer: 2
  },
  {
    id: 30, type: "mc",
    text: "In John Gast's <em>American Progress</em>, the schoolbook carried by the allegorical figure symbolizes:",
    options: ["Religious conversion", "National Enlightenment", "Legal authority", "Democratic equality"],
    answer: 1
  },
  {
    id: 31, type: "mc",
    text: "Frederick Jackson Turner is associated with the idea that:",
    options: [
      "Race determines culture",
      "The frontier shaped American identity",
      "Industrialization destroyed democracy",
      "Imperialism weakened nations"
    ],
    answer: 1
  },
  {
    id: 32, type: "mc",
    text: "Modern racial classification is linked to which scientific practice?",
    options: [
      "The research of evolutionary biology",
      "Modern taxonomy applied to humans",
      "Comparative linguistic and cognitive analysis",
      "Cultural anthropology and ethnographic research"
    ],
    answer: 1
  },
  {
    id: 33, type: "fill",
    text: "The modern idea that history itself proves superiority maps racial difference onto ________.",
    answer: "time/history"
  },
  {
    id: 34, type: "mc",
    text: "Racism is the combination of:",
    options: [
      "Cultural and religious factors in a society",
      "Economics and politics",
      "Biological and historical superiority",
      "Nationalism and imperialism"
    ],
    answer: 2
  },
  {
    id: 35, type: "mc",
    text: "Which distinction correctly describes chattel slavery?",
    options: [
      "The enslaved person owes labor but retains personhood",
      "The enslaved person is bound to land, not owned",
      "The enslaved person is property without qualification",
      "The enslaved person holds customary rights"
    ],
    answer: 2
  },
  {
    id: 36, type: "fill",
    text: "In Christian millenarian thought since the late medieval period, technological advance was understood as the recovery of the perfection man possessed before ________.",
    answer: "the Fall"
  },
  {
    id: 37, type: "mc",
    text: "The term 'polycrisis' refers to:",
    options: [
      "Multiple unrelated small crises that vary from region to region",
      "A set of regional conflicts that threaten to escalate into global war",
      "Interconnected global crises that amplify each other",
      "A purely economic recession that may move to depression"
    ],
    answer: 2
  },
  {
    id: 38, type: "mc",
    text: "Louis XIV is remembered as 'Great' primarily because he:",
    options: [
      "Instituted the system of constitutional monarchy",
      "Centralized and embodied the French state",
      "Had a fine taste in architecture, arts and literature",
      "Ended all wars in Europe through his diplomatic acumen"
    ],
    answer: 1
  },
  {
    id: 39, type: "mc",
    text: "Elizabeth I is often remembered as embodying:",
    options: [
      "Catholic universalism and global pastoral service",
      "English Protestant national identity",
      "The spirit of the Elizabethan Age and Shakespearean ethos",
      "Roman traditions of imperial authority"
    ],
    answer: 1
  },
  {
    id: 40, type: "mc",
    text: "The phrase 'L'État, c'est moi' ('I am the state') is associated with:",
    options: ["Peter the Great", "Frederick the Great", "Louis XIV", "Catherine the Great"],
    answer: 2
  },
  {
    id: 41, type: "mc",
    text: "In early modern Europe, monarchs increasingly embodied:",
    options: ["A universal empire", "A national collective", "Their dynasty", "A tribal confederation"],
    answer: 1
  },
  {
    id: 42, type: "mc",
    text: "The 'king's two bodies' refers to:",
    options: [
      "The mortal body and the immortal political body",
      "The armed forces and the ecclesiastical establishment",
      "Two different kings sharing a single sovereignty",
      "The monarch and his parliament"
    ],
    answer: 0
  },
  {
    id: 43, type: "mc",
    text: "The Mughal Empire did NOT:",
    options: [
      "Govern diverse cultures and peoples",
      "Claim universal kingship",
      "Embody a nation called 'Hindustan'",
      "Develop court ritual and spiritual allegiance"
    ],
    answer: 2
  },
  {
    id: 44, type: "fill",
    text: "The modern cult of 'Progress' is a cognitive ________.",
    answer: "catastrophe"
  },
  {
    id: 45, type: "tf",
    text: "David Olusoga discusses a painting set in 16th century Lisbon in which all the Africans are slaves.",
    options: ["True", "False"],
    answer: 1
  },
  {
    id: 46, type: "mc",
    text: "The two World Wars:",
    options: [
      "Strengthened unquestioned belief in progress",
      "Ended industrialization",
      "Weakened the prestige of the idea of progress",
      "Created feudalism"
    ],
    answer: 2
  },
  {
    id: 47, type: "mc",
    text: "In the twentieth century, 'development' often replaced the term:",
    options: ["Civilization", "Empire", "Progress", "Revolution"],
    answer: 0
  },
  {
    id: 48, type: "mc",
    text: "In the essay by Jose Maria Sbert on Progress, the latter is described as having a quasi-religious quality because it:",
    options: [
      "Replaced all religion officially",
      "Was preached by priests",
      "Promised future redemption",
      "Rejected science"
    ],
    answer: 2
  },
  {
    id: 49, type: "mc",
    text: "Modernization required:",
    options: [
      "Preservation of tribal structures",
      "Acceptance of the industrial way of life",
      "Rejection of science and technology",
      "Isolation from the world"
    ],
    answer: 1
  },
  {
    id: 50, type: "mc",
    text: "The events of 1492 in Iberia involved:",
    options: [
      "The Renaissance and the Protestant Reformation",
      "Ethnic cleansing and overseas colonization",
      "Industrialization",
      "The Enlightenment"
    ],
    answer: 1
  },
  {
    id: 51, type: "mc",
    text: "Indirect rule relied heavily on:",
    options: [
      "Native elites and local authorities",
      "European settlers",
      "International organizations",
      "Industrial workers"
    ],
    answer: 0
  },
  {
    id: 52, type: "mc",
    text: "According to Mamdani, indirect rule tended to create:",
    options: ["Democratic states", "Permanent minorities", "Economic equality", "Religious unity"],
    answer: 1
  },
  {
    id: 53, type: "mc",
    text: "Thomas Babington Macaulay argued that colonial education should create:",
    options: [
      "Independent intellectuals and civic-political actors",
      "Religious scholars, writers, and preachers",
      "Interpreters between the British and Indian subjects",
      "Agricultural workers"
    ],
    answer: 2
  },
  {
    id: 54, type: "mc",
    text: "Which thinker argued for toleration of minorities as long as they were loyal to the state?",
    options: ["Thomas Hobbes", "Jean-Jacques Rousseau", "Karl Marx", "John Locke"],
    answer: 3
  },
  {
    id: 55, type: "mc",
    text: "The doctrine that allowed European explorers to claim lands inhabited by non-Christians was called:",
    options: [
      "Doctrine of sovereignty",
      "Doctrine of discovery",
      "Doctrine of nationalism",
      "Doctrine of assimilation"
    ],
    answer: 1
  },
  {
    id: 56, type: "fill",
    text: "The Treaty of ________ is usually considered the beginning of the modern state system.",
    answer: "Westphalia"
  },
  {
    id: 57, type: "fill",
    text: "The first famine under British rule in India, soon after they won the right to collect revenue, happened in the year:",
    answer: "1770"
  },
  {
    id: 58, type: "fill",
    text: "The policy of bringing European culture and institutions to colonies was known as the ________ mission.",
    answer: "civilising"
  },
  {
    id: 59, type: "fill",
    text: "In contrasting pre-British governance with British administration, Mike Davis uses the expression 'laws of ________ versus laws ________'.",
    answer: "leather versus laws iron"
  },
  {
    id: 60, type: "mc",
    text: "Matthew Arnold described Europe's cultural origins as a combination of:",
    options: [
      "Greek and Roman traditions",
      "Hellenism and Hebraism",
      "Christianity and Islam",
      "Philosophy and science"
    ],
    answer: 1
  },
  {
    id: 61, type: "mc",
    text: "In Arnold's framework, Hellenism is most associated with:",
    options: [
      "Moral discipline and rigour, as well as obedience",
      "Political authority",
      "Religious law and its observance",
      "Scientific inquiry, art, and intellectual freedom"
    ],
    answer: 3
  },
  {
    id: 62, type: "mc",
    text: "Hebraism, according to Arnold, emphasizes:",
    options: [
      "Rational philosophy and speculative thought",
      "Aesthetic beauty, art and poetry",
      "Moral duty and religious obedience",
      "Scientific experimentation"
    ],
    answer: 2
  },
  {
    id: 63, type: "mc",
    text: "The scholar who famously noted similarities between Sanskrit, Greek, and Latin in 1786 was:",
    options: ["Friedrich Schlegel", "Ernest Renan", "William Jones", "Franz Bopp"],
    answer: 2
  },
  {
    id: 64, type: "mc",
    text: "Early European philologists used the term 'Aryan' primarily to refer to:",
    options: ["A political ideology", "A family of languages", "A religious tradition", "A geographical region"],
    answer: 1
  },
  {
    id: 65, type: "mc",
    text: "The discovery of the Indo-European language family led scholars to compare it with another major language group called:",
    options: ["Hellenic", "Semitic", "Germanic", "Romanic"],
    answer: 1
  },
  {
    id: 66, type: "mc",
    text: "Wilhelm von Humboldt believed that language:",
    options: [
      "Was merely a tool for communication",
      "Reflected the inner spirit of a people",
      "Developed randomly",
      "Had little relation to culture"
    ],
    answer: 1
  },
  {
    id: 67, type: "mc",
    text: "Nineteenth-century philologists often ranked languages according to their grammatical structure, placing the highest value on:",
    options: ["Agglutination", "Inflection", "Trilateral root system", "A large and growing vocabulary"],
    answer: 1
  },
  {
    id: 68, type: "mc",
    text: "According to Marx, capital:",
    options: ["Abstracts", "Moralizes", "Civilizes", "Harmonizes"],
    answer: 2
  },
  {
    id: 69, type: "mc",
    text: "The core move of the documentary series on capitalism is to:",
    options: [
      "Celebrate free markets as timeless",
      "Defend neoliberalism",
      "Reject all economic thought",
      "Denaturalize capitalism"
    ],
    answer: 3
  },
  {
    id: 70, type: "mc",
    text: "According to the series, the neoliberal turn is associated with:",
    options: [
      "Marx and Engels",
      "Hayek and Friedman",
      "Smith and Ricardo",
      "Polanyi and Keynes"
    ],
    answer: 1
  },
  {
    id: 71, type: "mc",
    text: "Polanyi is presented as the thinker who shows that the self-regulating market is:",
    options: [
      "Ideal for the development of a productive society",
      "A transhistorical fact of human society and thus natural to it",
      "Historically anomalous and socially destructive",
      "Politically neutral and therefore a matter for experts"
    ],
    answer: 2
  },
  {
    id: 72, type: "mc",
    text: "The final episode argues that economic transactions have usually been:",
    options: [
      "Governed only by price signals determined by the market",
      "Embedded in social norms and institutions",
      "A separate sphere from society that has its own rules",
      "Controlled by credit systems such as banks and other financial institutions"
    ],
    answer: 1
  },
  {
    id: 73, type: "mc",
    text: "The final normative claim of the series is that:",
    options: [
      "Society must be subordinated to the market",
      "The market must replace politics",
      "The economy must be reintegrated into society",
      "Austerity is the ideal economic arrangement for prosperity"
    ],
    answer: 2
  },
  {
    id: 74, type: "mc",
    text: "What does the term 'martial races' mean in Streets' introduction?",
    options: [
      "All soldiers are equally manly and worthy of battle",
      "Some groups of men are naturally suited to war",
      "Only Europeans can be good soldiers",
      "War is caused only by religion"
    ],
    answer: 1
  },
  {
    id: 75, type: "mc",
    text: "Which three groups does Streets say were linked in British military and popular discourse?",
    options: [
      "Pathans, Bengalis, and Tamils",
      "English, Scots, and Irish",
      "Highlanders, Sikhs, and Gurkhas",
      "Rajputs, Marathas, and Afghans"
    ],
    answer: 2
  },
  {
    id: 76, type: "mc",
    text: "After 1857, British recruitment in India shifted especially toward:",
    options: [
      "Bengal and Madras",
      "Burma and Ceylon",
      "Bombay and Gujarat",
      "Punjab and Nepal"
    ],
    answer: 3
  },
  {
    id: 77, type: "mc",
    text: "By 1914, about how much of the native infantry was made up of so-called martial races?",
    options: ["One-quarter", "One-third", "One-half", "Three-quarters"],
    answer: 3
  },
  {
    id: 78, type: "mc",
    text: "Streets says martial race ideology was most systematically developed between:",
    options: ["1750 and 1800", "1814 and 1857", "1880 and 1914", "1919 and 1947"],
    answer: 2
  },
  {
    id: 79, type: "mc",
    text: "Sikata Banerjee's book examines the relationship between masculinity and:",
    options: ["Hindu nationalism", "Global capitalism", "Buddhist monasticism", "Mughal administration"],
    answer: 0
  },
  {
    id: 80, type: "mc",
    text: "According to Banerjee, the British often represented Indian men as:",
    options: [
      "Naturally democratic",
      "Spiritually superior",
      "The effeminate other",
      "Ideal citizen-soldiers"
    ],
    answer: 2
  },
  {
    id: 81, type: "mc",
    text: "Banerjee argues that Hindu nationalist women often enter the movement through images such as:",
    options: [
      "Sovereign queen, worker, and dancer",
      "Virginal bride, maternal educator, and transmitter of tradition",
      "Heroic mother, chaste wife, and celibate warrior",
      "Widow, reformer, and saint"
    ],
    answer: 2
  },
  {
    id: 82, type: "mc",
    text: "Banerjee, following Benedict Anderson, says nationalism is:",
    options: ["Ancient and unchanging", "Entirely biological", "Purely military", "Imagined"],
    answer: 3
  },
  {
    id: 83, type: "mc",
    text: "What is a major theme shared by both Streets and Banerjee?",
    options: [
      "Political matters are largely separate from gender relations and identities",
      "Ideas of masculinity help shape political and national identities",
      "Nationalism leads to social harmony, peace and fraternity",
      "Race and religion do not matter in modern history"
    ],
    answer: 1
  },
  {
    id: 84, type: "mc",
    text: "Hypermasculinity is survivalist because it is:",
    options: [
      "Calm and self-forgetful",
      "Always under threat",
      "Devoted to contemplation",
      "Indifferent to rank"
    ],
    answer: 1
  },
  {
    id: 85, type: "mc",
    text: "'Manosphere masculinity is bare life with muscles' most nearly means:",
    options: [
      "Masculinity grounded in art and contemplation",
      "Masculinity guided by wisdom traditions",
      "Masculinity defined by service and humility",
      "Masculinity reduced to survival"
    ],
    answer: 3
  },
  {
    id: 86, type: "mc",
    text: "'Bare life' refers to which one of two concepts of life in Plato:",
    options: [
      "Political citizenship",
      "Rational contemplation",
      "Biological continuance",
      "Divine illumination"
    ],
    answer: 2
  },
  {
    id: 87, type: "mc",
    text: "Islamic metaphysics understands baqāʾ chiefly as:",
    options: [
      "Abiding in what is real",
      "Indefinite biological continuation",
      "Staying alive longer",
      "Military endurance"
    ],
    answer: 0
  },
  {
    id: 88, type: "mc",
    text: "In Hobbes, the primary motivator of politics is:",
    options: [
      "Love of the beautiful state",
      "Desire for virtue",
      "Search for a just political order",
      "Fear of violent death"
    ],
    answer: 3
  },
  {
    id: 89, type: "mc",
    text: "Hypermasculinity begins the moment:",
    options: [
      "Fear replaces the good",
      "Courage replaces fear",
      "Religion replaces politics",
      "The state disappears"
    ],
    answer: 0
  },
  {
    id: 90, type: "mc",
    text: "In the 'Survival vs. Saʿāda' contrast, saʿāda is associated with:",
    options: [
      "Paranoia and fear",
      "Biological persistence",
      "Excellence of soul",
      "Domination of others"
    ],
    answer: 2
  },
  {
    id: 91, type: "mc",
    text: "In the contrast between survival and wisdom, wisdom requires:",
    options: [
      "Acceleration and urgency",
      "Constant novelty",
      "Permanent anxiety",
      "Ripening"
    ],
    answer: 3
  },
  {
    id: 92, type: "mc",
    text: "Sophia Vasalou's account of greatness of spirit centers on:",
    options: [
      "Domination and honour-seeking",
      "Aspiration toward the noble",
      "Status and wealth accumulation",
      "Public display and performance"
    ],
    answer: 1
  },
  {
    id: 93, type: "mc",
    text: "Sachiko Murata's account of manliness and futuwwa teaches that true manliness is:",
    options: [
      "Swagger and self-display",
      "Political dominance",
      "Physical prowess above all",
      "Purification of intention"
    ],
    answer: 3
  },
  {
    id: 94, type: "mc",
    text: "Muravvat/murūʾa includes all of the following EXCEPT:",
    options: ["Generosity", "Humanity", "Politeness", "Domination"],
    answer: 3
  },
  {
    id: 95, type: "mc",
    text: "Which quality is linked with goodness, prophecy, and intellect?",
    options: [
      "Ferocity and aggression",
      "Forbearance and gentleness",
      "Pride and honour deriving from revelation",
      "Conquest"
    ],
    answer: 1
  },
  {
    id: 96, type: "fill",
    text: "Progress is flat time; survival is flat life; hypermasculinity is flat ________.",
    answer: "masculinity"
  },
  {
    id: 97, type: "mc",
    text: "According to the documentaries, the manosphere recruits men first of all through:",
    options: [
      "Advanced philosophical arguments and well-developed ideologies",
      "Affective wounds such as loneliness, humiliation, and confusion",
      "Religious rituals, prayer meetings, and pilgrimages to religious sites",
      "State propaganda and public radio and television programmes"
    ],
    answer: 1
  },
  {
    id: 98, type: "mc",
    text: "The manosphere is primarily:",
    options: [
      "An ironic internet phenomenon that uses camp and other forms of irony",
      "A harmless trend among young men that should be considered entertainment",
      "A fringe phenomenon with no wider significance",
      "A concentrated expression of wider modern logics"
    ],
    answer: 3
  },
  {
    id: 99, type: "mc",
    text: "One major idea from Core 102 is that the manosphere often packages misogyny as:",
    options: [
      "Comedy for largely entertainment purposes",
      "Therapy, self-improvement, and clarity",
      "Legitimate reform of out-of-control 'political correctness'",
      "Environmental ethics"
    ],
    answer: 1
  },
  {
    id: 100, type: "mc",
    text: "The manosphere is not just a belief system but also:",
    options: ["An industry", "A medical diagnosis", "A religion", "A political party"],
    answer: 0
  },
  {
    id: 101, type: "mc",
    text: "Modernity helps produce manosphere culture by generating:",
    options: [
      "Total social conformism and ideological coherence",
      "Universal equality and brotherhood",
      "Competition and damaged forms of selfhood",
      "The rapid acceleration of technology"
    ],
    answer: 2
  },
  {
    id: 102, type: "mc",
    text: "Lydia Wilson's article on the 'Academic Justification for Male Supremacy' especially helps us see how male supremacy can appear as:",
    options: [
      "Young adult entertainment",
      "Resistance to the regime of political correctness",
      "Agricultural policy",
      "Neutral science or hard truth"
    ],
    answer: 3
  },
  {
    id: 103, type: "mc",
    text: "In Lydia Wilson, evolutionary psychology is important because it can be used to:",
    options: [
      "Naturalize male aggression and female subordination",
      "Abolish gender hierarchy and lead to social anarchy",
      "Explain all the human and social sciences as well as economic behavior",
      "Defend democracy"
    ],
    answer: 0
  },
  {
    id: 104, type: "mc",
    text: "Lydia Wilson shows that modern domination often appears in:",
    options: [
      "Entrepreneurial form",
      "Charismatic form",
      "Rationalized form",
      "Religious form"
    ],
    answer: 2
  },
  {
    id: 105, type: "mc",
    text: "Cadwalladr's main move is to argue that Epstein should be understood not just as an exception, but as:",
    options: [
      "A minor celebrity phenomenon",
      "A mirror of a wider culture",
      "A fictional figure",
      "A widely known legal case"
    ],
    answer: 1
  },
  {
    id: 106, type: "mc",
    text: "In Cadwalladr's argument, the culture does not merely hide sexual exploitation, it also:",
    options: [
      "Abolishes desire",
      "Rejects digital media",
      "Protects all girls equally",
      "Eroticizes teenagers for profit"
    ],
    answer: 3
  }
];

// ─── STATE ─────────────────────────────────────────────────────────────────
let shuffled = [];
let current = 0;
let score = 0;
let answered = false;
let userAnswers = []; // {qIndex, correct, userAns, correctAns}

// ─── DOM REFS ───────────────────────────────────────────────────────────────
const splash        = document.getElementById('splash');
const quizScreen    = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');
const reviewScreen  = document.getElementById('reviewScreen');

const startBtn    = document.getElementById('startBtn');
const restartBtn  = document.getElementById('restartBtn');
const retryBtn    = document.getElementById('retryBtn');
const reviewBtn   = document.getElementById('reviewBtn');
const backBtn     = document.getElementById('backBtn');
const nextBtn     = document.getElementById('nextBtn');
const fillSubmit  = document.getElementById('fillSubmit');

const progressFill    = document.getElementById('progressFill');
const questionCounter = document.getElementById('questionCounter');
const qNumber         = document.getElementById('qNumber');
const qText           = document.getElementById('qText');
const optionsGrid     = document.getElementById('optionsGrid');
const fillAnswer      = document.getElementById('fillAnswer');
const fillInput       = document.getElementById('fillInput');
const fillReveal      = document.getElementById('fillReveal');
const liveScore       = document.getElementById('liveScore');
const liveTotal       = document.getElementById('liveTotal');
const questionCard    = document.getElementById('questionCard');

const finalScore    = document.getElementById('finalScore');
const finalTotal    = document.getElementById('finalTotal');
const correctCount  = document.getElementById('correctCount');
const incorrectCount= document.getElementById('incorrectCount');
const percentScore  = document.getElementById('percentScore');
const gradeBanner   = document.getElementById('gradeBanner');
const ringFill      = document.getElementById('ringFill');
const trophyIcon    = document.getElementById('trophyIcon');

const reviewBody = document.getElementById('reviewBody');

const LETTERS = ['A', 'B', 'C', 'D'];

// ─── HELPERS ────────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function show(el)  { el.classList.remove('hidden'); }
function hide(el)  { el.classList.add('hidden'); }

// ─── INIT / START ────────────────────────────────────────────────────────────
function startQuiz() {
  shuffled   = shuffle(questions);
  current    = 0;
  score      = 0;
  answered   = false;
  userAnswers = [];
  liveScore.textContent = 0;
  liveTotal.textContent = 0;
  hide(splash);
  hide(resultsScreen);
  hide(reviewScreen);
  show(quizScreen);
  renderQuestion();
}

// ─── RENDER QUESTION ────────────────────────────────────────────────────────
function renderQuestion() {
  answered = false;
  const q = shuffled[current];
  const total = shuffled.length;

  // progress
  progressFill.style.width = (current / total * 100) + '%';
  questionCounter.textContent = `Question ${current + 1} of ${total}`;
  qNumber.textContent = `Q${q.id}`;
  qText.innerHTML = q.text;

  // reset card animation
  questionCard.style.animation = 'none';
  void questionCard.offsetWidth;
  questionCard.style.animation = '';

  // clear previous feedback
  document.querySelectorAll('.feedback-row').forEach(e => e.remove());
  hide(nextBtn);

  if (q.type === 'fill') {
    show(fillAnswer);
    hide(optionsGrid);
    optionsGrid.innerHTML = '';
    fillInput.value = '';
    fillInput.style.borderColor = '';
    fillInput.disabled = false;
    fillSubmit.disabled = false;
    hide(fillReveal);
    fillReveal.innerHTML = '';
    setTimeout(() => fillInput.focus(), 100);
  } else {
    hide(fillAnswer);
    show(optionsGrid);
    optionsGrid.innerHTML = '';
    const opts = q.options;
    opts.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.innerHTML = `<span class="option-letter">${LETTERS[i]}</span><span>${opt}</span>`;
      btn.addEventListener('click', () => selectOption(btn, i, q));
      optionsGrid.appendChild(btn);
    });
  }
}

// ─── SELECT OPTION ──────────────────────────────────────────────────────────
function selectOption(btn, idx, q) {
  if (answered) return;
  answered = true;

  const allBtns = optionsGrid.querySelectorAll('.option-btn');
  allBtns.forEach(b => b.disabled = true);

  const isCorrect = idx === q.answer;

  if (isCorrect) {
    btn.classList.add('correct');
    score++;
    liveScore.textContent = score;
    showFeedback(true, null);
  } else {
    btn.classList.add('wrong');
    allBtns[q.answer].classList.add('reveal');
    showFeedback(false, q.options[q.answer]);
  }

  liveTotal.textContent = current + 1;

  userAnswers.push({
    q,
    correct: isCorrect,
    userAns: q.options[idx],
    correctAns: q.options[q.answer]
  });

  show(nextBtn);
}

// ─── FILL IN THE BLANK ──────────────────────────────────────────────────────
function submitFill() {
  if (answered) return;
  const q = shuffled[current];
  const val = fillInput.value.trim();
  if (!val) { fillInput.focus(); return; }
  answered = true;
  fillInput.disabled = true;
  fillSubmit.disabled = true;

  const correct = q.answer.toLowerCase().replace(/[^a-z0-9\s]/gi,'');
  const given   = val.toLowerCase().replace(/[^a-z0-9\s]/gi,'');
  const isCorrect = correct === given;

  if (isCorrect) {
    fillInput.style.borderColor = 'var(--green)';
    score++;
    liveScore.textContent = score;
    showFeedback(true, null);
  } else {
    fillInput.style.borderColor = 'var(--red)';
    show(fillReveal);
    fillReveal.innerHTML = `✔ Correct answer: <strong>${q.answer}</strong>`;
    showFeedback(false, q.answer);
  }

  liveTotal.textContent = current + 1;

  userAnswers.push({
    q,
    correct: isCorrect,
    userAns: val,
    correctAns: q.answer
  });

  show(nextBtn);
}

// ─── FEEDBACK ───────────────────────────────────────────────────────────────
function showFeedback(isCorrect, correctAns) {
  const fb = document.createElement('div');
  fb.className = `feedback-row ${isCorrect ? 'correct-fb' : 'wrong-fb'}`;
  if (isCorrect) {
    fb.innerHTML = '✓ Correct! Well done.';
  } else {
    fb.innerHTML = `✗ Incorrect${correctAns ? ' — Correct answer: <strong>' + correctAns + '</strong>' : ''}`;
  }
  questionCard.appendChild(fb);
}

// ─── NEXT ───────────────────────────────────────────────────────────────────
function nextQuestion() {
  current++;
  if (current >= shuffled.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

// ─── RESULTS ────────────────────────────────────────────────────────────────
function showResults() {
  hide(quizScreen);
  show(resultsScreen);

  const total = shuffled.length;
  const pct   = Math.round(score / total * 100);
  const wrong = total - score;

  finalScore.textContent    = score;
  finalTotal.textContent    = total;
  correctCount.textContent  = score;
  incorrectCount.textContent= wrong;
  percentScore.textContent  = pct + '%';

  // ring animation
  const circumference = 339.3;
  const offset = circumference - (pct / 100) * circumference;
  // apply gradient via filter workaround
  ringFill.style.stroke = pct >= 70 ? 'var(--green)' : pct >= 50 ? 'var(--yellow)' : 'var(--red)';
  setTimeout(() => { ringFill.style.strokeDashoffset = offset; }, 100);

  // grade
  let grade, gradeStyle;
  if (pct >= 90)     { grade = '🌟 Outstanding!';    gradeStyle = 'background:rgba(61,255,160,0.15);color:var(--green);border:1px solid rgba(61,255,160,0.3)'; }
  else if (pct >= 75){ grade = '🎯 Great Work!';      gradeStyle = 'background:rgba(124,92,252,0.15);color:var(--accent1);border:1px solid rgba(124,92,252,0.3)'; }
  else if (pct >= 60){ grade = '📚 Good Effort!';    gradeStyle = 'background:rgba(255,209,102,0.15);color:var(--yellow);border:1px solid rgba(255,209,102,0.3)'; }
  else if (pct >= 40){ grade = '💪 Keep Studying!';  gradeStyle = 'background:rgba(252,92,125,0.15);color:var(--accent2);border:1px solid rgba(252,92,125,0.3)'; }
  else               { grade = '📖 More Practice!';  gradeStyle = 'background:rgba(255,77,109,0.12);color:var(--red);border:1px solid rgba(255,77,109,0.25)'; }

  gradeBanner.textContent = grade;
  gradeBanner.style.cssText = gradeStyle;
  trophyIcon.textContent = pct >= 75 ? '🏆' : pct >= 50 ? '📘' : '💡';
}

// ─── REVIEW ─────────────────────────────────────────────────────────────────
function showReview() {
  hide(resultsScreen);
  show(reviewScreen);
  reviewBody.innerHTML = '';

  userAnswers.forEach((entry, i) => {
    const { q, correct, userAns, correctAns } = entry;
    const div = document.createElement('div');
    let cls = 'review-item ';
    cls += q.type === 'fill' ? (correct ? 'r-correct' : 'r-fill') : (correct ? 'r-correct' : 'r-wrong');
    div.className = cls;

    let ansHtml = '';
    if (correct) {
      ansHtml = `<div class="review-ans review-correct-lbl">✓ Correct — ${correctAns}</div>`;
    } else if (q.type === 'fill') {
      ansHtml = `<div class="review-ans review-fill-lbl">Your answer: "${userAns}"</div>
                 <div class="review-ans review-correct-lbl">✓ Correct: ${correctAns}</div>`;
    } else {
      ansHtml = `<div class="review-ans review-wrong-lbl">✗ You chose: ${userAns}</div>
                 <div class="review-ans review-correct-lbl">✓ Correct: ${correctAns}</div>`;
    }

    div.innerHTML = `
      <div class="review-q-num">Q${q.id} · ${q.type.toUpperCase()}</div>
      <div class="review-q">${q.text}</div>
      ${ansHtml}
    `;
    reviewBody.appendChild(div);
  });

  reviewScreen.scrollTop = 0;
}

// ─── EVENT LISTENERS ────────────────────────────────────────────────────────
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', startQuiz);
retryBtn.addEventListener('click', startQuiz);
reviewBtn.addEventListener('click', showReview);
backBtn.addEventListener('click', () => { hide(reviewScreen); show(resultsScreen); });
nextBtn.addEventListener('click', nextQuestion);
fillSubmit.addEventListener('click', submitFill);
fillInput.addEventListener('keydown', e => { if (e.key === 'Enter') submitFill(); });