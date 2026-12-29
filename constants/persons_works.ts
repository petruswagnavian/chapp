export type WorkEntry = {
    text: string;
    ital?: boolean;
    // Estimated date of composition, rendered after the title, e.g. "2nd cent. AD".
    // Expected on pseudepigrapha and associated works; on authentic or disputed
    // works only where there is clear consensus on the date.
    time?: string;
}

export type PersonWorks = {
    authentic_works?: WorkEntry[];
    disputed_works?: WorkEntry[];
    pseudo_works?: WorkEntry[];
    // Works about the person rather than by or ascribed to them: biographies,
    // hagiography, rules, legends, institutional documents.
    works_about?: WorkEntry[];
}

export const persons_works: Record<string, PersonWorks> = {
    peter_the_apostle: {
        authentic_works: [
            {text: "First Epistle of Peter", ital: true},
            {text: "Second Epistle of Peter", ital: true},
        ],
        pseudo_works: [
            {text: "Revelation of Peter", ital: true, time: "2nd cent. AD"},
        ],
        works_about: [
            {text: "Acts of Peter", ital: true, time: "2nd cent. AD"},
        ],
    },
    matthew_the_apostle: {
        authentic_works: [
            {text: "Gospel of Matthew", ital: true}
        ],
    },
    james_the_just: {
        authentic_works: [
            {text: "Epistle of James", ital: true}
        ],
    },
    paul_of_tarsus: {
        authentic_works: [
            {text: "Epistle to the Romans", ital: true},
            {text: "First Epistle to the Corinthians", ital: true},
            {text: "Second Epistle to the Corinthians", ital: true},
            {text: "Epistle to the Galatians", ital: true},
            {text: "Epistle to the Ephesians", ital: true},
            {text: "Epistle to the Philippians", ital: true},
            {text: "Epistle to the Colossians", ital: true},
            {text: "First Epistle to the Thessalonians", ital: true},
            {text: "Second Epistle to the Thessalonians", ital: true},
            {text: "First Epistle to Timothy", ital: true},
            {text: "Second Epistle to Timothy", ital: true},
            {text: "Epistle to Titus", ital: true},
            {text: "Epistle to Philemon", ital: true},
        ],
        disputed_works: [
            {text: "Epistle to the Hebrews", ital: true},
        ],
    },
    john_the_apostle: {
        authentic_works: [
            {text: "Gospel of John", ital: true}
        ],
        disputed_works: [
            {text: "First Epistle of John", ital: true},
            {text: "Second Epistle of John", ital: true},
            {text: "Third Epistle of John", ital: true},
            {text: "Revelation of John", ital: true}
        ],
    },
    john_mark_the_evangelist: {
        authentic_works: [
            {text: "Gospel of Mark", ital: true}
        ],
    },
    luke_the_evangelist: {
        authentic_works: [
            {text: "Gospel of Luke", ital: true},
            {text: "Acts of the Apostles", ital: true}
        ],
    },
    judas_thaddaeus: {
        authentic_works: [
            {text: "Epistle of Jude", ital: true}
        ],
    },
    simon_magus: {
        pseudo_works: [
            {text: "The Great Announcement", ital: true, time: "~2nd cent. AD"},
        ],
    },
    clement_i_of_rome: {
        authentic_works: [
            {text: "First Epistle of Clement to the Corinthians", ital: true}
        ],
        disputed_works: [
            {text: "Second Epistle of Clement to the Corinthians", ital: true}
        ],
    },
    ignatius_of_antioch: {
        authentic_works: [
            {text: "Epistle of Ignatius to the Ephesians", ital: true},
            {text: "Epistle of Ignatius to the Magnesians", ital: true},
            {text: "Epistle of Ignatius to the Trallians", ital: true},
            {text: "Epistle of Ignatius to the Romans", ital: true},
            {text: "Epistle of Ignatius to the Philadelphians", ital: true},
            {text: "Epistle of Ignatius to the Smyrnaeans", ital: true},
            {text: "Epistle of Ignatius to Polycarp", ital: true},
        ],
        pseudo_works: [
            {text: "Epistle of Ignatius to the Tarsians", ital: true, time: "4th cent. AD"},
            {text: "Epistle of Ignatius to the Antiochians", ital: true, time: "4th cent. AD"},
            {text: "Epistle of Ignatius to the Philippians", ital: true, time: "4th cent. AD"},
            {text: "Epistle of Ignatius to Hero", ital: true, time: "4th cent. AD"},
            {text: "Epistle of Ignatius to Mary of Cassobloa", ital: true, time: "4th cent. AD"},
            {text: "Epistle of Ignatius to the Virgin Mary", ital: true, time: "12th cent. AD"},
            {text: "First Epistle of Ignatius to John", ital: true, time: "12th cent. AD"},
            {text: "Second Epistle of Ignatius to John", ital: true, time: "12th cent. AD"},
        ],
        works_about: [
            {text: "Epistle of the Virgin Mary to Ignatius", ital: true, time: "12th cent. AD"},
        ],
    },
    papias_of_hierapolis: {
        authentic_works: [
            {text: "Exposition of the Sayings of the Lord", ital: true},
        ],
    },
    polycarp_of_smyrna: {
        authentic_works: [
            {text: "Epistle of Polycarp to the Philippians", ital: true},
        ],
    },
    marcion_of_sinope: {
        authentic_works: [
            {text: "Antitheses", ital: true},
            {text: "Gospel of Marcion", ital: true},
        ],
    },
    justin_martyr: {
        authentic_works: [
            {text: "First Apology", ital: true},
            {text: "Second Apology", ital: true},
            {text: "Dialogue with Trypho", ital: true},
        ],
        pseudo_works: [
            {text: "Discourse to the Greeks", ital: true, time: "~3rd cent. AD"},
            {text: "Exhortation to the Greeks", ital: true, time: "~3rd cent. AD"},
            {text: "On the Monarchy of God", ital: true, time: "~3rd cent. AD"},
        ],
    },
    melito_of_sardis: {
        authentic_works: [
            {text: "On the Pascha", ital: true},
            {text: "Apology to Marcus Aurelius", ital: true},
        ],
    },
    valentinus_gnostic: {
        disputed_works: [
            {text: "Gospel of Truth", ital: true},
        ],
    },
    tatian_the_assyrian: {
        authentic_works: [
            {text: "Address to the Greeks", ital: true},
            {text: "Diatessaron", ital: true},
        ],
    },
    theophilus_of_antioch: {
        authentic_works: [
            {text: "Apology to Autolycus", ital: true},
        ],
    },
    irenaeus_of_lyon: {
        authentic_works: [
            {text: "Against Heresies", ital: true},
            {text: "Demonstration of the Apostolic Preaching", ital: true},
        ],
    },
    athenagoras_of_athens: {
        authentic_works: [
            {text: "A Plea for the Christians", ital: true},
        ],
        disputed_works: [
            {text: "On the Resurrection of the Dead", ital: true},
        ],
    },
    clement_of_alexandria: {
        authentic_works: [
            {text: "Protrepticus", ital: true},
            {text: "Paedagogus", ital: true},
            {text: "Stromata", ital: true},
            {text: "Who is the Rich Man who is Saved?", ital: true},
        ],
        disputed_works: [
            {text: "Mar Saba letter", ital: false}
        ],
    },
    tertullian_of_carthage: {
        authentic_works: [
            {text: "Apology", ital: true},
            {text: "Prescription Against Heretics", ital: true},
            {text: "Against Marcion", ital: true},
            {text: "Against the Valentinians", ital: true},
            {text: "Against Praxeas", ital: true},
            {text: "On the Soul", ital: true},
            {text: "On the Flesh of Christ", ital: true},
            {text: "On the Resurrection of the Flesh", ital: true},
            {text: "On Baptism", ital: true},
            {text: "On the Spectacles", ital: true},
            {text: "On Idolatry", ital: true},
            {text: "On the Dress of Women", ital: true},
            {text: "On the Veiling of Virgins", ital: true},
            {text: "On Flight in Persecution", ital: true},
            {text: "On Patience", ital: true},
            {text: "On Repentance", ital: true},
            {text: "On Modesty", ital: true},
            {text: "On Monogamy", ital: true},
            {text: "On Exhortation to Chastity", ital: true},
            {text: "On Fasting", ital: true},
            {text: "On Prayer", ital: true},
            {text: "Antidote for the Scorpion's Sting", ital: true},
            {text: "To His Wife", ital: true},
            {text: "To the Nations", ital: true},
            {text: "To Scapula", ital: true},
        ],
    },
    hippolytus_of_rome: {
        authentic_works: [
            {text: "Refutation of All Heresies", ital: true},
            {text: "Commentary on Daniel", ital: true},
            {text: "On Christ and Antichrist", ital: true},
        ],
        disputed_works: [
            {text: "The Apostolic Tradition", ital: true},
        ],
    },
    alexander_of_jerusalem: {
        authentic_works: [
            {text: "Epistle of Alexander to the Antinoites", ital: true},
            {text: "Epistle of Alexander to the Antiochenes", ital: true},
            {text: "Epistle of Alexander to Origen", ital: true},
            {text: "Epistle of Alexander to Demetrius", ital: true},

        ],
    },
    origen_of_alexandria: {
        authentic_works: [
            {text: "On the First Principles", ital: true},
            {text: "Against Celsus", ital: true},
            {text: "Hexapla", ital: true},
            {text: "Commentary on Matthew", ital: true},
            {text: "Commentary on John", ital: true},
            {text: "Commentary on Romans", ital: true},
            {text: "Commentary on Genesis", ital: true},
            {text: "Commentary on Song of Songs", ital: true},
            {text: "Commentary on Psalms", ital: true},
            {text: "Many homilies", ital: false},
        ],
    },
    cyprian_of_carthage: {
        authentic_works: [
            {text: "On the Unity of the Church", ital: true},
            {text: "On the Lapsed", ital: true},
            {text: "On the Dress of Virgins", ital: true},
        ],
    },
    lucius_lactantius: {
        authentic_works: [
            {text: "Divine Institutes", ital: true},
            {text: "On the Deaths of the Persecutors", ital: true},
            {text: "On the Workmanship of God", ital: true},
            {text: "On the Wrath of God", ital: true},
        ],
    },
    anthony_the_great: {
        authentic_works: [
            {text: "Letters of Saint Anthony", ital: true},
        ],
    },
    hosius_of_cordoba: {
        authentic_works: [
            {text: "Letter to Constantius II", ital: true},
        ],
    },
    arius_of_alexandria: {
        authentic_works: [
            {text: "Thalia", ital: true},
            {text: "Letter to Eusebius of Nicomedia", ital: true},
            {text: "Letter to Alexander of Alexandria", ital: true},
        ],
    },
    ulfila: {
        authentic_works: [
            {text: "Gothic Bible", ital: false},
            {text: "Confession of Faith", ital: true},
        ],
        works_about: [
            {text: "Letter of Auxentius", ital: true, time: "4th cent. AD"},
        ],
    },
    patrick_of_armagh: {
        authentic_works: [
            {text: "Confession", ital: true},
            {text: "Letter to the Soldiers of Coroticus", ital: true},
        ],
        disputed_works: [
            {text: "Sayings of Patrick", ital: true},
        ],
        pseudo_works: [
            {text: "Breastplate of Saint Patrick", ital: true, time: "8th cent. AD"},
            {text: "First Synod of Saint Patrick", ital: true, time: "~7th cent. AD"},
        ],
        works_about: [
            {text: "Book of the Angel", ital: true, time: "7th cent. AD"},
        ],
    },
    narsai_of_nisibis: {
        authentic_works: [
            {text: "On the Three Doctors", ital: true},
            {text: "Exposition of the Mysteries", ital: true},
            {text: "Many homilies", ital: false},
        ],
        works_about: [
            {text: "Statutes of the School of Nisibis", ital: true, time: "~6th cent. AD"},
            {text: "Cause of the Foundation of the Schools", ital: true, time: "~6th cent. AD"},
        ],
    },
    dionysius_exiguus: {
        authentic_works: [
            {text: "Book on Easter", ital: true, time: "525 AD"},
            {text: "Letter to Petronius", ital: true, time: "525 AD"},
            {text: "Letter to Boniface and Bonus", ital: true, time: "526 AD"},
            {text: "Collection of Canons", ital: true},
            {text: "Collection of Decretals", ital: true},
            {text: "Latin translation of *On the Making of Man*", ital: false},
            {text: "Latin translation of *Life of Pachomius*", ital: false},
            {text: "Latin translation of Cyril's *Synodal Letter*", ital: false},
            {text: "Latin translation of *Tome to the Armenians*", ital: false},
            {text: "Latin translation of *Finding of the Head of John the Baptist*", ital: false},
        ],
        disputed_works: [
            {text: "Paschal Arguments", ital: true},
        ],
    },
    finnian_of_clonard: {
        disputed_works: [
            {text: "Penitential of Finnian", ital: true},
        ],
        works_about: [
            {text: "Life of Finnian", ital: true, time: "~12th cent. AD"},
        ],
    },
    benedict_of_nursia: {
        authentic_works: [
            {text: "Rule of Saint Benedict", ital: true},
        ],
        works_about: [
            {text: "Life of Benedict", ital: true, time: "6th cent. AD"},
            {text: "Miracles of Saint Benedict", ital: true, time: "9th cent. AD"},
        ],
    },
    brendan_of_clonfert: {
        pseudo_works: [
            {text: "Rule of Saint Brendan", ital: true},
        ],
        works_about: [
            {text: "The Voyage of Saint Brendan the Abbot", ital: true, time: "~8th cent. AD"},
            {text: "Life of Saint Brendan", ital: true, time: "~12th cent. AD"},
        ],
    },
    vigilius_of_rome: {
        authentic_works: [
            {text: "Judgment", ital: true, time: "548 AD"},
            {text: "Encyclical Letter", ital: true, time: "552 AD"},
            {text: "First Constitution", ital: true, time: "553 AD"},
            {text: "Letter to Eutychius", ital: true, time: "553 AD"},
            {text: "Second Constitution", ital: true, time: "554 AD"},
            {text: "Many letters", ital: false},
        ],
        disputed_works: [
            {text: "Letter to Theodosius, Anthimus and Severus", ital: true},
        ],
        works_about: [
            {text: "Life of Vigilius", ital: true, time: "6th cent. AD"},
        ],
    },
    ciaran_of_clonmacnoise: {
        works_about: [
            {text: "Life of Ciarán", ital: true, time: "~11th cent. AD"},
        ],
    },
    comgall_of_bangor: {
        pseudo_works: [
            {text: "Rule of Comgall", ital: true, time: "~8th cent. AD"},
        ],
        works_about: [
            {text: "Hymn for Abbot Comgall", ital: true, time: "7th cent. AD"},
            {text: "Life of Comgall", ital: true, time: "~12th cent. AD"},
        ],
    },
    columba_of_iona: {
        disputed_works: [
            {text: "Cathach of Saint Columba", ital: true},
            {text: "The High Creator", ital: true},
            {text: "Helper of Those Who Labour", ital: true},
        ],
        pseudo_works: [
            {text: "Many Irish poems", ital: false},
        ],
        works_about: [
            {text: "Elegy for Colum Cille", ital: true, time: "~6th cent. AD"},
            {text: "On the Virtues of Saint Columba", ital: true, time: "7th cent. AD"},
            {text: "Life of Columba", ital: true, time: "7th cent. AD"},
        ],
    },
    venantius_fortunatus: {
        authentic_works: [
            {text: "Banners of the King", ital: true, time: "569 AD"},
            {text: "Sing, My Tongue, the Glorious Battle", ital: true, time: "569 AD"},
            {text: "Epithalamium for Sigibert and Brunhild", ital: true, time: "566 AD"},
            {text: "Hail, Festal Day", ital: true},
            {text: "On the Fall of Thuringia", ital: true},
            {text: "Life of Saint Martin", ital: true},
            {text: "Life of Radegund", ital: true},
            {text: "Life of Germanus of Paris", ital: true},
            {text: "Life of Hilary of Poitiers", ital: true},
            {text: "Life of Albinus of Angers", ital: true},
            {text: "Life of Paternus of Avranches", ital: true},
            {text: "Life of Marcellus of Paris", ital: true},
            {text: "Exposition of the Creed", ital: true},
            {text: "Exposition of the Lord's Prayer", ital: true},
            {text: "Many occasional poems", ital: false},
        ],
        disputed_works: [
            {text: "Whom Earth, Sea and Sky", ital: true},
            {text: "Life of Medard", ital: true},
            {text: "Life of Remigius", ital: true},
            {text: "Life of Severinus of Bordeaux", ital: true},
        ],
        pseudo_works: [
            {text: "Hail, Star of the Sea", ital: true, time: "~9th cent. AD"},
        ],
        works_about: [
            {text: "Epitaph of Venantius Fortunatus", ital: true, time: "8th cent. AD"},
        ],
    },
    augustine_of_canterbury: {
        disputed_works: [
            {text: "Questions to Gregory", ital: true},
        ],
        works_about: [
            {text: "Life of Augustine", ital: true, time: "11th cent. AD"},
            {text: "Miracles of Augustine", ital: true, time: "11th cent. AD"},
        ],
    },
    gregory_of_tours: {
        authentic_works: [
            {text: "History of the Franks", ital: true},
            {text: "Glory of the Martyrs", ital: true},
            {text: "Glory of the Confessors", ital: true},
            {text: "Miracles of Saint Julian", ital: true},
            {text: "Miracles of Saint Martin", ital: true},
            {text: "Life of the Fathers", ital: true},
            {text: "Passion of the Seven Sleepers of Ephesus", ital: true},
            {text: "On the Course of the Stars", ital: true},
            {text: "Commentary on the Psalms", ital: true},
        ],
        disputed_works: [
            {text: "Miracles of the Apostle Andrew", ital: true},
        ],
        works_about: [
            {text: "Life of Gregory of Tours", ital: true, time: "10th cent. AD"},
            {text: "To the Citizens of Tours on Bishop Gregory", ital: true, time: "6th cent. AD"},
        ],
    },
    columbanus_of_luxeuil: {
        authentic_works: [
            {text: "Letter to Gregory the Great", ital: true},
            {text: "Letter to the Bishops of Gaul", ital: true, time: "603 AD"},
            {text: "Letter to the Monks of Luxeuil", ital: true, time: "610 AD"},
            {text: "Letter to Boniface IV", ital: true, time: "613 AD"},
            {text: "Monks' Rule", ital: true},
            {text: "Communal Rule", ital: true},
            {text: "Penitential of Columbanus", ital: true},
        ],
        disputed_works: [
            {text: "Instructions", ital: true},
            {text: "Boat Song", ital: true},
            {text: "Poem to Fidolius", ital: true},
        ],
        works_about: [
            {text: "Life of Columbanus", ital: true, time: "7th cent. AD"},
        ],
    },
    babai_the_great: {
        authentic_works: [
            {text: "Book of the Union", ital: true},
            {text: "Commentary on the Centuries of Evagrius Ponticus", ital: true},
            {text: "On the Life of Excellency", ital: true},
            {text: "Life of George", ital: true},
            {text: "Life of Christina", ital: true},
        ],
    },
    john_climacus: {
        authentic_works: [
            {text: "The Ladder of Divine Ascent", ital: true},
            {text: "To the Shepherd", ital: true},
        ],
    },
    honorius_i_of_rome: {
        authentic_works: [
            {text: "First Letter to Sergius", ital: true, time: "634 AD"},
            {text: "Second Letter to Sergius", ital: true},
            {text: "Letter to Edwin", ital: true, time: "634 AD"},
            {text: "Letter to Honorius of Canterbury", ital: true, time: "634 AD"},
        ],
        works_about: [
            {text: "Apology for Pope Honorius", ital: true, time: "641 AD"},
            {text: "Life of Honorius", ital: true, time: "7th cent. AD"},
        ],
    },
    agatho_of_rome: {
        authentic_works: [
            {text: "Letter to the Emperors", ital: true, time: "680 AD"},
            {text: "Synodal Letter to the Emperors", ital: true, time: "680 AD"},
        ],
        works_about: [
            {text: "Life of Agatho", ital: true, time: "7th cent. AD"},
        ],
    },
}
