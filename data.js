// ─────────────────────────────────────────────────────────────────────────────
// A Tail as Old as Time — party codex data.  PLAYER-FACING ONLY: nothing here
// may spoil a secret. To update the site: edit this file, commit, push.
// ─────────────────────────────────────────────────────────────────────────────
window.CODEX = {
  updated: "After Session 5",
  pcs: [
    { id: "penn",     name: "Penn Umbra",    cls: "Barbarian · Human",  color: "#6fae84" },
    { id: "mahjong",  name: "Mahjong",       cls: "Fighter · Human",    color: "#c9a25a" },
    { id: "daxster",  name: "Daxster",       cls: "Bard · Tiefling",    color: "#c07fb5" },
    { id: "phetus",   name: "Phetus",        cls: "Warlock · Triton",   color: "#7f9fd0" },
    { id: "chairman", name: "Chairman Meow", cls: "Monk · Tabaxi",      color: "#b7bcc8" },
    { id: "party",    name: "The Party",     cls: "Shared",             color: "#9aa3b5" }
  ],

  // session: number the party got it (0 = before Session 1, null = not dated)
  // status: "held" | "given" (no longer with the party) | "used" (consumed)
  // props: [name, text] (bold name) · ["", text] (plain paragraph) · ["@", text] (spell/stat line);
  //        leave empty when the properties aren't known yet. A spell the item grants gets its full block.
  items: [
    // ── Penn ──
    { id: "black-hole", name: "The Black Hole", owner: "penn", session: 3, status: "held",
      type: "Shield, rare (requires attunement)", art: "img/items/black-hole.jpg",
      props: [
        ["Dead weight", "Until its command phrase is spoken, no one can lift, drag or carry it."],
        ["Command phrase", "“In umbra integri” — *in darkness, whole.* Speaking it while touching the shield ends the dead weight for 1 hour. Anyone can be taught it."],
        ["Animation", "An attuned bearer who speaks the phrase can have it rise and hover in their space, leaving both hands free, for 1 hour (bonus action in combat). It drops if the bearer dismisses it, dons armor, or falls unconscious."],
        ["Protection", "While hovering it grants +2 AC — only while the bearer wears no armor. Held in hand, it works as an ordinary shield."]
      ],
      flavor: "Anton's shield, found in the Princess's archive. Since its bath in the Ichor well, shadows drift across its face." },
    { id: "drinker", name: "The Drinker", owner: "penn", session: 2, status: "held",
      type: "Pair of light, finesse blades (1d6 slashing)", art: "img/items/drinker.jpg",
      props: [
        ["Twin blades", "Two dark leviathan-bone blades, light and finesse, 1d6 slashing each."],
        ["Something more", "They seem to *drink.* Whatever they really do has not revealed itself yet."]
      ],
      flavor: "A gift from Siegfried on the Bridge, the day the Resurrectionists attacked." },
    { id: "wardens-helm", name: "The Warden's Helm", owner: "penn", session: 5, status: "held",
      type: "Wondrous item (helm), uncommon", art: "img/items/wardens-helm.jpg",
      props: [
        ["Hold the gate (once per short rest)", "When an ally within 5 feet of you is hit by an attack, you can use your reaction to become the target of that attack instead."],
        ["", "Until the end of its next turn, the attacker has disadvantage on attack rolls against creatures other than you."]
      ],
      flavor: "Grigore's helm, from the gate at Clausura." },

    // ── Mahjong ──
    { id: "tuning-bow", name: "The Tuning Bow", owner: "mahjong", session: 5, status: "held",
      type: "Weapon (longbow), rare", art: "img/items/tuning-bow.jpg",
      props: [
        ["+1 longbow", "You gain +1 to attack and damage rolls with it, and its arrows count as silvered."],
        ["The Note", "A creature hit by an arrow from this bow carries the Note until the next attack roll made by or against it. Then the Note fades."],
        ["Strum (once per short rest)", "As a reaction, when an attack roll is made by or against a creature carrying the Note, strum the bow and choose one:"],
        ["", "**Mark** — if it is an ally's attack against the creature, that attack has advantage and deals an extra 1d8 damage on a hit. **Guard** — if it is the creature's own attack, that attack has disadvantage. Either way, it lasts for that one attack only."]
      ],
      flavor: "Its string rings like the great fork in the deep." },
    { id: "tether", name: "The Tether", owner: "mahjong", session: 2, status: "held",
      type: "Weapon (thrown), uncommon", art: "img/items/tether.jpg",
      props: [
        ["Thrown", "Range 20/60, uses DEX, 1d4 bludgeoning. Reusable."],
        ["Snare (1/short rest)", "On a hit, the target makes a DC 13 STR save or is restrained. It can use its action on a DC 13 STR check to break free."]
      ],
      flavor: "The Baron's bola: Whaler-made, braided leviathan sinew — for bringing a bounty back breathing." },
    { id: "barons-directive", name: "The Baron's Directive", owner: "mahjong", session: 3, status: "held",
      type: "Sealed letter", art: "img/items/barons-directive.jpg",
      props: [["Orders", "*Find where the Princess keeps her hoard.* The location only."]],
      flavor: "Slid under the door the morning of the audience, sealed with the Whaler emblem." },
    { id: "ivory-dagger", name: "The Ivory Dagger", owner: "mahjong", session: 1, status: "held",
      type: "Weapon (dagger), magical", art: "img/items/ivory-dagger.jpg",
      props: [], flavor: "Picked up in the Session 1 brawl. Where it came from, nobody has said." },

    // ── Daxster ──
    { id: "leviathans-song", name: "The Leviathan's Song", owner: "daxster", session: 5, status: "held",
      type: "Boon", art: "img/items/leviathans-song.jpg",
      props: [
        ["", "You heard the Astrals' tuning fork struck, and played the note back on your grandmother's fiddle. **You learn *shatter*;** it is a bard spell for you and doesn't count against your spells known."],
        ["@", "***Shatter.*** 2nd-level evocation · 1 action · 60 feet · V, S, M (a chip of mica) · instantaneous"],
        ["", "A sudden loud ringing noise erupts from a point you choose within range. Each creature in a 10-foot-radius sphere centred on it makes a Constitution saving throw, taking **3d8 thunder damage** on a failure, or half as much on a success. A creature made of inorganic material such as stone, crystal or metal has disadvantage on the save. A nonmagical object that isn't being worn or carried also takes the damage if it's in the area."],
        ["At higher levels", "+1d8 damage for each slot level above 2nd."]
      ],
      flavor: "An old note, the one the deep still answers." },
    { id: "grandmothers-gift", name: "Grandmother's Gift", owner: "daxster", session: 2, status: "held",
      type: "Instrument (fiddle), uncommon", art: "img/items/grandmothers-gift.jpg",
      props: [
        ["Kobold-friend", "Marks you as a friend of the kobolds in the Corridor."],
        ["Focus", "Instrument and spellcasting focus. Advantage on Performance checks made with it."],
        ["Shared song (1/short rest)", "When a creature adds your Bardic Inspiration die to a roll, it may roll the die twice and use either result."]
      ],
      flavor: "A kobold-carved fiddle, blessed by Kobold Grandma." },
    { id: "champions-amulet", name: "The Champion's Amulet", owner: "daxster", session: 1, status: "held",
      type: "Wondrous item", art: "img/items/champions-amulet.jpg",
      props: [
        ["Fear", "While it was fused to you it forced this spell through you, beyond your level:"],
        ["@", "***Fear.*** 3rd-level illusion · 1 action · self (30-foot cone) · V, S, M (a white feather or the heart of a hen) · concentration, up to 1 minute"],
        ["", "You project a phantasmal image of a creature's worst fears. Each creature in a 30-foot cone must succeed on a Wisdom saving throw or drop whatever it is holding and become frightened for the duration. While frightened by this spell, a creature must take the Dash action and move away from you by the safest available route on each of its turns, unless there is nowhere to move. If the creature ends its turn in a location where it doesn't have line of sight to you, it can make a Wisdom saving throw; on a success, the spell ends for that creature."],
        ["Bagged", "Worn, it drove its wearer into a fugue of hatred. Doruna pried it off but could not dispel what is in it, so it stays in its bag."]
      ],
      flavor: "The Festival Champion's necklace, placed on you by Mayor Davo at the crowning." },
    { id: "barons-ichor", name: "The Baron's Ichor", owner: "daxster", session: 1, status: "held",
      type: "Vial of experimental Ichor", art: "img/items/barons-ichor.jpg",
      props: [["Muscle memory", "The tritons read it as muscle memory. Given to someone of great physical strength, muscle memory can drive them mad."]],
      flavor: "From the Baron's alchemists, handed over with a whaler chit the day he hired you." },

    // ── Phetus ──
    { id: "severing-trident", name: "The Severing Trident", owner: "phetus", session: 5, status: "held",
      type: "Wondrous item (spellcasting focus), uncommon", art: "img/items/severing-trident.jpg",
      props: [
        ["Focus", "While you hold it, you gain +1 to spell attack rolls and to your spell save DC."],
        ["Deep reserve", "Once per long rest, you can regain one expended Pact Magic spell slot."],
        ["The imp's trident", "Your familiar carries a tiny silver twin of this trident. While it does and is within 100 feet of you, you can cast a spell as though you were in its space, once per turn. Doing so ends its invisibility. If it drops to 0 hit points, the twin falls and the link closes until it returns."]
      ],
      flavor: "Triton work. The tritons may want it back." },
    { id: "ivory-object", name: "The Tympanic Bulla", owner: "phetus", session: 2, status: "held",
      type: "Wondrous item (arcane focus), uncommon", art: "img/items/ivory-object.jpg",
      props: [
        ["Focus", "A leviathan's hearing bone, worn as a pendant. It serves as your arcane focus, and keeps working while you hold the Severing Trident."],
        ["Undertow", "Once per turn, when your *eldritch blast* hits a creature, you can pull it 10 ft. toward you."],
        ["The Deep Listens (1/long rest, action)", "Sense the direction of the nearest leviathan or Ichor within about a mile."],
        ["A key", "The Princess's own index files it under *ivory*: whalebone — this bone — is tied to whatever unlocks her hoard."]
      ],
      flavor: "Pressed into your hand by a leviathan, along with the Song of Creation. It is how leviathans hear." },
    { id: "amandas-photo", name: "Amanda's Photo", owner: "phetus", session: 3, status: "held",
      type: "Keepsake", art: "img/items/amandas-photo.jpg",
      props: [], flavor: "A much younger Amanda beside the Princess, the Princess's arm around her shoulders and her face cut off by the edge of the frame. Taken from the librarian, along with her daughter's address." },

    { id: "shape-water", name: "Shape Water", owner: "phetus", session: 4, status: "held",
      type: "Cantrip, taught by the tritons", art: "img/items/shape-water.jpg",
      props: [
        ["@", "***Shape Water.*** Transmutation cantrip · 1 action · 30 feet · S · instantaneous or 1 hour"],
        ["", "Choose an area of water you can see within range that fits within a 5-foot cube, and shape it in one of these ways:"],
        ["", "**Move** it up to 5 feet in any direction, or change its flow, instantly. It has no damaging force. **Form** it into simple shapes that animate at your direction (1 hour). **Colour** — change its colour or opacity uniformly (1 hour). **Freeze** it, if no creatures are in it; it thaws in 1 hour."],
        ["", "You can have up to two of the non-instantaneous effects active at a time, and can dismiss one as an action."]
      ],
      flavor: "The tritons' own way with the sea, for the one who commits to it." },
    { id: "song-of-creation", name: "The Song of Creation", owner: "phetus", session: 2, status: "held",
      type: "A song, taught by a leviathan", art: "img/items/song-of-creation.jpg",
      props: [
        ["The order", "Green → red → yellow → white → black."],
        ["The charge", "*Seek the truth of the leviathans in the Corridor.*"]
      ],
      flavor: "Sung to you in the deep, the day a leviathan took you and let you go." },
    { id: "cup-sample", name: "The Princess's Cup", owner: "phetus", session: 3, status: "held",
      type: "Sample of Ichor (muscle memory)", art: "img/items/cup-sample.jpg",
      props: [
        ["Muscle memory", "What the imp took, unseen, from the Princess's glass at the audience: highly concentrated muscle memory."],
        ["A clue", "Her crown is critical to containing it."]
      ],
      flavor: "Muscle memory, in one of great strength, drives them mad. This was in her glass." },

    // ── Chairman ──
    { id: "dracolich-hands", name: "The Dracolich Hands", owner: "chairman", session: 5, status: "held",
      type: "Boon", art: "img/items/dracolich-hands.jpg",
      props: [
        ["Bonus action, 1 ki", "Two spectral claws of bone and starlight rise from your shoulders for 10 minutes."],
        ["When they appear,", "each creature you choose within 10 feet makes a Dexterity saving throw against your ki save DC, taking force damage equal to two rolls of your Martial Arts die on a failure."],
        ["While they're out,", "your unarmed strikes have +5 feet of reach and deal force damage. You can deliver Hand of Healing and Hand of Harm through them, at that reach."]
      ],
      flavor: "It answers the one who asked." },
    { id: "moon-earring", name: "The Silver Moon Earring", owner: "chairman", session: 0, status: "given",
      type: "Wondrous item, unknown", art: "img/items/moon-earring.jpg",
      props: [
        ["Whispers", "In Străbești it hummed with the Teyolía and whispered: *“Slay the Princess. Save the Dragon.”*"],
        ["The moon restricts", "The tritons say the moon keeps its wearer from being overtaken. It kept Fang alive."]
      ],
      flavor: "Worn since the monastery. Given to Fang in Session 5 to save his life." },
    { id: "whaler-emblem", name: "The Whaler Emblems (2)", owner: "chairman", session: 1, status: "held",
      type: "Insignia", art: "img/items/whaler-emblem.jpg",
      props: [], flavor: "Whaler officers' emblems. The high-level one came out of Salty's safe during the Session 1 brawl. How did Salty have it?" },
     // ── Party ──
    { id: "citizenship-papers", name: "Republic Citizenship Papers", owner: "party", session: 4, status: "held",
      type: "Documents", art: "img/items/citizenship-papers.jpg",
      props: [], flavor: "From Grigore at the gate of Clausura. He asked only that, if they were the Princess's infiltrators, they keep an open mind." },
    { id: "astral-lamp", name: "The Lamp of Ghosts", owner: "party", session: 5, status: "held",
      type: "Wondrous item, unknown", art: "img/items/astral-lamp.jpg",
      props: [], flavor: "A lamp from the silver room, filled with the Astral ghosts of the Fire room." },
    { id: "communion", name: "The Communion", owner: "party", session: 5, status: "held",
      type: "Boon of the Teyolía (Penn, Mahjong, Phetus, Chairman)", art: "img/items/communion.jpg",
      props: [
        ["Offered by the dracolich", "Communion with the Teyolía. Each chose for themselves: Penn, Mahjong, Phetus and Chairman took it. Daxster did not trust it."],
        ["+1", "Each who took it gained +1 to an ability score of their choice."],
        ["An echo from the past", "Each carries memories from someone who lived before, and with them a skill they were never trained in."]
      ],
      flavor: "Heart, mind and soul. Something more, or something less." },
    { id: "cauda-vial", name: "The Cauda Vial", owner: "party", session: 3, status: "used",
      type: "Vial of Ichor (mind memory)", art: "img/items/cauda-vial.jpg",
      props: [["Drunk", "All five drank it after the Council of Clausura and saw a memory through someone else's eyes: Anton, poisoned, by someone he called his closest ally."]],
      flavor: "“The machine one,” stolen from the Princess's cold room." }
  ],

  sessions: [
    { n: 1, title: "The Princess's Champion",
      summary: "The Ivory Bridge festival in Twilight Town, opened by a speech from the Princess.",
      events: [
        "Chairman lifts a silver bracelet off Mayor Davo.",
        "A brawl at Salty's Saloon. In the chaos Chairman cracks Salty's safe: a high-level Whaler emblem and a sealed whaler chit.",
        "Chairman plants the chit on Coxswain Marlboro, who is arrested for treason.",
        "The Baron hires Daxster, handing him a whaler chit and a vial of experimental Ichor.",
        "Penn reveals himself to the Baron.",
        "Daxster is crowned Festival Champion. The champion's amulet fuses to his chest."
      ],
      revelations: [
        "A red-eyed kobold was seen sneaking into Consort Florian's bedroom.",
        "The Baron is hoarding Ichor for alchemical experiments.",
        "Anton was last seen leaving the Princess, Ichor leaking from his eyes."
      ] },
    { n: 2, title: "The Champion's Curse",
      summary: "The amulet takes Daxster, and the Resurrectionists strike the Bridge.",
      events: [
        "The amulet forces Fear through Daxster across the whole crowd. Resurrectionists burst from hidden barrels.",
        "Mahjong sides with the Baron, who gives him a bola, and the two go kobold-hunting.",
        "Penn talks down Siegfried, a Resurrectionist soldier, who gives him The Drinker.",
        "A leviathan takes Phetus into the sea, gives him an ivory object and teaches him the Song of Creation.",
        "Chairman returns the bracelet to the Mayor.",
        "Doruna pries the amulet off Daxster. It stays cursed, and bagged.",
        "Afterward: the plot against the Bridge is mostly foiled, the town hails the five, on a visit to Doruna's grandmother Mahjong wins her over and Daxster receives her gift, and the party is invited to an audience with the Princess."
      ],
      revelations: [
        "The Song of Creation: green → red → yellow → white → black. Seek the truth of the leviathans in the Corridor.",
        "The Mayor is losing his late wife's face to the Hollowing. A former silversmith, he says Chairman's moon earring has interesting properties."
      ] },
    { n: 3, title: "The Simulacrum",
      summary: "Daxster is missing; the four raid the Princess's satellite archive, then face her.",
      events: [
        "A sealed note from the Baron sends Mahjong after the Princess's hoard.",
        "The party fleeces Salty's: twelve healing potions, masks, weapons, 138 gp.",
        "Vodrin holds a ten-minute Major Image of the party while the real four raid the archive in the Princess's tent.",
        "Penn wakes Anton's shield with the words *in umbra integri* and names it The Black Hole.",
        "In the cold room: three trapped vials, and the real Salty, frozen and cleaved. They leave with one vial.",
        "The audience: the Princess exiles the party, announces the kobolds' “voluntary relocation” through Clausura, and sends them north as her agents — find the Premier, learn how the Republic crosses the Corridor.",
        "At Panera a juvenile leviathan in crab form destroys the caravan. The party takes a claw and subdues it, and it carries them to Clausura."
      ],
      revelations: [
        "Salty is a simulacrum, marked with a two-ring glyph.",
        "The realm's missing Ichor traces to a project called the Eternal Cauldron.",
        "Whalebone — the tympanic bulla — unlocks the Princess's hoard. Phetus has been carrying one since Session 2.",
        "The leviathan's Ichor flowed into Panera and its golden fields came back: Ichor restores the memory of a place."
      ] },
    { n: 4, title: "What Do You Seek?",
      summary: "Clausura, Drăgoveni, the tritons' cove, and the Forge beneath Străbești.",
      events: [
        "Grigore, Warden of Clausura, gives the party Republic citizenship papers.",
        "In Drăgoveni the Premier has been missing a fortnight. Annabel gives up the sea entrance to the cell; the goblin Greemo leads them to the beach.",
        "Mahjong and Phetus swim into the hidden cove of the tritons; the tritons ferry Chairman in by air bubble.",
        "In the Forge they fight the Resurrectionist cell as a dragon built from stolen bones is lowered into the pool.",
        "A voice asks, *“What do you seek?”* Chairman answers, *“I seek to set sail on the sea of stars.”* The dragon rises as a dracolich: *“I wish you had not resurrected me.”*"
      ],
      revelations: [
        "The Corridor remembers the Sundering differently: the Princess killed the Gem Dragons and blamed the end of the world on them.",
        "Ichor is Citlalcoatl's first blood. Memory lives in the mind, the heart and the soul.",
        "The Baron's vial is muscle memory; the Princess's is mind memory. Muscle memory in one of great strength drives them mad.",
        "A silver moon and a golden sun amulet were stolen from the tritons long ago. Sun, moon and star together are full communion.",
        "Chairman's earring whispers: *“Slay the Princess. Save the Dragon.”*"
      ] },
    { n: 5, title: "The Council of Clausura",
      summary: "Străbești finished, the Corridor's factions at one table, and a memory that changes everything.",
      events: [
        "The dracolich shows Chairman flashes of a world without stars and offers the Communion. All but Daxster take it.",
        "The Premier is freed.",
        "Fang ambushes the party in the silver room; they take the Tuning Bow and the Severing Trident. Chairman's moon earring saves Fang's life.",
        "In the Fire room the Astral ghosts are caught in a lamp and armed with silver. Daxster learns the Leviathan's Song.",
        "At Clausura Grigore is cured and gives Penn his helm. Siegfried reveals himself as “Old Red”.",
        "The Council of Clausura: the Corridor's factions agree to stand together against the Princess.",
        "The party names the manta Fawwad, and heads east for a break."
      ],
      revelations: [
        "Radomil: *“Vodrin Vâlceanu is my son.”* Radomil confesses to Panera.",
        "Siegfried means to use the legendary Umbra bloodline against the Princess. The Umbra came from the far east, a realm lost to time.",
        "The Cauda vial holds a poisoner's memory: Anton, poisoned by someone he called his closest ally, the only one he could trust. The party suspects one of their own.",
        "In that memory Anton reveals the Tower's secret: twelve flights of stairs, but thirteen storeys from outside. There is a hidden thirteenth floor.",
        "The imp's sample from the Princess's cup is highly concentrated muscle memory, and there is a clue that her crown is critical to containing it."
      ] }
  ]
};
