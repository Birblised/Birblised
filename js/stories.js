/*
  The case files.
  Each story is an original retelling of a real, documented case or a long-recorded legend,
  written for this archive, with links to its sources. To add one, copy an entry and keep the fields:

  id        short ASCII slug (letters, digits, hyphens) — also used as the link: index.html#id
  region    "us" or "beyond"
  category  "unexplained" | "scary" | "creepy"
  status    "Documented" (records agree on what happened), "Disputed" (core facts argued over),
            "Legend" (passed down; little contemporary record)
  fright    1 (gentle) to 5 (keep the lamp on)
  body      array of paragraphs
  via       optional: the archive the case was found in (shown in the reader)
*/
window.STORIES = [
{
  id: "mary-celeste",
  title: "The Ship That Sailed Itself",
  place: "Atlantic Ocean, near the Azores",
  region: "beyond",
  year: 1872,
  category: "unexplained",
  status: "Documented",
  fright: 2,
  tags: ["ghost ship", "disappearance", "the sea", "missing crew"],
  summary: "A merchant ship is found under half sail, sound and stocked, with not one of its ten people aboard.",
  body: [
    "On the fourth of December 1872, the crew of the British brigantine Dei Gratia sighted a ship yawing strangely across the grey water east of the Azores. Her sails were set wrong, and she wandered as if no one held the wheel. They knew her: the Mary Celeste, out of New York, bound for Genoa with a hold full of alcohol.",
    "No one answered their hails. A boarding party rowed across and climbed onto an empty deck.",
    "The ship was wet but sound. There was about three and a half feet of water in the hold, which was not enough to sink her. The cargo, 1,701 barrels of industrial alcohol, was almost all intact; nine barrels were later found empty. There were six months of food and fresh water aboard. The crew's clothes and belongings were still in their chests. Captain Benjamin Briggs, his wife Sarah, their two-year-old daughter Sophia and seven crewmen were simply gone.",
    "The single lifeboat was missing. The ship's papers, apart from the logbook, had been taken. The last log entry was made nine days earlier, placing the ship near the island of Santa Maria. A sounding rod, used to measure water in the hold, lay on deck. One of the pumps had been taken apart.",
    "Whatever happened, it seems to have happened fast, and by choice. Somebody decided to leave a seaworthy ship for a small open boat in the middle of the Atlantic, and took the time to grab the papers on the way.",
    "The legend grew in the retelling. In 1884 a young doctor named Arthur Conan Doyle published a story about the ship, adding half-eaten breakfasts and warm cups of tea that no witness ever reported. Those details stuck, and are repeated to this day.",
    "The real theories are quieter. Perhaps the alcohol leaked fumes and Briggs feared an explosion. Perhaps a broken pump and a false reading of the water level convinced him she was sinking. Perhaps the lifeboat was tied on a line that later parted. None of it can be proved. No trace of the ten people was ever found.",
    "The Mary Celeste sailed on for another twelve years under new owners, until her last captain ran her onto a reef off Haiti in an insurance fraud. She had, it seems, outlived everyone's luck."
  ],
  sources: [
    { label: "Wikipedia: Mary Celeste", url: "https://en.wikipedia.org/wiki/Mary_Celeste" },
    { label: "Smithsonian Magazine: Abandoned Ship", url: "https://www.smithsonianmag.com/history/abandoned-ship-the-mary-celeste-174488104/" }
  ]
},
{
  id: "flannan-isles",
  title: "The Keepers of Eilean Mòr",
  place: "Flannan Isles, Outer Hebrides, Scotland",
  region: "beyond",
  year: 1900,
  category: "unexplained",
  status: "Documented",
  fright: 3,
  tags: ["lighthouse", "disappearance", "the sea", "islands"],
  summary: "Three lighthouse keepers vanish from a tiny island in a winter storm. The table is set, the gate is shut, the light is dark.",
  body: [
    "The Flannan Isles lie about twenty miles west of the Isle of Lewis, a scatter of rock in the open Atlantic. On the largest, Eilean Mòr, a lighthouse was first lit in December 1899. Three keepers lived there at a time, cut off for weeks, with a relief ship bringing supplies and fresh men.",
    "On the night of 15 December 1900, a passing steamer, the Archtor, noted that the light was not burning. In the winter seas no one could get there to check.",
    "The relief vessel Hesperus finally reached the island on 26 December. No flag was flying. No one came down to the landing. The relief keeper, Joseph Moore, climbed the long stair to the station alone.",
    "The gate was closed. The door was closed. Inside, the beds were unmade and the clock in the kitchen had stopped. Two sets of oilskins, the waterproof coats the men wore in bad weather, were gone. The third set hung on its peg. James Ducat, Thomas Marshall and Donald MacArthur were nowhere on the island.",
    "The superintendent who investigated, Robert Muirhead, found the clue at the west landing. Storm damage reached far higher than anyone would expect: iron railings were twisted, a heavy box of ropes had been torn from its crevice more than a hundred feet above the sea, and a large rock had been shifted. The last entries on the keepers' slate were from the morning of 15 December.",
    "His conclusion was that the men had gone down to the landing to secure equipment in a storm and were swept away by an enormous wave. It is the likeliest answer. It doesn't explain why one man left the station in his shirtsleeves, breaking a strict rule that one keeper must always stay inside.",
    "Over the following decades the story gathered extra details: logbook entries about men weeping and praying, a meal left half-eaten, an overturned chair. None of those appear in the official reports. They didn't need to. Three men walked out of a lit room onto a rock in the night, and the sea kept them."
  ],
  sources: [
    { label: "Wikipedia: Flannan Isles Lighthouse", url: "https://en.wikipedia.org/wiki/Flannan_Isles_Lighthouse" },
    { label: "Northern Lighthouse Board: Flannan Isles", url: "https://www.nlb.org.uk/lighthouses/flannan-isles/" }
  ]
},
{
  id: "dyatlov-pass",
  title: "The Tent on Dead Mountain",
  place: "Northern Ural Mountains, Russia",
  region: "beyond",
  year: 1959,
  category: "scary",
  status: "Disputed",
  fright: 4,
  tags: ["mountains", "expedition", "winter", "cold case"],
  summary: "Nine experienced hikers cut their way out of their tent and run into a minus-thirty night. None of them survive.",
  body: [
    "In late January 1959, ten students and graduates of the Ural Polytechnic Institute set out on a hard winter ski trek in the northern Urals. They were led by Igor Dyatlov, twenty-three, and all of them were experienced. One man, Yuri Yudin, turned back early with an illness. He was the only one who came home.",
    "On the evening of 1 February, the remaining nine pitched their tent on the open slope of a mountain the local Mansi people call Kholat Syakhl, often translated as Dead Mountain. They ate, wrote in their diaries and settled down for the night.",
    "When searchers found the tent weeks later, it was half buried in snow and had been cut open from the inside. Their boots and most of their warm clothes were still in it. Tracks led away downhill: nine sets of footprints, some in socks, some barefoot, walking in a line, not running.",
    "Two bodies were found a mile and a half away under a large cedar tree, by the remains of a small fire, dressed in little more than underwear. Three more lay between the cedar and the tent, as if they had died trying to get back. The last four were not found until May, under deep snow in a ravine. Some of them had terrible injuries, crushed chests and a fractured skull, with little damage to the skin. Some of their clothing showed traces of radiation.",
    "Soviet investigators closed the case with a famous phrase: the hikers had died from \"a compelling natural force.\" For sixty years that sentence fed theories of every kind, from secret weapons tests to avalanches to things in the sky.",
    "In 2020 Russian prosecutors announced that a small slab avalanche was to blame, and in 2021 two scientists published models showing how a slab of snow could have fallen onto the tent and caused exactly those crushing injuries. The radiation, others note, could come from lantern mantles, or from one hiker's work. Many of the families do not accept the answer.",
    "Whatever came down the slope that night, nine people judged that the dark and the cold were safer than staying where they were."
  ],
  sources: [
    { label: "Wikipedia: Dyatlov Pass incident", url: "https://en.wikipedia.org/wiki/Dyatlov_Pass_incident" },
    { label: "Gaume & Puzrin, Communications Earth & Environment (2021)", url: "https://www.nature.com/articles/s43247-020-00081-8" }
  ]
},
{
  id: "hinterkaifeck",
  title: "Footprints in the Snow at Hinterkaifeck",
  place: "Near Waidhofen, Bavaria, Germany",
  region: "beyond",
  year: 1922,
  category: "scary",
  status: "Documented",
  fright: 5,
  tags: ["farmhouse", "unsolved murder", "intruder", "cold case"],
  summary: "A farmer finds tracks leading out of the woods to his house, and none leading back. Someone has been living in the attic.",
  body: [
    "Hinterkaifeck was a small, isolated farm in the Bavarian countryside, a few hundred yards from the edge of a forest. In the spring of 1922 six people lived there: the farmer Andreas Gruber, his wife Cäzilia, their widowed daughter Viktoria, and Viktoria's two children, seven-year-old Cäzilia and two-year-old Josef.",
    "That winter, Andreas told neighbours about strange things. He had found footprints in fresh snow running from the forest to the farm, and none running back. He heard footsteps in the attic at night. He found a newspaper in the house that nobody in the family had bought. A set of house keys went missing. The family's maid had left months earlier, saying the place was haunted.",
    "Andreas never reported any of it to the police.",
    "On 31 March, a new maid, Maria Baumgartner, arrived to start work. That night all six people at Hinterkaifeck were killed, four of them lured one by one into the barn. Nobody noticed for days. Little Cäzilia did not come to school. The post piled up. Neighbours finally went to check on 4 April and found the bodies.",
    "What makes the case unbearable is what came after. Someone had stayed at the farm. The cattle had been fed. Food from the kitchen had been eaten. Neighbours remembered seeing smoke rise from the chimney on the days in between.",
    "Police questioned more than a hundred suspects over the following decades. Money was left in the house, so robbery seemed unlikely. The weapon, a farm pick-axe, was found years later when the buildings were torn down. No one was ever charged.",
    "The farm is gone now; a small memorial stands near where it was. The tracks in the snow have never been explained."
  ],
  sources: [
    { label: "Wikipedia: Hinterkaifeck murders", url: "https://en.wikipedia.org/wiki/Hinterkaifeck_murders" }
  ]
},
{
  id: "bell-witch",
  title: "The Voice in the Bell House",
  place: "Adams, Tennessee, USA",
  region: "us",
  year: 1817,
  category: "creepy",
  status: "Legend",
  fright: 3,
  tags: ["haunting", "poltergeist", "frontier", "folklore"],
  summary: "A Tennessee farm family is tormented for years by a spirit that knocks, scratches, talks, and claims it will kill the father.",
  body: [
    "Around 1817, John Bell farmed land on the Red River in Robertson County, Tennessee, with his wife Lucy and their children. According to the family's account, it started with an animal in the cornfield, something like a dog with a rabbit's head, that vanished when John shot at it.",
    "Then came the noises. Knocking on the outside walls at night. Scratching, like a rat gnawing at the bedposts. The sound of chains dragged across the floor. Covers pulled off beds. The children woke to find their hair being pulled.",
    "The worst of it fell on the youngest daughter, Betsy, who was slapped and pinched by hands no one could see. Over time the sounds became a whisper, and the whisper became a voice. It sang hymns, quoted sermons word for word, gossiped about neighbours and argued with visitors. It said it was the spirit of a local woman, Kate Batts, and people began to call it Kate.",
    "Word spread. Neighbours came to sit up at night and listen. A popular later story says General Andrew Jackson rode out to see it and left shaken, though nothing written at the time records the visit.",
    "The voice hated John Bell, and promised to kill him. In December 1820 he fell into a stupor and died. The family said they found a small bottle of dark liquid in the cabinet; when it was tested on the cat, the cat died. And the voice, they said, sang out in triumph: it had given him the dose.",
    "After the funeral the haunting faded. It promised to return in seven years, and some say it briefly did.",
    "Most of what we know comes from a book written in 1894, more than seventy years later, and historians treat it as folklore. But in Adams, Tennessee, people still point out the cave on the old Bell land, and some will not go inside it."
  ],
  sources: [
    { label: "Wikipedia: Bell Witch", url: "https://en.wikipedia.org/wiki/Bell_Witch" },
    { label: "Tennessee Encyclopedia: Bell Witch", url: "https://tennesseeencyclopedia.net/entries/bell-witch/" }
  ]
},
{
  id: "roanoke",
  title: "Croatoan",
  place: "Roanoke Island, North Carolina, USA",
  region: "us",
  year: 1590,
  category: "unexplained",
  status: "Documented",
  fright: 2,
  tags: ["disappearance", "colony", "early America", "carved message"],
  summary: "A governor returns three years late to his colony and finds it empty, with a single word carved into a post.",
  body: [
    "In the summer of 1587, about 115 English men, women and children landed on Roanoke Island to build a colony. Their governor was the artist John White. A few weeks later his daughter gave birth to Virginia Dare, the first English child born in the Americas.",
    "The colonists needed supplies, and they persuaded White to sail back to England for them. He promised to return within the year.",
    "He couldn't. England was at war with Spain, the Armada was coming, and every ship was held at home. It took White three years to get back. He reached Roanoke in August 1590, a few days after what would have been his granddaughter's third birthday.",
    "The settlement was deserted. The houses had been taken down, and a palisade of tree trunks put up in their place. There were no bodies, no graves, no signs of a fight. Before he left, White had agreed a signal with the colonists: if they moved, they would carve the name of where they had gone, and if they left in danger, they would add a cross. On a gatepost of the palisade someone had carved one word: CROATOAN. On a nearby tree were three letters: CRO. There was no cross.",
    "Croatoan was the name of an island fifty miles south, home to a people friendly to the English. White meant to sail there next. A storm blew his ships out to sea, his crew refused to go back, and he never saw America again.",
    "What became of the colony is still argued over. Many historians think the settlers split up and joined local communities, and archaeologists on Hatteras Island and inland have dug up European objects that might be theirs. Nothing so far is conclusive.",
    "The 'Lost Colony' left one word behind, carved carefully, with no sign of fear. It was meant to be read by a man coming back for them, and he came too late."
  ],
  sources: [
    { label: "Wikipedia: Roanoke Colony", url: "https://en.wikipedia.org/wiki/Roanoke_Colony" },
    { label: "National Park Service: Fort Raleigh", url: "https://www.nps.gov/fora/index.htm" }
  ]
},
{
  id: "villisca",
  title: "The House on Second Street",
  place: "Villisca, Iowa, USA",
  region: "us",
  year: 1912,
  category: "scary",
  status: "Documented",
  fright: 5,
  tags: ["unsolved murder", "small town", "haunted house", "cold case"],
  summary: "After a church program, eight people go to sleep in one small house. In the morning the curtains are drawn and the mirrors are covered.",
  body: [
    "On the evening of Sunday 9 June 1912, the Moore family of Villisca, Iowa, went to a children's program at the Presbyterian church. Josiah and Sarah Moore walked home afterwards with their four children, Herman, Katherine, Boyd and Paul, and two young friends of Katherine's, sisters Lena and Ina Stillinger, who were staying the night.",
    "They went to bed a little before midnight. None of them woke up.",
    "The next morning the house was silent. A neighbour, worried that no one was up doing chores, called Josiah's brother, who opened the door and found the family. All eight had been killed in their beds, apparently with an axe that belonged to Josiah himself.",
    "The scene was strange in ways no one could explain. Every window had its curtains drawn, and the two that had none had been covered with clothing. Each mirror in the house had been covered with cloth. A bowl of bloody water sat on the kitchen table, and a slab of bacon wrapped in cloth lay on the floor of the downstairs bedroom. A kerosene lamp had its chimney removed and its wick turned down. The killer, it seemed, had stayed for some time.",
    "There was no shortage of suspects: a local businessman who had a grudge against Josiah, a drifter, and a travelling preacher named George Kelly, who confessed and then took the confession back. Kelly was tried twice; one jury could not agree and the second acquitted him. The case was never solved.",
    "The house still stands. It has been restored to how it looked in 1912, and people pay to spend the night in it. Some of them leave early."
  ],
  sources: [
    { label: "Wikipedia: Villisca axe murders", url: "https://en.wikipedia.org/wiki/Villisca_axe_murders" }
  ]
},
{
  id: "mothman",
  title: "Red Eyes Over Point Pleasant",
  place: "Point Pleasant, West Virginia, USA",
  region: "us",
  year: 1966,
  category: "creepy",
  status: "Legend",
  fright: 3,
  tags: ["cryptid", "sightings", "small town", "folklore"],
  summary: "Two young couples see a tall winged figure with glowing red eyes near an old explosives plant. Over the next year, the town keeps seeing it.",
  body: [
    "North of Point Pleasant, West Virginia, there is a wildlife area that local people call the TNT area. During the Second World War it held a munitions plant, and it left behind concrete domes, overgrown roads and old tunnels in the woods.",
    "Late on 15 November 1966, two young couples were driving through it when they saw something by an old generator building. They described it as shaped like a man but bigger, six or seven feet tall, grey, with wings folded against its back. What they remembered most were its eyes: large, round and glowing red in their headlights.",
    "They sped away. They said it followed them, keeping pace with the car at speeds near a hundred miles an hour. They drove straight to the sheriff's office.",
    "The story ran in the local paper, and a headline writer gave the creature its name: Mothman. Over the next year, dozens of people reported seeing it, or something like it, around Point Pleasant. Other strange stories came in too, of lights in the sky, odd visitors, and phones that rang with no one on the line.",
    "On 15 December 1967, the Silver Bridge, which carried traffic across the Ohio River at Point Pleasant, collapsed at rush hour. Forty-six people died. The cause was a single cracked steel link. But in the folklore that grew up afterwards, especially through John Keel's 1975 book The Mothman Prophecies, the creature became a warning, a thing that appears before disaster.",
    "Wildlife experts suggested a sandhill crane, a large grey bird with a patch of red on its head, wandering far from home. Others pointed to barn owls in headlights. Neither explanation has ever quite satisfied the people who were there.",
    "Today a polished steel statue of Mothman stands in downtown Point Pleasant, and the town holds a festival in its honour every September."
  ],
  sources: [
    { label: "Wikipedia: Mothman", url: "https://en.wikipedia.org/wiki/Mothman" },
    { label: "Wikipedia: Silver Bridge", url: "https://en.wikipedia.org/wiki/Silver_Bridge" }
  ]
},
{
  id: "phoenix-lights",
  title: "The Night Arizona Looked Up",
  place: "Phoenix, Arizona, USA",
  region: "us",
  year: 1997,
  category: "unexplained",
  status: "Disputed",
  fright: 1,
  tags: ["lights in the sky", "mass sighting", "UFO", "desert"],
  summary: "Thousands of people across Arizona watch a silent V of lights glide overhead. The official explanation covers only half of it.",
  body: [
    "On the evening of 13 March 1997, people across Arizona started calling the police, the airport and the local news. Something was in the sky.",
    "The first reports came from the north of the state around 7:30 pm and moved south toward Phoenix and Tucson over the next hour. Witnesses described a huge V-shaped formation of lights moving slowly and silently overhead. Some said the lights were attached to a single dark object so large it blotted out the stars as it passed, wider than a football field, perhaps much wider. Others saw separate lights flying in formation.",
    "Around 10 pm came a second sighting: a row of bright amber orbs hanging motionless over the mountains south-west of Phoenix, which slowly winked out one by one. This one was filmed by many people, and the footage was shown around the world.",
    "The US Air Force later explained the second event. A National Guard unit flying A-10 aircraft had dropped bright illumination flares during a training exercise over the Barry Goldwater Range, and from Phoenix they appeared to hang above the mountains before dropping out of sight behind them. Analysts who compared the footage with the mountain ridgelines largely agreed.",
    "That explanation doesn't cover the first event, the V that crossed the state an hour and a half earlier. Some have proposed a formation of aircraft flying high and slow. Many of the witnesses, who watched it pass directly over their heads, reject that.",
    "At the time, Arizona's governor, Fife Symington, held a press conference where an aide walked in dressed as an alien, to laughter. Ten years later, after leaving office, Symington said he had seen the lights himself that night, that they were not flares, and that he had no idea what they were."
  ],
  sources: [
    { label: "Wikipedia: Phoenix Lights", url: "https://en.wikipedia.org/wiki/Phoenix_Lights" }
  ]
},
{
  id: "wow-signal",
  title: "Wow!",
  place: "Big Ear radio telescope, Delaware, Ohio, USA",
  region: "us",
  year: 1977,
  category: "unexplained",
  status: "Disputed",
  fright: 1,
  tags: ["space", "radio signal", "science", "never repeated"],
  summary: "A volunteer reviewing a radio printout sees a burst so strong he circles it in red pen. It has never been heard again.",
  body: [
    "In the 1970s, Ohio State University ran a radio telescope called Big Ear: not a dish, but a flat field of metal the size of three football fields, sweeping the sky as the Earth turned. Part of its job was to listen for signals from other civilisations.",
    "The telescope's results came out on long sheets of computer paper, columns of numbers and letters marking signal strength. A volunteer astronomer named Jerry Ehman would take the printouts home and read them by hand.",
    "A few days after 15 August 1977, he was looking through the record of that night when he saw a sequence that jumped out of the page: 6EQUJ5. Each character stood for intensity, and the letters meant the signal was far stronger than the background hiss. It rose and fell over about seventy-two seconds, exactly the time it would take a fixed point in the sky to drift through the telescope's view. Ehman circled the sequence in red pen and wrote one word beside it: Wow!",
    "The signal came from the direction of the constellation Sagittarius. It sat very close to the 1420 megahertz frequency of hydrogen, a part of the radio spectrum that is protected from human transmission, and one that searchers had long guessed another civilisation might choose to call on.",
    "Astronomers pointed Big Ear back at the same patch of sky many times over the next month. Others have listened since, with far better instruments. The signal has never been detected again.",
    "Explanations have come and gone, including a pair of comets that were later ruled out. In 2024 a team of astronomers suggested that a cold cloud of hydrogen gas could have flared briefly when struck by radiation from a distant star, which would be a rare natural event and not a message.",
    "The printout survives, with its red circle. It remains the strongest candidate anyone has found."
  ],
  sources: [
    { label: "Wikipedia: Wow! signal", url: "https://en.wikipedia.org/wiki/Wow!_signal" }
  ]
},
{
  id: "max-headroom",
  title: "The Man in the Mask on Channel 11",
  place: "Chicago, Illinois, USA",
  region: "us",
  year: 1987,
  category: "creepy",
  status: "Documented",
  fright: 3,
  tags: ["broadcast intrusion", "television", "never caught", "masked figure"],
  summary: "Twice in one night, someone breaks into Chicago television with a mask, a buzzing roar, and ninety seconds of nonsense. They are never found.",
  body: [
    "On the night of Sunday 22 November 1987, viewers of WGN-TV in Chicago were watching the evening news sports report when the screen went black. Then it filled with a figure in a rubber mask of the TV character Max Headroom, wearing sunglasses, rocking in front of a sheet of corrugated metal that rotated behind him. There was no sound except a harsh buzzing.",
    "Station engineers changed the frequency of the link to their transmitter, and after about twenty-five seconds the broadcast returned to a baffled sportscaster.",
    "Two hours later, at around 11:15 pm, it happened again, this time on public station WTTW, in the middle of an episode of Doctor Who. The masked figure was back, and this time there was a voice: distorted, giggling, and mostly incoherent. It mocked a local sportscaster, hummed a cartoon theme song, held a soda can, threw off a glove, and moaned. For the last part, the figure's trousers were down and he was being spanked with a flyswatter by a woman, also in costume, against the same metal backdrop.",
    "After about ninety seconds the screen cut back to Doctor Who. WTTW had no engineers on duty who could stop it.",
    "The intrusions were technically skilled. Whoever did it had overpowered the stations' microwave signals with a stronger one of their own, aimed precisely at the right receivers. The Federal Communications Commission investigated. Nobody was ever identified, and the statute of limitations ran out long ago.",
    "Thanks to people who happened to be recording, the clips survive and still circulate online. They are cheap, absurd and childish, and they are deeply unpleasant to watch: a face that isn't a face, in your living room, laughing at you."
  ],
  sources: [
    { label: "Wikipedia: Max Headroom signal hijacking", url: "https://en.wikipedia.org/wiki/Max_Headroom_signal_hijacking" }
  ]
},
{
  id: "dancing-plague",
  title: "The Summer Strasbourg Could Not Stop Dancing",
  place: "Strasbourg, then in the Holy Roman Empire, now France",
  region: "beyond",
  year: 1518,
  category: "creepy",
  status: "Documented",
  fright: 2,
  tags: ["mass hysteria", "medieval", "city", "epidemic"],
  summary: "A woman steps into the street and starts to dance. She cannot stop. Within weeks, dozens of others have joined her.",
  body: [
    "In July 1518, in the city of Strasbourg, a woman known in the records as Frau Troffea stepped into the street and began to dance. There was no music, and no celebration. She danced for hours, until she collapsed, and when she woke she began again. She kept it up for days.",
    "Within a week, others had joined her. By August, city records and chronicles describe dozens of people dancing in the streets, perhaps far more. They danced in the heat until their feet bled. Witnesses said they seemed unable to stop, and many cried out for help as they moved.",
    "The city council consulted physicians, who decided the cause was 'hot blood' and that the cure was more dancing. So the authorities did something that now seems unthinkable: they cleared a guildhall and a grain market, built a wooden stage, and hired musicians and strong men to keep the dancers moving, in the hope that they would dance the sickness out.",
    "It made things worse. More people joined. Some chroniclers wrote that dancers died from exhaustion, strokes or heart failure, though how many is uncertain.",
    "Eventually the council changed course. It banned public music and dancing, and sent the afflicted to a shrine of Saint Vitus in the hills, where they were given red shoes and led in prayer. Gradually, the dancing ended.",
    "There had been outbreaks like it before, along the Rhine and Moselle, but this is one of the best recorded. Some have blamed ergot, a mould on rye bread that causes convulsions. Most historians, including John Waller, who wrote the major study of the event, favour mass psychogenic illness: a city crushed by famine, disease and fear, and a belief that an angry saint could curse people to dance, combining into something real."
  ],
  sources: [
    { label: "Wikipedia: Dancing plague of 1518", url: "https://en.wikipedia.org/wiki/Dancing_plague_of_1518" },
    { label: "John Waller, \"A forgotten plague\", The Lancet (2009)", url: "https://doi.org/10.1016/S0140-6736(09)60386-X" }
  ]
},
{
  id: "devils-footprints",
  title: "The Devil Walked Through Devon",
  place: "Exe Estuary, Devon, England",
  region: "beyond",
  year: 1855,
  category: "creepy",
  status: "Documented",
  fright: 2,
  tags: ["tracks", "snow", "villages", "folklore"],
  summary: "After one winter night, villagers wake to a line of hoof-shaped tracks running for miles: over walls, across roofs, through solid barriers.",
  body: [
    "On the night of 8 February 1855, snow fell across south Devon, then stopped. In the morning people in villages around the Exe estuary walked out into a world that had been written on.",
    "There were tracks. Small, horseshoe-shaped prints, about four inches long, spaced eight to sixteen inches apart in a single line, one in front of the other, as if something had walked on one hoof. They went through gardens and farmyards. According to the reports that followed, they went up to walls and continued on the other side without a mark on top. They crossed rooftops. They went up to a haystack and continued on the other side. In one telling they passed through a drainpipe a few inches wide.",
    "And they went on and on. Accounts at the time claimed the trail could be followed through a string of villages, over a total of perhaps forty to a hundred miles, apparently all in one night.",
    "People were frightened. Some villagers formed groups armed with sticks and guns and followed the trail into the woods. Preachers had their own explanation, and the name stuck: the Devil had walked abroad.",
    "The story reached the Illustrated London News and The Times, and letters poured in. A naturalist suggested badgers. Others proposed otters, rats, hopping mice, swans, or a loose kangaroo. In 1950s and later retellings, a theory appeared that an experimental balloon from the nearby dockyard had drifted overnight, dragging its mooring shackles behind it.",
    "Most likely the 'single track' was many tracks made by many animals, stitched together by frightened people talking to each other, and the miles grew with every retelling. But nobody photographed it, nobody measured it all, and the snow melted. For one morning in February, the countryside showed something that had been there in the night."
  ],
  sources: [
    { label: "Wikipedia: The Devil's Footprints", url: "https://en.wikipedia.org/wiki/The_Devil%27s_Footprints" }
  ]
},
{
  id: "hessdalen-lights",
  title: "The Lights in the Valley",
  place: "Hessdalen, Trøndelag, Norway",
  region: "beyond",
  year: 1981,
  category: "unexplained",
  status: "Documented",
  fright: 1,
  tags: ["lights in the sky", "science", "valley", "ongoing"],
  summary: "In a remote Norwegian valley, balls of light hover, drift and blaze for minutes at a time. Scientists have been watching them for forty years.",
  body: [
    "Hessdalen is a long, quiet valley in central Norway, about seven miles of farms, forest and old copper workings, home to around 150 people.",
    "In December 1981, residents began to see lights. They appeared above the treetops and along the valley floor: white, yellow, sometimes with a red flash. Some hung still for over an hour. Some raced along the valley and stopped dead. Some were the size of a car. At the peak, around 1982 and 1983, people reported them as often as fifteen or twenty times a week, and tourists came in the cold to watch.",
    "Unlike most strange lights, these stayed. In 1983 Norwegian and Swedish researchers set up Project Hessdalen, bringing radar, cameras and instruments into the snow. They recorded the lights on film and picked some of them up on radar, which ruled out the idea that witnesses were simply imagining things.",
    "Since 1998 a fully automated measuring station has watched the valley, and scientists have visited regularly. The lights still appear, though far less often, perhaps ten to twenty times a year.",
    "So what are they? There are proposals. One suggests that dust from the valley's rocks, rich in metals, combines with ionised air to create glowing plasma. Another suggests a natural battery effect from deposits of zinc, iron and copper on either side of the river. Some researchers think several different things are being seen and grouped under one name.",
    "None of these has been proven. What makes Hessdalen remarkable is not that it is frightening, but that it is real, measured, and still not understood. People who live there have mostly got used to it. On clear nights, some of them still look up."
  ],
  sources: [
    { label: "Wikipedia: Hessdalen lights", url: "https://en.wikipedia.org/wiki/Hessdalen_lights" },
    { label: "Project Hessdalen", url: "http://www.hessdalen.org/" }
  ]
},
{
  id: "somerton-man",
  title: "Tamám Shud",
  place: "Somerton Beach, Adelaide, Australia",
  region: "beyond",
  year: 1948,
  category: "unexplained",
  status: "Disputed",
  fright: 2,
  tags: ["unidentified man", "code", "beach", "cold case"],
  summary: "A well-dressed stranger is found dead on a beach, with no ID, labels cut from his clothes, and a scrap of poetry hidden in his pocket.",
  body: [
    "Early on the morning of 1 December 1948, a man was found lying dead against the sea wall on Somerton Beach, south of Adelaide. He was in his forties, fit, and neatly dressed in a suit and tie, though it was summer. His shoes were polished. He had an unlit cigarette resting on his collar.",
    "There was no wallet and no identification. The labels had been cut out of his clothes. A post-mortem found his organs congested in a way that suggested poison, but no poison could be detected. Nobody came forward to claim him.",
    "In January, a suitcase that had been left at Adelaide railway station was linked to him. Its labels had been removed too.",
    "Then, months after his death, a careful search of his clothing turned up a tightly rolled scrap of paper in a small hidden pocket in his trousers. It bore two printed words: Tamám Shud. They are Persian, meaning 'ended' or 'finished', and they are the final words of the Rubaiyat of Omar Khayyam, a poem about living fully because life is short.",
    "Police appealed for the book the scrap had been torn from, and a local man brought one in, saying he had found it in the back of his car around the time of the death. The final words were torn out of it. In the back were faint pencil marks: five lines of capital letters that looked like a code, and a phone number. The number belonged to a nurse who lived a short walk from the beach. Shown a cast of the dead man's face, she was visibly shaken, and said she did not know him.",
    "The code has never been convincingly broken. Over seventy years, the man was linked to spies, lovers and lost children.",
    "In 2021 his body was exhumed, and in 2022 researchers using genetic genealogy announced that he was Carl 'Charles' Webb, an electrical engineer from Melbourne. Police have not formally confirmed it. Even if he has a name, nobody knows why he was on that beach, or what his final words were meant to say."
  ],
  sources: [
    { label: "Wikipedia: Tamám Shud case", url: "https://en.wikipedia.org/wiki/Tam%C3%A1m_Shud_case" }
  ]
},
{
  id: "kentucky-meat-shower",
  title: "When It Rained Meat in Kentucky",
  place: "Bath County, Kentucky, USA",
  region: "us",
  year: 1876,
  category: "unexplained",
  status: "Documented",
  fright: 1,
  tags: ["falls from the sky", "rural", "science", "strange weather"],
  summary: "On a clear spring day, flakes of red meat fall from a cloudless sky onto a Kentucky farm. Two brave men taste it.",
  body: [
    "On 3 March 1876, Mrs Allen Crouch was outside her farmhouse in Bath County, Kentucky, making soap. The sky was clear. Then, she said, it began to snow, except that what fell was not snow. Flakes of something red and fleshy came down around her, some as large as three or four inches across, landing on the ground and the fences over an area about a hundred yards long and fifty wide.",
    "It lasted a few minutes. Then it stopped.",
    "Neighbours came to look. The pieces looked like fresh meat. Two men, by their own report, tasted it and thought it might be mutton, or venison. Others were less willing.",
    "Samples were preserved in jars and sent off to scientists, and the event was reported in the New York Times and Scientific American. The first identification, that it was a kind of algae-like nostoc, did not hold. Later analysis of specimens suggested lung tissue, muscle and cartilage, possibly from a horse or a human infant.",
    "The explanation most often accepted came from a local doctor, L. D. Kastenbine: vultures. Turkey vultures, which gather in flocks in that part of Kentucky, are known to throw up their food when startled, to lighten themselves for flight. A flock passing overhead, spooked by something, could have emptied over the Crouch farm all at once.",
    "It is a reasonable answer, and a disgusting one. Nobody saw the birds."
  ],
  sources: [
    { label: "Wikipedia: Kentucky meat shower", url: "https://en.wikipedia.org/wiki/Kentucky_meat_shower" }
  ]
}
,
{
  id: "ariel-school",
  title: "Morning Break at Ariel School",
  place: "Ruwa, near Harare, Zimbabwe",
  region: "beyond",
  year: 1994,
  category: "unexplained",
  status: "Disputed",
  fright: 3,
  tags: ["children", "close encounter", "mass sighting", "UFO"],
  via: "AFU, Archives for the Unexplained (Sweden): Ariel School case file",
  summary: "Sixty-two schoolchildren run in from the playground with the same story: something came down in the long grass, and small figures in black stepped out.",
  body: [
    "Ariel School was a small private primary school on the edge of Ruwa, a town east of Harare. Beyond its playing field lay a strip of rough ground the children were told to keep out of: long grass, thorn bushes and trees, thick enough to hide a child.",
    "Two nights earlier, on 14 September 1994, a brilliant fireball had crossed the skies of southern Africa and been seen across several countries. Astronomers put it down to a meteor or space debris burning up. The local investigator Cynthia Hind, who had spent years collecting UFO reports across the continent, was flooded with calls about it.",
    "On Friday 16 September, at about ten in the morning, the children went out for their break. The teachers had gone into the staff room for a meeting. According to the accounts Hind later gathered, the only adult outside was the woman who ran the tuck shop.",
    "A group of children, sixty-two of them by Hind's count, aged from about six to twelve, said they saw several silvery objects come down into the rough ground beyond the field. Then they saw one or two small figures, about a metre tall, dressed in shiny black, with very large eyes. Some children said a figure looked straight at them. Some of the younger ones thought they were tokoloshe, the small mischievous spirits of local folklore, and burst into tears, afraid of being eaten. One boy at first thought he was looking at a man in a tracksuit, until he saw the hair and the eyes.",
    "When the bell rang, they ran back to class talking all at once. The teachers did not take it seriously. The next day, worried parents began to phone the school.",
    "Hind arrived within days and asked the children to draw what they had seen. The drawings, from children of different backgrounds and ages, look strikingly alike. Later that year the Harvard psychiatrist John Mack, already famous for his work with people who said they had been abducted, came to interview them too. Several children told him they had felt the beings were warning them about the harm humans were doing to the Earth.",
    "Sceptics point to the fireball two days earlier, to the way excitement spreads through a school, and to outbreaks of shared panic recorded in other schools. Many of the former pupils, now adults scattered across the world, still say the same thing they said at ten years old: they know what they saw."
  ],
  sources: [
    { label: "AFU: Ariel School case file (press cuttings, Cynthia Hind's articles, later coverage)", url: "https://files.afu.se/Downloads/?dir=Topics/0%20-%20Cases/1994%2009%20-%20Ariel%20school" },
    { label: "Mail & Guardian: Remembering Zimbabwe's great alien invasion (2014)", url: "https://mg.co.za/article/2014-09-04-remembering-zimbabwes-great-alien-invasion/" },
    { label: "Wikipedia: Ariel School UFO incident", url: "https://en.wikipedia.org/wiki/Ariel_School_UFO_incident" }
  ]
},
{
  id: "kolmjarv-ghost-rocket",
  title: "What Fell Into Lake Kölmjärv",
  place: "Lake Kölmjärv, Norrbotten, Sweden",
  region: "beyond",
  year: 1946,
  category: "unexplained",
  status: "Documented",
  fright: 2,
  tags: ["ghost rockets", "lake", "military search", "lights in the sky"],
  via: "AFU, Archives for the Unexplained (Sweden): ghost rocket documents, translated",
  summary: "In the summer of the ghost rockets, two witnesses watch something with wings dive into a northern Swedish lake. The army searches for three weeks.",
  body: [
    "In the summer of 1946, the skies over Sweden filled with things nobody could name. People reported fast, cigar-shaped objects, some trailing fire, some silent, many crossing from the east. The newspapers called them ghost rockets. By the end of the year the military had received around two thousand reports. With the war only a year over, many feared they were secret weapons being tested over Swedish soil.",
    "On 19 July, near Lake Kölmjärv in the far north of the country, two witnesses said they heard a roar and saw a grey object, rocket-shaped and about two metres long, with something like wings, dive into the lake. There was a burst of water, and then nothing.",
    "The next day a small army team arrived, led by a young lieutenant, Karl-Gösta Bartoll. His report survives, and it is a careful, almost obsessive document. The impact site was easy to find: reeds had been thrown up and water-lily roots as thick as a wrist torn out, lying in a rough half circle. The witnesses agreed on the direction and angle of the fall, about forty-five degrees. The team concluded that something had very probably hit the water.",
    "Then they looked for it. For ten days the men probed the lake bed by hand in a grid, two or three times on every square metre, around thirty-five thousand probes in all. They tried electrical mine detectors. They checked the water for oil. When that found nothing, they borrowed an ore-detecting instrument from the Boliden mining company, with two of its specialists, and swept the area again. They marked suspicious spots and tested each one. They surveyed the lake's outlet to see whether it could be drained. They searched the woods to the east in case the object had bounced on.",
    "On 10 August, Bartoll signed off his conclusion. In the area searched, there was certainly no metal object larger than a quarter of a square metre, and probably nothing smaller either. Something made of anything other than metal, he added, might have been missed.",
    "Most ghost rocket sightings were later put down to meteors, and a few scraps found elsewhere turned out to be ordinary slag or coke. But nobody ever found out what tore up the lilies at Kölmjärv."
  ],
  sources: [
    { label: "AFU: Kölmjärv documents (search report by Lt Bartoll, 10 Aug 1946, in Swedish and English)", url: "https://files.afu.se/Downloads/?dir=UFO-reports/Scandinavia/GR%20translations/46-07-19%20K%C3%B6lmj%C3%A4rv%20rocket%20crash" },
    { label: "AFU: Ghost rockets wave 1946", url: "https://files.afu.se/Downloads/?dir=UFO-reports/Scandinavia/Ghost_rockets_wave_1946" },
    { label: "Wikipedia: Ghost rockets", url: "https://en.wikipedia.org/wiki/Ghost_rockets" }
  ]
},
{
  id: "rendlesham-forest",
  title: "Lights in Rendlesham Forest",
  place: "Rendlesham Forest, Suffolk, England",
  region: "beyond",
  year: 1980,
  category: "creepy",
  status: "Disputed",
  fright: 3,
  tags: ["military", "forest", "lights in the sky", "UFO"],
  via: "AFU, Archives for the Unexplained (Sweden): Rendlesham case folder",
  summary: "On Boxing Day night, US Air Force guards see strange lights in the trees beyond their base, and walk in to look. Their deputy commander follows with a tape recorder.",
  body: [
    "In 1980, two RAF bases in Suffolk, Bentwaters and Woodbridge, were run by the United States Air Force. Between them lay Rendlesham Forest, a dark plantation of pines.",
    "In the early hours of 26 December, a security patrol at the east gate of Woodbridge saw lights coming down into the forest. Thinking an aircraft might have crashed, three airmen were sent out to look. What they described later was not a crash. They reported a glowing object among the trees, lights of red and blue, and an animal panic in a nearby farm. One of them, Jim Penniston, later said he got close enough to touch a small, smooth, triangular craft covered in symbols, though that detail only appeared in his account years afterwards.",
    "In daylight, the airmen found three small depressions in the ground in a triangle, and broken branches overhead. Local police came out and saw nothing but a lighthouse flashing in the distance.",
    "Two nights later, the deputy base commander, Lieutenant Colonel Charles Halt, led a team into the forest himself, carrying a pocket tape recorder. On the tape, you can hear the men's voices tighten as they move through the dark: a red light like an eye, winking, moving through the trees, breaking into pieces. Later they watched lights in the sky that, Halt said, sent down narrow beams.",
    "In January 1981, Halt wrote a one-page memo to the British Ministry of Defence titled Unexplained Lights. It recorded the depressions, a radiation reading he considered higher than normal, and what his team had seen. The memo was released in 1983 and the case became Britain's most famous UFO story.",
    "Sceptics, led by the writer Ian Ridpath, have argued that the airmen saw a bright meteor on the first night, and then the beam of the Orford Ness lighthouse, sweeping through the trees from just a few miles away, which lines up with the direction on Halt's tape. The 'landing marks' may have been rabbit diggings.",
    "The men who were there have spent four decades disagreeing with that, and sometimes with each other. The tape still exists. Listen to it, and what you hear is not proof of anything except that they were afraid."
  ],
  sources: [
    { label: "AFU: Rendlesham case folder (base security manuals, maps)", url: "https://files.afu.se/Downloads/?dir=UFO-reports/United%20Kingdom/1980%2012%20-%20Rendlesham" },
    { label: "Wikipedia: Rendlesham Forest incident", url: "https://en.wikipedia.org/wiki/Rendlesham_Forest_incident" },
    { label: "Ian Ridpath: The Rendlesham Forest UFO case", url: "http://www.ianridpath.com/ufo/rendlesham.html" }
  ]
}
];
