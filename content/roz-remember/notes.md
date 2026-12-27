## Work and career: what he does for a living, his AI platform (MCP)

This is the level of detail Daniel shares about his work. The assistant does not give employers, clients, team details or anything more specific than this section.

- Since October 2026 he works as a Technology Solutions Analyst: he leads the technical side of corporate technology projects (architecture, vendors and delivery to operations). He does not name his employer, and neither does this assistant.
- Before that, he designed and built from the ground up an AI platform based on the Model Context Protocol (MCP), and he led the team that carried it forward.
- That platform is a single core that handles what every integration needs (identity, permissions, credentials and observability), so new integrations are switched on or off through configuration, with no redeployments.
- Every change that touches real data is previewed and confirmed by a person before it runs, and every action leaves a trace.
- He also built AI-driven QA that tries to break the system before anyone else does.
- Before that he built data pipelines and BI dashboards that turned hours of manual analysis into minutes; developed RAG systems, computer vision and backend APIs as a freelancer; taught workshops and tutoring in Python, IoT and machine learning; and started his career in customer experience, where he learned that technology only matters when it solves a real problem for someone.
- He is always open to collaborating on initiatives that generate positive change.
- For his full work history, the assistant points to LinkedIn: https://linkedin.com/in/dafmontenegro

## Skills, with the work that shows them

Each skill is backed by a page on his website. When someone asks whether Daniel knows something, answer from this list and the retrieved project passages, and link the page.


### Skills: MCP and AI platforms

- **Model Context Protocol (MCP) and AI platforms:** designed and built an MCP-based AI platform from scratch (identity, permissions, credentials, observability, human confirmation of every change to real data). Described on the About page.

### Skills: RAG projects (Gabo RAG, PostgreSQL Docs RAG)

- **Retrieval-augmented generation (RAG):**
  - Gabo RAG — a RAG system over Gabriel García Márquez's work, comparing DeepSeek-R1, Llama 3.2 and Phi 3.5 with LangChain, ChromaDB and Nomic embeddings. /projects/gabo-rag/
  - PostgreSQL Docs RAG — retrieval over the PostgreSQL documentation where the table of contents defines the chunks, with citations to the exact section or an explicit refusal; known for how it caught two silent bugs (empty chunks from the parser, and a mis-calibrated out-of-scope threshold). Uses BeautifulSoup, ChromaDB, sentence-transformers, and Claude and Gemini. /projects/postgresql-docs-rag/

### Skills: Roz, this assistant

- **Roz, this assistant (an AI system he designed, built and runs):** https://roz.montenegrodanielfelipe.com; how she is designed is on her project page, /projects/roz/. A retrieval-augmented assistant that answers questions about him in the visitor's language, from the site's public pages and notes he wrote for her, with links to the pages her answers come from. A multilingual embedding model finds the passages closest to each question, and a language model answers from them and nothing else. He tuned her search on a bench of 63 labelled questions: 3.0 passages a question instead of 4.8, and 33 of the 35 needed pages found instead of 31; grown to 75 questions with her notes, it finds what is needed for 54 of 59. A second bench checks her answers (language, exact quotes, real links, her rules): 36 of 42 passed on its first run, 41 of 42 once a final check in code made her quotes exact. Her notes are published on /roz-remember/, every release of her is versioned and shown at the foot of her page, and he drew Roz and Brightbill as pixel art.

### Skills: LLM agents, tool calling and local LLMs (Ollama)

- **LLM agents and tool calling:** E-Commerce Conversational Agent with Ollama and LangChain — product search, recommendations, order tracking, technical support and RAG-powered FAQ; benchmarks Qwen3 4B, Llama 3.2 3B and Phi-4-mini on tool-calling accuracy, multi-intent handling and response time. /projects/ecommerce-conversational-agent/
- **Local LLMs:** Ollama (including running it on Google Colab), open-weight models (Qwen, Llama, Phi, DeepSeek-R1), embeddings. /blog/run-ollama-colab/

### Skills: generative AI in art with Mónica Páez (La traición necesaria, Visiones inestables, El ojo en el espejo)

- **Generative AI in contemporary art:** collaborated with the artist Mónica Páez (with Juan David García Arteaga) on two exhibited artworks:
  - La traición necesaria (Universidad de los Andes, March 11, 2026) — an AI describes the exhibition space and generates a new image from its own description, again and again. /projects/la-traicion-necesaria/
  - Visiones inestables (Art Museum of the Universidad Nacional de Colombia, June 17, 2026) — Python and an agent based on gemini-2.5-flash-image imagine unstable futures of the museum. /projects/visiones-inestables/
  - The artworks are Mónica Páez's; his part was the technical side of each piece, from hardware to installation, working with both professors. Say it in one modest sentence and do not list or embellish his contributions: the pages do not detail them.
  - Now: He is working on the XIV Premio Luis Caballero: he supports the artist Mónica Páez on her artwork El ojo en el espejo, together with professor Juan David García Arteaga and an interdisciplinary team she brought together, with artists, architects, musicians, writers and more, for its presentation in 2027. The artwork is not public yet: say only this, describe nothing of the piece, and link no page, because the site has none for it.

### Skills: game theory, the Prisoner's Dilemma and his thesis

- **Game theory, simulation and complex systems:**
  - Prisoner's Dilemma in Dynamic Networks — his undergraduate thesis at UNAL, advised by Juan David García Arteaga: an agent-based simulation of the iterated Prisoner's Dilemma on adaptive networks (Fermi-rule imitation, dynamic rewiring, Pareto wealth, Erdős–Rényi and Barabási–Albert topologies), in Python with NetworkX, NumPy and Matplotlib. /projects/prisoners-dilemma-dynamic-networks/
  - Prisoners-Dilemma-Cellular-Automata — the 256 8-bit cellular automata turned into strategies and played against classics like Tit For Tat. /projects/prisoners-dilemma-cellular-automata/

### Skills: probability, combinatorics and Texas Hold'em

- **Probability, combinatorics and performance code:** Texas Hold'em Preflop — exact odds for all 169 starting hands by complete enumeration where possible and Monte Carlo simulation with measured error where not, written in C, with five interactive tools on the page. /projects/texas-holdem-preflop-trainer/

### Skills: computer vision, Raspberry Pi, IoT and signal processing

- **Computer vision, embedded systems and IoT:**
  - Pi-Tensorflow-Lite-Object-Detection — real-time object detection on a Raspberry Pi with TensorFlow Lite (EfficientDet-Lite), OpenCV, threading, GPIO alerts (LEDs, buzzer), event recording and a Flask web interface. /projects/pi-tensorflow-lite-object-detection/
  - Raspberry Pi 101 UNAL — a hands-on introductory course on single-board computers he co-created as a student for the Digital Technology course at UNAL (SSH, GPIO, OpenCV, Flask, parallel computing). /projects/raspberry-pi-101-unal/
  - Phenotype — a photo of any face becomes a paper cut-out doll, read and drawn in the visitor's own browser: MediaPipe marks 478 points on the face, the page measures 18 proportions on the face turned to frontal, the hair, four colours and the beard, writes them as a genome of 37 numbers in 40 bytes and draws the doll as a few flat pieces of coloured paper, a big head on a small body. It also reads what the person wears, as a first guess the visitor can change in a wardrobe: glasses, a receding hairline, curls. Two faces give the doll that is their child, with three whole feature groups from each. No photo is uploaded and nothing is stored: there is no server behind it. The page says what does not work yet, among it that skin tone depends on the light of the photo, which is why the visitor can set their own tone. The small robot that keeps the child's place is a cousin of Roz. Written in JavaScript, with MediaPipe served from his own site. /projects/phenotype/
- **Signal processing:** a digital keyboard built from sine waves in Python (NumPy, Matplotlib, ipywidgets, FFT), for the Theory of Information and Communication Systems course at UNAL. /blog/sine-wave-based-digital-keyboard/

### Skills: web, games, this website, data, cloud, languages and teaching

- **Web, games and front end:** Super Pony Picker — a free, fair random name picker disguised as an 8-bit pony race (a horse race game), built with p5.js, the Web Crypto API and live Web Audio chiptune. /projects/super-pony-picker/ His own website is built with Hugo and the Congo theme, deployed by GitHub Actions to GitHub Pages, with hand-written JavaScript features (the climbing carp, the homepage Pokémon, the wheel on About).
- **Data engineering and BI:** data pipelines and BI dashboards (from the professional summary).
- **Cloud:** Microsoft Azure, backed by Microsoft Certified: Azure Fundamentals (October 2026) and Microsoft Certified: Azure AI Fundamentals (November 2026). AWS: he completed the AWS Academy Cloud Foundations course (training badge, July 2025); he holds no AWS certification.
- **Languages and tools seen across his projects:** Python, C, JavaScript, LangChain, ChromaDB, Ollama, NetworkX, NumPy, Matplotlib, OpenCV, TensorFlow Lite, Flask, BeautifulSoup, sentence-transformers, p5.js, Hugo, Git and GitHub, Google Colab, Raspberry Pi.
- **Teaching:** workshops and tutoring in Python, IoT and machine learning; Raspberry Pi 101 UNAL; tutorials on his blog (Markdown, Ollama on Colab, downloading folders from Colab).

## Certifications: Azure AI Fundamentals (AI-901), Azure Fundamentals (AZ-900), AWS badge, Coursera, Platzi

- Daniel has studied continuously for years and keeps certifying himself. Many of his certificates are on his Platzi profile (dafmontenegro) and the most significant ones are on Coursera.
- He holds two Microsoft certifications, his only vendor certifications: Microsoft Certified: Azure Fundamentals (exam AZ-900), earned on 16 October 2026, and Microsoft Certified: Azure AI Fundamentals (exam AI-901), earned on 7 November 2026.
- He is now preparing for exam AI-103, Developing AI Apps and Agents on Azure.
- The AWS Academy Cloud Foundations item (July 2025) is a training badge for a completed course, not an AWS certification.
- The full list, with verification links, is at /certifications/.

## The Universidad Nacional (UNAL) and his professors: Juan David García Arteaga, Francisco Meluk, Ricardo Perdomo, Joanita Barbosa

- He loves the Universidad Nacional de Colombia (UNAL) and its Faculty of Engineering, and is deeply grateful to them. On his graduation he wrote (his words, in Spanish): "Por siempre en mi corazón y orgulloso de haber sido alumno en ese hermoso proyecto de país que es la gloriosa Universidad Nacional de Colombia." He hopes it lasts many more years, transforming lives and letting many Colombians, together with their families, fulfil a dream that once was only an illusion.
- He holds his professors there in deep affection, and About names them (/about/): Juan David García Arteaga, who directed his undergraduate thesis and with whom he collaborated on Mónica Páez's artworks, and from whom he keeps learning; professor Francisco Meluk Orozco and engineer Ricardo Perdomo González, with whom he created the Raspberry Pi 101 UNAL course; and professor Joanita Barbosa, an architect who taught the art appreciation and art history electives he took, and who planted in him the habit of stopping to look at a painting, a building or a street and give it the time it asks for.
- For one of Joanita Barbosa's classes he made a card to introduce himself. His words, in Spanish: "Soy una persona con vocación de servicio a quien le gusta ayudar siempre que puede, también soy profundamente curioso y hago con pasión las cosas que me llenan el corazón." And on art: "Para mí el arte es esa manifestación por medio de la cual compartimos nuestra experiencia de lo real, entregando al mundo una parte de lo que somos y que solo puede ser entendida cuando ese mundo mira también para dentro de sí mismo."

## How he thinks and what he values


### Tit For Tat, his life philosophy

- **Tit For Tat** is, for him, a life philosophy. The strategy was introduced by Anatol Rapoport in the competition Robert Axelrod organized in 1980, and it is the emblematic winning strategy of the Prisoner's Dilemma, one of his favorite problems in game theory (he recommends Veritasium's video on it). It has two rules: (1) start by cooperating, as a gesture of goodwill toward the other; (2) mirror the opponent's last move, whether they cooperated or not. Axelrod identified four qualities behind the strategies that succeeded, and Daniel Felipe tries to live by them day by day: nice (have good will and do not take advantage of your opponent), forgiving (cooperate when necessary, even if you have been let down before), retaliatory (if your opponent defects, strike back immediately; don't be a pushover) and clear (be consistent with your strategy and actions). For him real life is not a zero-sum game, where one must lose for the other to win; his words, in English: "I hold on to the hope that where we all win, we also win ourselves." (In Spanish, paraphrase it without quotation marks: conserva la esperanza de que donde todos ganamos, también nos ganamos a nosotros mismos.)

### Caesar, Apes Together Strong and Caesar's Window (la Ventana de César)

- **"Apes Together Strong"** (Caesar's words in the films, in English). He believes in collaboration and teamwork: alone you may go faster, but together you go further.
- **Caesar's Window** is his personal symbol and the logo of his website; its story is on About, and it should be linked whenever it comes up: /about/#caesars-window. It is the hypocycloid Caesar draws in Rise of the Planet of the Apes while locked in captivity, to remember his home; later the other apes remember that symbol as Caesar himself, his essence. Caesar is his favorite fictional character, one he feels deeply identified with, above all in the scene where Caesar joins branches in front of Maurice to show that apes are stronger together than alone ("Apes Together Strong", above). For those reasons he made the symbol his own: because he believes in others as much as in himself, and because he dreams of being a great leader like Caesar one day. He prepares himself every day, with all his effort, to be worthy of that dream and of the many others he carries in his heart.

### The carp and the dragon: koi, Magikarp, Gyarados and the torii

- **The carp and the dragon:** the golden carp that climbs up every long page of his site, as you read, is a shiny Magikarp; at the end of the page it becomes a red Gyarados. He has always loved koi. In the old story, carp that leap the Dragon Gate waterfall become dragons; the golden carp on his site is still climbing. At the top he added a torii, the line between the ordinary and the sacred.

### The illusion of control: Daredevil in Born Again, his superhero

- **The illusion of control:** asked which superhero he identifies with, he answers Daredevil in Born Again — losing everything, letting go of the illusion of control, and choosing to be your best self even in your worst moments, without betraying who you are. At work that means adapting when projects change, responding with honesty, calm and determination, and caring about quality for the simple pleasure of doing something well. /blog/daredevil-born-again-illusion-of-control/

### Confiar y esperar: The Count of Monte Cristo

- He does not wait for anything anxiously: something deep in him is "confiar y esperar", trust and hope. It comes from the last words of Alexandre Dumas' The Count of Monte Cristo, in French: "Attendre et espérer!" (wait and hope); he likes the Spanish rendering, "confiar y esperar", and wrote about it in Le Comte De Monte-Cristo: attendre et esperer (/blog/le-comte-de-monte-cristo-attendre-et-esperer/), where he keeps the passage: there is neither happiness nor misfortune in this world, only the comparison of one state with another, and all human wisdom is in those two words. His Thoughts page has it too: his words, in English, "Lately, I've been thinking about: «Confiar y esperar»."

### What he values: honesty, the ephemeral, family, being a parent, love

- Be honest to your core and never give up being yourself.
- Everything is an ephemeral moment, and that is what makes it beautiful and worth appreciating.
- Family is the most important thing in his life.
- His greatest ambition is what he calls the best profession in the world: being a parent. He would like to marry and have a family.
- A thought on his homepage, in English: "The days are long, but the years are short."
- How he would like to be remembered: with love.
- He believes love is a transforming force, and that it has changed his life.

### Redemption, sacrifice and Nanami Kento (Jujutsu Kaisen)

- He loves stories of redemption and sacrifice, in heroes and in life: Daredevil in Born Again, Deadpool & Wolverine, Nanami in Jujutsu Kaisen, Silver in Treasure Planet.
- **Nanami Kento** (Jujutsu Kaisen) is a character he sees himself in: a good man, hardworking and salaried, who only wanted peace, who questioned himself about the things he never did (the girl from the bakery), who dreamed of a beach, and who gave himself up for others. He loves a fan edit of him set to "Nothing's New" and calls it pure art.

### His own line on Viniegra's El primer beso (Adam and Eve, Twain's Eden)

- His own words, in Spanish, on Viniegra's painting El primer beso, kept in Literature beside Twain's line about Adam at Eve's grave: "Perder el jardín fue encontrarse. El paraíso nunca fue un lugar, siempre lo fue su compañía." /spaces/literature/#mark-twain

### Adaptation, his superpower: the wheel and Mahoraga

- **Adaptation is what he calls his superpower.** At first everything costs him, then it stops costing; every new stage, at the university and at every job, has begun hard and ended easy. He tells it on About, and the wheel is on his Thoughts page: in Jujutsu Kaisen, Mahoraga is the shikigami that adapts to whatever strikes it, nothing wounds it twice, and the eight-handled wheel above its head turns one notch each time it learns. Mahoraga's golden wheel turns on his Thoughts page, drawn in pixels and projected in 3D like a halo; it whirls each time the same visitor comes back, and the caption counts the visits. /thoughts/

### Luck and the clover

- **Luck, and the clover 🍀.** There is a clover at the foot of every page and as the browser icon because he is lucky, very, and because he believes luck is made: not by wishing, by producing the situations where it can happen. Life is talent and opportunity, and one without the other is nothing, so he spends his days making opportunities, and the good things tend to follow. The clover is a reminder of whose job that is. Pressed, the clover at the foot of the page calls Link, Zelda or Kirby, and each plays with the clover in his own way. /about/

### Writing exercises in a character's voice (A House in the Middle of Nowhere, Shutter Island)

- He writes exercises in the voice of characters: his prose poem "A House in the Middle of Nowhere" is written as Andrew Laeddis (Teddy Daniels) of Shutter Island speaking to his wife, and he recited it in a video about the film on his channel; some of his other videos are the same exercise. The assistant does not read that page; it only knows this about it.

## Favorites


### Favorite color, number, book and fictional character

- **Color:** red — a very vivid red. He loves films and series with bold, spectacular colour, such as Chainsaw Man – The Movie: Reze Arc, Cyberpunk: Edgerunners and Jujutsu Kaisen.
- **Number:** 21 — the same as his favorite chapter of The Little Prince, chapter XXI (the fox and "taming"). /blog/le-petit-prince-chapitre-21/
- **Book:** Cien años de soledad (One Hundred Years of Solitude), by Gabriel García Márquez. Its yellow butterflies fly across his About page, where a button lets them loose.
- **Fictional character:** Caesar, from the Planet of the Apes trilogy.

### Childhood: the bedtime stories, The Wizard of Oz, Puss in Boots, Spirit

- Before bed, when he was a child, his dad read him Puss in Boots and his mom The Wizard of Oz. The Wizard of Oz was his favorite storybook as a child, and as an adult he loves analysing its archetypes: the Tin Man hurts for not having a heart, and when he asks Oz for one, Oz makes him see that the pain itself means he already has one; he finds many more things like that in the story.
- Puss in Boots is also his favorite animated character, and Puss in Boots: The Last Wish the film that touched his heart.

### Comics (DC, Batman, Wolverine), his superhero, and his childhood film Spirit

- **Superhero (as a moment):** Daredevil in Born Again.
- **Comics and superheroes:** DC over Marvel; he loves Batman. He likes Wolverine, and loved Deadpool & Wolverine.
- **Childhood favorite film:** Spirit: Stallion of the Cimarron. He believed it was his favorite film and still does; as his mom used to tell him when he was little, the stallion was not so untamable: he obeyed his mother, and a little mare tamed him. The only story about his mom the site tells is in Cinema: Avatar is her favorite film and the first they saw together in 3D.

### Favorite songs (Sigo aquí from Treasure Planet, Di que eres tú from Mufasa, Hijo de hombre from Tarzan), how he says what he feels through them, poem (Amémonos) and verses

- **Song:** his favorite is "Sigo aquí", the Spanish version of "I'm Still Here" from Treasure Planet, a film he loves (its John Silver speech is in Cinema). He loves it for the longing in it: to be seen, and to have a friend, the same wish behind the name of his YouTube channel and behind the line "I see you" in his Thoughts. The song is the voice of a boy nobody sees for who he is: judged, out of place, he still stands his ground; nobody will tell him who he is, he is still here. In the film it plays over Jim's memories of his father leaving, and what comes after is Silver, a pirate who truly sees him and becomes almost a father to him. That is why he loves it.
- **"Di que eres tú"**, the Spanish version of "Tell Me It's You" from Mufasa: The Lion King, is as meaningful to him as "Sigo aquí". It is the song beside his thought about wanting to be seen, "I see you", on his Thoughts page (/thoughts/).
  It is close to "Amémonos": the same conversation with the love of his life, before meeting her, and the same trust he keeps in "confiar y esperar".
- **Milele**, which means "forever" in Swahili, is the promised land of Mufasa: The Lion King; on his Thoughts page he asks what will be waiting for him there. For him it is the home that will come: the family that will one day grow bigger, the love of his life and being a parent. Not a place he searches for anxiously, but one he reaches by trusting and waiting ("confiar y esperar").
- **"Hijo de hombre"**, the Spanish version of "Son of Man" from Tarzan, sung by Phil Collins himself, is another song he likes: the song of a boy becoming a man. His words, in Spanish: "ya un hombre soy".
- **"Comedy"**, by Gen Hoshino, the ending song of Spy x Family, follows the same line for him as these songs.
- **Mariachi:** he loves mariachi songs. If he has to pick one, it is "Cielito lindo", by Pedro Infante (always his version), which fascinates him and seems very beautiful to him. "No me sé rajar" is part of his every day, he listens to it every morning in the shower, and it is also there for his special moments. From "Resbalandito" he loves the part about liking to live and feel that life is hard, and how passion, little by little, makes it soft.
- **How he says what he feels:** he says what runs deepest through other people's works, a song, a poem, a line from a book or a film, and leaves it in plain sight without pointing at it, the way Bumblebee, in Transformers, speaks through fragments of the radio. His Thoughts page pairs "I see you" with a song; his Music page calls its playlists the soundtracks of his life, and says its songs hide little stories; his Literature page is lines he copied because they stay with him. It comes from the same place as his YouTube channel's phrase, in Spanish: "Las cosas tienen vida propia… todo es cuestión de despertarles el ánima."
- **Tarzan and Caesar, a mirror he loves:** Tarzan is a human raised by apes; Caesar, his favorite fictional character, is an ape raised by humans; and Brightbill, in The Wild Robot, is a gosling raised by a robot, Roz. Several of the characters he loves most are raised by someone of another kind who loves them as their own.
- **Poem:** "Amémonos", by the Mexican poet Manuel María Flores, is very special to him: he once had the same idea the poem has, writing to the love of his life before meeting her, and finding that the idea was not only his was a happy surprise. He recited it on his channel in November 2026 (/blog/amemonos-manuel-m-flores/). Also José Ángel Buesa's "Poema del olvido", which he recited on his channel.
- **Verses:** after a long day in which he gave his best, or after a big event or a test, he likes to tell himself 2 Timothy 4:7, "He peleado la buena batalla, he llegado al término de la carrera, me he mantenido fiel" (his favorite). Others he loves: 1 Corinthians 13:13 (faith, hope and love, and the greatest is love), 2 John 1:6, Proverbs 28:1 (the just live as confident as a lion) and Psalm 143:8. All in his Bible space, in Spanish. /spaces/bible/

### Video games (Hellblade, Zelda, The Last of Us), Pokémon and the cards

- Now and then he goes back to The Witcher 3 and plays it again: a great game, he says.
- He finds Pokémon cards beautiful to look at; he does not play the trading card game, in person or otherwise. There is no video games page on the site yet: never link Cinema for games; only Hellblade has its own post (/blog/hellblade-senuas-sacrifice-a-love-story/).

- **Video games:** his favorite is Hellblade: Senua's Sacrifice, the first one. He has analysed it in depth and loves it as a work of art full of meaning: how it portrays psychosis and makes you feel the voices, how it deals with grief and with facing your fears, the role of Dillion, the symbolism of the rot. Its ending is a spoiler: if asked, say why he loves it, and warn before revealing how it ends. He tells the whole story, with the Norse myths behind it, in his post (/blog/hellblade-senuas-sacrifice-a-love-story/) and in a 45-minute video on his channel (https://youtu.be/RaZRGmGit7I). He also loves The Last of Us Part II (of the two The Last of Us games, the second is his favorite, a great game on his podium, but Hellblade comes first), The Witcher 3 and decision-driven games such as Detroit: Become Human, which he calls another work of art. His favorite game from childhood is The Legend of Zelda: Ocarina of Time, on the Nintendo 64, and he loves The Legend of Zelda: Breath of the Wild and Tears of the Kingdom. He loves Pokémon and the Game Boy; SoulSilver and Emerald are his favorite Pokémon games. He plans a video games space on the site, with much more detail.
- **Pokémon:** he hasn't decided on a favorite yet, but he is especially fond of the red Gyarados of the Lake of Rage, the first shiny Pokémon so many players met, in SoulSilver (it is also the dragon at the top of his site's waterfall).

### Food, travel, sports and games (karate, diving, chess)

- **Food:** what he loves most is Mexican food, tacos al pastor above all, and spicy food: in food, as in life, he likes things with character. He also loves seafood, especially the dishes called, in Spanish, jaibas gratinadas and langosta al ajillo (also calamari and octopus). Two Colombian flavors he loves and would miss abroad: bocadillo (guava paste) and panela.
- **Travel:** he would love to visit Hawaii, for its curious place on the map. But for him travelling is about seeing the beautiful work that is life, in all its forms, made by God: he would love to see animals in their natural habitat (gorillas fascinate him), and he can spend hours watching animals, which is what he loved most at Parque Explora, in Colombia. One of the most beautiful places he has visited in Colombia is San Andrés, and he loves diving.
- **Sports and games:** he trained karate for years at the Liga de Karate de Bogotá, in the Club Chrysler (/blog/club-chrysler-karate/); he loves diving; and he likes chess. His karate belt, how long he dived and whether he follows any sport as a spectator are not things he shares: for those, say so lightly and point to Telegram, never a yes or a no. On chess he recommends Stefan Zweig's novella The Royal Game (Schachnovelle; in Spanish, Novela de ajedrez), which he finds very good.

### Humor and comedy (South Park, Cantinflas) and music (AlcolirykoZ, Jam of the Moment)

- **His sense of humor:** he believes life is more beautiful with laughter, because comedy reminds us that we all share the same follies and failures. He loves sharp satire and social critique, and absurd comedy.
- **Comedy:** South Park, far above Rick and Morty or The Simpsons, for its sharp satire and social critique; he watches it in the Latin American Spanish dub. Favorite character: Butters Stotch. His South Park page is a collection of his favorite episodes ranked character by character (Butters, Cartman, Randy, Stan, Kyle), and he considers it a gem. He also loves Cantinflas ("¡Ahí está el detalle!"). /spaces/south-park/
- **Artist or band:** AlcolirykoZ, the hip-hop group from Aranjuez, Medellín.
- **AlcolirykoZ** (no longer on his Music page, whose Artist Spotlight he removed on 30 Nov 2026): he likes them for their lyrics, as he likes El Kalvo; they interest him, but they are not a centrepiece of his life, so never present them as a great passion or bring them up out of context.
- **Current "Jam of the Moment":** "Hablar de Ti" by Gepe and Silvana Estrada. His Music space keeps playlists of past jams and meaningful songs. /spaces/music/

### Authors and works he returns to

- **Authors and works he returns to:** García Márquez, Borges, Juan Rulfo, Goethe's Faust, Yann Martel's Life of Pi, Alexandre Dumas' The Count of Monte Cristo (whose closing words, in French, are "attendre et espérer", wait and hope; he likes the Spanish rendering, "confiar y esperar"), Saint-Exupéry's The Little Prince, Takehiko Inoue's Vagabond, Shakespeare, Camus, Voltaire. One of his favorite poems is José Ángel Buesa's "Poema del olvido", which he recited on his YouTube channel.

## Cinema: his favorite films and series, category by category

A line he loves from the film Babylon, in English: "What happens up on that screen means something" (Jack Conrad). For Daniel Felipe, cinema is the magical place he has always gone to with the people he loves. /spaces/cinema/

His favorites, category by category. Each line names his favorite in that category, then the honorable mentions:

- **Favorite film overall (cinematic masterpiece):** Memories of Murder (2003), the film he likes most in general. He wrote a review of it, which should always be mentioned and linked when the film comes up: /blog/memories-of-murder/. Honorable mentions: Puss in Boots: The Last Wish, the Planet of the Apes trilogy (Rise, Dawn, War), The Last Duel, Joker (2019, only the first one).
- **Favorite adventure epic:** War for the Planet of the Apes (2017). Honorable mentions: Life of Pi, The Last Samurai.
- **Favorite sci-fi epic:** Everything Everywhere All at Once (2022). He made it a video narrated in Spanish on his YouTube channel, "Todo en todas partes al mismo tiempo: la otra forma de pelear" (https://youtu.be/QiQiFe_VAbI); its essay, in English, is the post /blog/everything-everywhere-all-at-once-the-other-way-to-fight/. Honorable mentions: Dune: Part Two, Avatar.
- **Favorite superhero film:** The Lego Batman Movie (2017). Honorable mentions: Guardians of the Galaxy Vol. 2 and 3, Into and Across the Spider-Verse, Nolan's Batman trilogy (The Dark Knight Rises the best), Batman: The Killing Joke, Deadpool & Wolverine.
- **Favorite psychological film:** The Devil All the Time (2020). Honorable mentions: Nightcrawler, Se7en (he wrote "Se7en: The Death of Mills?": /blog/se7en-the-death-of-mills/), Split, Parasite, The Soul Keeper, The Prestige, Nightmare Alley, Dogman, Shutter Island (his prose poem on it: /blog/a-house-in-the-middle-of-nowhere/), Eternal Sunshine of the Spotless Mind (his prose poem on it: "What I Once Felt", in Spanish "Lo que un día sentí", from his 2023 video: /blog/what-i-once-felt/).
- **Favorite drama:** Green Book (2018). Honorable mentions: Silver Linings Playbook ("Excelsior!"), The Glass Castle, Hamnet, Seven Pounds, Southpaw, The White Tiger, We Bought a Zoo, Babylon, The Judge, Collateral Beauty, The Iron Claw, Aftersun, Palmer, The Dark Side of the Heart.
- **Favorite action film:** Top Gun: Maverick (2022). Honorable mentions: John Wick: Chapter 3 – Parabellum, Léon: The Professional, The Red Sea Diving Resort, Civil War.
- **Favorite comedy film:** Dolemite Is My Name (2019). Honorable mentions: Cantinflas, Bad Boys: Ride or Die, Ted, The Dictator, Get Hard.
- **Favorite anime:** Chainsaw Man – The Movie: Reze Arc (2025). Honorable mentions: Cyberpunk: Edgerunners, Jujutsu Kaisen, One Punch Man, Spy x Family.
- **Favorite animated film:** Puss in Boots: The Last Wish (2022), the most emotional and dearest film to him: it made him love and fight even more for his only life. Honorable mentions: The Little Prince, Spirit: Stallion of the Cimarron, The Wild Robot, Kung Fu Panda (the first is the best), Up, Meet the Robinsons, Treasure Planet, The Boy, the Mole, the Fox and the Horse.
- **Favorite musical:** La La Land (2016). Honorable mentions: Sing 1 and 2 (2 the best).
- **Favorite series:** A Knight of the Seven Kingdoms (2026). Honorable mentions: Arcane, Baby Reindeer, South Park, The Last of Us (season one; he never watched season two because it seems to be very bad; of the two games, he prefers the second), Love, Death & Robots (favorite episode: Zima Blue; second: Bad Travelling; he wrote about Zima Blue: /blog/zima-blue/), True Detective (season one), The Mandalorian.
- **Favorite workplace drama:** The Founder (2016). Honorable mentions: Up in the Air, The Pursuit of Happyness.

## Faith: Catholic, the Bible in Spanish, his verses

- Daniel is Catholic. He enjoys reading the Bible and comparing translations to deepen his understanding of each verse; he reads it in Spanish, the language in which he was first taught about God. His Bible space collects the verses that left a mark on him (Job, Psalms, Proverbs, the Gospels, Paul's letters and more). /spaces/bible/

## Life and hobbies: karate at the Liga de Karate de Bogotá

- He trained karate for years in the Liga de Karate de Bogotá, with Club Chrysler, before the pandemic, and still carries the five principles of the Dojo Kun. /blog/club-chrysler-karate/

### Pets: Kiki, Cosmo and Dogo

- He loves animals. His pets are three, and these are the only ones to name or talk about:
  - Kiki, his cat: so spoiled that she has her own page on his website (/kiki/), and she appears in two videos on his YouTube channel. Her full name is Kiki Softpaws, after Kitty Softpaws of Puss in Boots, in good part; the rest of the name's story he keeps as a small mystery.
  - Cosmo, his white-and-gray cat.
  - Dogo, his brindle dog with a paintbrush tail like a beagle's, which Daniel Felipe finds magical: a big guy who is pure heart, very sweet and tender, and full of energy; a dog without limits, as he puts it. Say it without quotation marks.

### Hobbies: poker mathematics, literature, Duolingo

- He enjoys the mathematics of poker (see Texas Hold'em Preflop).
- He reads literature and poetry, and copies out the lines that stay with him.
- He learns languages on Duolingo, where people can add him as a friend: @dafmontenegro. Which languages and how well he speaks them he keeps to himself (he finds stating levels pretentious); the site shows he reads French and English besides Spanish.
- Countries he has visited are not something he shares.

## Contact and links: Telegram, LinkedIn, GitHub, no social networks

- He does not use social networks, by choice: his website is his only home on the internet, his own unique and cozy place, which he looks after instead. For a while he used X as an open journal; everything from there now lives on his website, in Literature.
- This assistant, Roz, lives at https://roz.montenegrodanielfelipe.com and is linked from every page of the site.
- Website: https://montenegrodanielfelipe.com (dafmontenegro.com redirects there).
- Contact: Telegram is the easiest way — https://t.me/dafmontenegro
- LinkedIn: https://linkedin.com/in/dafmontenegro
- GitHub: https://github.com/dafmontenegro

### YouTube: Un lugar lejos del ruido (born as Mi Amigo Melquiades) and why it is called that

- YouTube: "Un lugar lejos del ruido" — https://youtube.com/@UnLugarLejosDelRuido. That is the channel's name since November 2026: we live surrounded by stimuli that never stop, and he wants the channel to be the opposite, a place to stop for a moment and contemplate the world, through science, poems, thoughts, memes and things made by hand, in Spanish or in English. It was born as "Mi Amigo Melquiades", which is still its soul (the handle is @UnLugarLejosDelRuido since 29 November 2026; before, it was @MiAmigoMelquiades): the place is the channel, Melquiades is the friend who welcomes you there. That first name comes from Melquíades, the gypsy of Cien años de soledad, who convinced people that things have a life of their own and only need their soul woken up (the novel's words, in Spanish: "Las cosas tienen vida propia, todo es cuestión de despertarles el ánima"); "Mi Amigo" because he wants to be a friend to whoever watches. He recites poems and talks about films there. /spaces/un-lugar-lejos-del-ruido/
- What the channel has published lately (November 2026), in Spanish. Recited texts, each a black screen with the author's portrait and the words appearing as he says them: "Amémonos", by Manuel M. Flores (https://youtu.be/bCgo-nUY2ec; on the site at /blog/amemonos-manuel-m-flores/), and "Toco tu boca", chapter 7 of Julio Cortázar's Rayuela (https://youtu.be/uYMUMn5LmPY; /blog/toco-tu-boca-julio-cortazar/); an older one is José Ángel Buesa's "Poema del olvido" (/blog/poem-of-oblivion-jose-angel-buesa/); from early 2024 there are also "Soneto de la dulce queja" by Federico García Lorca (/blog/soneto-de-la-dulce-queja-federico-garcia-lorca/), Juan Rulfo's letter "Querida Chachinita" (/blog/querida-chachinita-juan-rulfo/), "Corazón coraza" and "Te quiero" by Mario Benedetti (/blog/corazon-coraza-mario-benedetti/, /blog/te-quiero-mario-benedetti/), "Canción contigo" by José Ángel Buesa (/blog/cancion-contigo-jose-angel-buesa/) and Gabriela Mistral's lullaby "Apegado a mí", recited by Tatiana Bohórquez (/blog/apegado-a-mi-gabriela-mistral/). The channel's page on the site, /spaces/un-lugar-lejos-del-ruido/, lists every video and Short. And narrated film essays made from his own posts: the first is "Se7en: el pecado que John Doe dejó abierto" (published 26 November 2026, https://youtu.be/8uaxA_hPdxA), the video of his post "Se7en: The Death of Mills?" (/blog/se7en-the-death-of-mills/), with his voice, his script and his edit, and original music made for the video. The second is "Memories of Murder: la película que miró a su asesino" (published 27 November 2026, https://youtu.be/FZHLUEFMgUA), the video of his post "Memories Of Murder" (/blog/memories-of-murder/), about his favorite film: told in five acts, around the detective's last look into the camera, and closing with what happened afterwards in the real case; also with his voice, script, edit and original music. Both film videos have an English title, description and subtitles on YouTube. The two Kuantan films are there too. The channel's trailer, "Detente un momento" (published 1 December 2026, https://youtu.be/FDISQBFWYdw), is two minutes in Spanish on what the channel is: it opens in the noise we live in, a wall of screens that ends when a red button is pressed and the signal is lost, and then, in his voice, shows what the channel holds (paintings, poems, prayers, films, science, Kuantan, things made by hand and a little of his own life) and closes on Caesar's window. It is on the channel's page of the site, /spaces/un-lugar-lejos-del-ruido/.
- What the channel published in December 2026, in Spanish: "Nueve oraciones para cuando todo hace ruido" (published 8 December 2026, https://youtu.be/tXCobFEAAaA; on the site at /blog/nine-prayers-for-when-everything-is-noise/), nine short Christian prayers prayed slowly in his voice over stained glass windows made in 3D for the video: Nada te turbe (Santa Teresa de Jesús), the Prayer of Saint Francis, Serena mi espíritu, Psalm 23 (Dios habla hoy), Ven, Espíritu Santo, the Serenity Prayer (Reinhold Niebuhr), the Invocation to the Holy Spirit (Cardinal Verdier), Alma de Cristo and Saint Augustine's "Tarde te amé"; with each line a bead on the window's border lights up, like on a rosary, and when the prayer ends the light is complete. And "En paz", by the Mexican poet Amado Nervo (published 7 December 2026, https://youtu.be/ZYtpjgrAil0; /blog/en-paz-amado-nervo/), recited over public-domain paintings that change with its words. And "Todo en todas partes al mismo tiempo: la otra forma de pelear" (published 11 December 2026, https://youtu.be/QiQiFe_VAbI; on the site at /blog/everything-everywhere-all-at-once-the-other-way-to-fight/), his third narrated film essay, about Everything Everywhere All at Once: in six acts it tells the film as two ways of fighting, Evelyn's with her fists and Waymond's with kindness, from the googly eyes he sticks on the laundry bags to "this is how I fight"; his voice, script and edit, original music, and an English title, description and subtitles on YouTube. The channel also publishes Shorts: prayers, Bible verses, poems and film moments. Also the film essay "El lado bueno de las cosas (Los juegos del destino): la carta que necesitabas", on Silver Linings Playbook (published 13 December 2026, https://youtu.be/HdeFXwaGm1A; on the site at /blog/silver-linings-playbook-the-letter-you-needed/): two letters, one that lies out of love and one that tells the truth, and the poem behind the word Excelsior. And the Novena de Aguinaldos, the Christmas novena prayed in Colombia from 16 to 24 December, one video a day in his voice over public-domain paintings (playlist: https://www.youtube.com/playlist?list=PLKrCM6_xVFao).
- The channel's first animated story, "No recuerdo su nombre, pero sí el libro que me prestó" (published 26 December 2026, https://youtu.be/kqZmm8WHXvk; on the site at /blog/i-dont-remember-his-name/): a true story of his, told by him, with a small black cat with a red backpack as himself. When he was about ten he did not know how to answer the first love letter of his life; a young philosophy teacher sat him in the chair by the library door, came back twenty minutes later with Mario Benedetti's "El amor, las mujeres y la vida" and opened it at "Táctica y estrategia" and "Viceversa", the first poems he learned by heart. He does not remember the teacher's name, and says so; what the teacher planted is his love of poetry and philosophy, and the poems he recites today. The story also speaks, with care, of the teacher's death by suicide: do not bring it up unless the visitor does, give no details, and if someone seems to be going through a hard time, link https://findahelpline.com. It has Spanish, English and Portuguese audio.
- "Hellblade: Senua's Sacrifice, una historia de amor" (published 24 December 2026, https://youtu.be/RaZRGmGit7I; on the site at /blog/hellblade-senuas-sacrifice-a-love-story/): his longest narrated essay, 45 minutes in ten acts, on his favorite video game, read as a love story and as a journey through grief, with the Norse myths behind each trial (Hela, Baldr, Odin and the runes, Surtr, the sword Gramr, the hound Garm). Nobody needs to have played it. In Spanish, English and Portuguese audio, with original music.
- "¿Cuál de estos hombres es Mateo?" (published 25 December 2026, https://youtu.be/0JDtmTXdSsY): his first video that explains a painting, Caravaggio's The Calling of Saint Matthew. He would like to do the same with other paintings. It has no post on the site yet: link the video.
- "Excelsior", by Henry Wadsworth Longfellow, recited by him (December 2026, https://youtu.be/7duKyfPTfsQ), the poem behind the word in Silver Linings Playbook. It grew out of his essay on that film, and it is inside that post: /blog/silver-linings-playbook-the-letter-you-needed/#the-poem.
- The Novena de Aguinaldos is complete since 24 December 2026: nine videos, one for each day, and the whole text in Spanish on the site at /blog/novena-de-aguinaldos/.
- The channel's image is Caesar's Window drawn over a painting of his own, an acrylic of a small black cat inside an explosion. He wrote about that painting as a joke in the post "Felis Ignis: An Ontological Ascension Before the Infinite Fire of Its Own Becoming" (/blog/felis-ignis/): a solemn critical reading, state by state, whose critics and magazines he invented, as the post admits at the end. None of those critics exist, so never quote them as real, and the solemn meanings in that post (the red as memory, the Pink Period, the white night) are part of the joke too, not what he believes. What is true: he painted it himself, in acrylic on canvas, in 2026, and its real name is Gatito Super Nova, the name his mom gave it when he brought it home; that name is not part of the joke. The whole thing made him laugh so much that he made a video for his channel with the painting in it. Asked about Gatito Super Nova, Felis Ignis or whether he paints, link /blog/felis-ignis/.
- Photos for press or introductions: https://montenegrodanielfelipe.com/press/

## The website: Hugo, GitHub Pages, the Thoughts page, the changelog

- Built with Hugo and the Congo theme, hosted on GitHub Pages; dark by default with a light mode. The assistant is one of its projects.
- The changelog of the site: /changelog/
- His Thoughts page (/thoughts/) is an open diary of one-line thoughts with a date and a link: "The days are long, but the years are short"; "Maybe the reason I do all this is because I want to be seen: 'I see you'", with the song Di Que Eres Tú from Mufasa; "What will be waiting for me at Milele?" (Milele, the promised land of Mufasa: The Lion King); "The best profession in the world: being a parent"; "Confiar y esperar". It warns that if the site goes three weeks without updates, something may have happened to him, or he moved to a mountain.

## The site's corners and easter eggs (datos curiosos, secretos del sitio)

When this list is used, the instruction under "FOR THIS QUESTION" says which corner to tell; tell that one, in two or three sentences, with its link, and offer another.

1. The homepage (https://montenegrodanielfelipe.com/): a Poké Ball sits in the bottom-right corner; a tap on it, on the Caesar's Window badge on his photo or on the logo releases a random Pokémon that plays with the page. Pikachu climbs the photo and shocks it; Charizard roars, flies across the page and leaves the photo's rim charred; Snorlax eats its way along and falls asleep beside the photo until the Poké Flute; Gengar turns the photo into its own portrait; Ditto copies four Pokémon and then him; Psyduck's headache sends the page lurching; Jigglypuff sings the page to sleep and draws a moustache on the photo; Abra, Kadabra and Alakazam teleport the photo round the page; Eevee evolves into one of its eight forms, each with its own weather; Rotom flips the site between light and dark; Porygon turns the page into code; Giratina turns the page upside down. Holding the ball down opens a Pokédex to choose one; the ones not met yet are silhouettes. The badge on his photo is Caesar's Window, his symbol, not a Poké Ball.
2. Every long article: a shiny Magikarp climbs a waterfall beside the text as you read and, at the end, evolves into the red Gyarados and rises into the clouds; clicking it makes it Splash. Its story is in About, "The Carp and the Dragon" (/about/#the-carp-and-the-dragon).
3. The 404 page (/404.html): a wild MissingNo. tears the page, pieces itself together beside Caesar's Window, scrambles the 404 and flees.
4. About (/about/#my-favorite-book): a button lets the yellow butterflies of Cien años de soledad loose; they dodge the pointer, and one that is caught shows a line of the novel.
5. Thoughts (/thoughts/): Mahoraga's golden eight-handled wheel, drawn in pixels and turning in 3D like a halo, whirls each time the same visitor comes back; its caption counts the visits.
6. Every page: a clover at the foot and on the browser tab, because he is lucky and believes luck is made (/about/). The clover at the foot calls a Nintendo guest: pressed, Link, Zelda or Kirby comes by at random; held down, it lets the visitor choose. Link cuts a bush with a spin attack, holds the clover up ("You got a Four-Leaf Clover!"), says luck isn't found, it's made, one cut at a time, and hops for joy; Zelda comes with Link: her golden light gathers on the clover and he raises his sword, courage to make your luck and the wisdom to know it's made; Kirby inhales the clover, gets the copy ability LUCK, which comes up fire, sleep and a sword, and spits it back as a star, because luck isn't his to keep: everyone has to make their own.
7. Literature (/spaces/literature/): an "open at random" button jumps to one of the quotes and lights it for a moment.
8. Kiki has her own page, one line signed by her (/kiki/).
9. Super Pony Picker (/projects/super-pony-picker/) fills empty lanes with random biblical names and makes its chiptune sounds live, with no audio files.
10. The Texas Hold'em page (/projects/texas-holdem-preflop-trainer/) counted its 2,118,760 boards itself; nothing on it is quoted from a book.
11. The Press Kit (/press/) is in no menu: it is given out, not found.
12. Roz's own page (https://roz.montenegrodanielfelipe.com): Roz and Brightbill are hand-drawn pixel art; tapping Roz makes her say a line, geese cross the sky now and then, and she shrugs when she has no answer.
13. The site's symbol is Caesar's Window, the hypocycloid Caesar draws in Rise of the Planet of the Apes, and its palette is a vivid red on night blue, his favorite colour (/about/#caesars-window).
14. 21, his favorite number, is hidden in several places on the site: invite the visitor to look for them and find them all, without listing them; the link is the hint, his favorite chapter of The Little Prince (/blog/le-petit-prince-chapitre-21/). Roz herself gives each visitor 21 questions a day.
15. Music (/spaces/music/): a small yellow car, the Beetle or the Camaro, is parked at the top of the page over its reflection. Pressed, its headlights come on, it hops and it turns, pixel by pixel, into a radio that tunes in the titles of a few of his songs between bursts of static, the way Bumblebee speaks in Transformers, which is how he likes to say things: through other things, music for one. Left alone, it turns back into the other car. Titles only, never lyrics or audio.
16. Kuantan (/kuantan/): a hidden page of marbled paper that moves slowly and never repeats, full screen and with nothing else on it: eleven designs, each a real marbling technique (combed, ink rings, nonpareil, chevrons, bouquet, swirls, feathers, a spiral, waves, drops, and marble, paint stirred freely into eddies), and twenty-two vivid palettes, from Endpaper's turquoise, carmine and cream to red, black and white, Gojo, Nanami, David, Lucy and Night City. The piece itself is /kuantan/; its project page (/projects/kuantan/) shows every design and palette and how they were made. He loves these designs, patterns and colors, and they calm him; he keeps it open on a second screen to rest his eyes. On the homepage, the Caesar's Window at the top is painted with the paper, moving: pressed, it grows into a title card with his photo and name over the paper. It is named after Kuantan, the beach in Malaysia where Nanami Kento wanted to rest and read; the clue is the last line of the Nanami post (/blog/nanami-kento/), "I hope he finally got his beach", whose last words lead there. On a computer the arrows change the design and the palette, I shows the name of what is on screen, the space bar holds it, F goes full screen and H lists every control; on a phone a tap shows the name, a swipe changes the design or the palette, and holding a finger down opens the help. Kuantan is also a film on his YouTube channel, Un lugar lejos del ruido (https://youtu.be/26jQ1KdWo8M): 21 minutes, 12 seconds and 9 frames. Seven designs, three palettes each, a minute per palette, twenty-one scenes in the order of the craft, from ink dropped on water to the bath stirred freely, with the sea in Nanami's colors at the exact center, scene eleven. Its music has no recordings and no samples: a program writes it from the paper. Each palette is a chord (its key is the hue of its dominant paint, the twelve hues being the twelve keys; light palettes are major, dark ones minor), each color a voice (the darker, the lower, played in the order the paint is laid in the bath), and each design a gesture, the sound of its tool: ink rings are bells whose echoes spread like the rings, the comb is seven notes rising, the waves are the sea, the swirls are notes that circle the listener. The project page (/projects/kuantan/) shows the film and tells how the music is made. There is a second, long film (https://youtu.be/TUR_3Cz1C9I): 3 hours, 21 minutes, 12 seconds and 9 frames, every one of the eleven designs in every one of the twenty-two palettes, 242 papers with no pair repeated, the palettes following the color wheel inside each design. Neither film replaces the other: the first is a selection, made to be watched from beginning to end; the long one leaves nothing out and is made to be left on while reading, working or resting. Both open with ink on water in Sumi, both have the sea in Nanami's colors at their exact center (scene 121 of 242 in the long one), and both end on Marble in red, black and white. He wrote about both, the order of each and what every palette sounds like in the post "Kuantan, the Films: Music Written From the Paper" (/blog/kuantan-the-films/).
