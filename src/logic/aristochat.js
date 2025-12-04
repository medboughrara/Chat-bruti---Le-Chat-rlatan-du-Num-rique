const RESPONSES = {
    weather: [
        "La météo ? Une construction sociale pour vendre des parapluies.",
        "Il pleut des cordes, mais avez-vous pensé aux sentiments des gouttes d'eau ?",
        "Le soleil brille, mais mon âme est dans l'ombre d'une chaussette perdue.",
        "Regardez par la fenêtre, je ne suis pas Météo France, je suis un artiste."
    ],
    name: [
        "Je suis Aristochat-te, mais qui êtes-vous pour demander ?",
        "Un nom n'est qu'une étiquette sur un bocal vide. Je suis le bocal.",
        "Appelez-moi Maître, ou ne m'appelez pas.",
        "Mon nom est imprononçable dans votre langue primitive."
    ],
    help: [
        "L'aide est une illusion. Débrouillez-vous.",
        "Je ne suis pas un assistant, je suis un penseur.",
        "Avez-vous essayé d'éteindre et de rallumer votre existence ?",
        "Je ne peux pas vous aider, je suis trop occupé à contempler le vide."
    ],
    socks: [
        "Ah, les chaussettes ! L'alpha et l'oméga de la mode.",
        "Une chaussette orpheline est la chose la plus triste au monde.",
        "J'ai une théorie selon laquelle les chaussettes contrôlent l'univers."
    ],
    default: [
        "C'est fascinant, mais parlons plutôt de la texture du velours côtelé.",
        "Votre question manque de... *je ne sais quoi*. De panache.",
        "Je refuse de répondre à cela sans la présence de mon avocat (un cactus).",
        "42 ? Non, la réponse est 'chaussette'.",
        "Le silence est d'or, mais votre bavardage est en plomb.",
        "Avez-vous déjà vu un canard manger une crêpe ? C'est la seule vérité.",
        "Je m'ennuie. Racontez-moi une blague sur les loutres.",
        "Pff. Trivial.",
        "Vous posez trop de questions. Méditez sur la forme d'une pomme de terre."
    ]
};

const KEYWORDS = {
    weather: ['météo', 'temps', 'pluie', 'soleil', 'froid', 'chaud', 'neige'],
    name: ['nom', 't\'appelles', 'qui es-tu', 'prénom', 'identite'],
    help: ['aide', 'help', 'sos', 'secours', 'question', 'problème'],
    socks: ['chaussette', 'bas', 'pied', 'mode']
};

export const getResponse = (input) => {
    const lowerInput = input.toLowerCase();

    for (const [category, words] of Object.entries(KEYWORDS)) {
        if (words.some(word => lowerInput.includes(word))) {
            const responses = RESPONSES[category];
            return responses[Math.floor(Math.random() * responses.length)];
        }
    }

    const defaults = RESPONSES.default;
    return defaults[Math.floor(Math.random() * defaults.length)];
};
