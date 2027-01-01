# Bildtafeln zum Morphenlexikon

Für die sieben Tafeln wurde das integrierte Bildwerkzeug Imagegen verwendet. Die Vorlage für die sechs Folgetafeln war die erste, mit demselben Werkzeug erstellte Tafel. Die WebP-Dateien liegen in [public/images/morphs](public/images/morphs) und werden beim Build für GitHub Pages nach [images/morphs](images/morphs) kopiert. Die Dateinamen und Positionen stehen in [morphImages.ts](src/data/morphImages.ts). Die Einträge sind zeilenweise von links nach rechts angeordnet. Die Website zeigt den gewünschten Ausschnitt je nach Auswahl.

Die Zeichnungen veranschaulichen beispielhafte Merkmale. Farben, Körpergröße und Schuppendetails sind schematisch. Besonders bei Handelsnamen können sich die Erscheinungsbilder überschneiden. Die Tafeln liefern keinen Nachweis für eine bestimmte Abstammung oder für das Vorkommen einer Mutation bei dieser Art.

## Verwendete Prompts

Jeder Prompt besteht aus dem gemeinsamen Teil und der jeweiligen Beschreibung. Für alle Tafeln außer der ersten wurde zusätzlich dieser Satz vorangestellt.

> The provided first comparison plate is a style, pose and grid-spacing reference. Create a companion plate matching its white background, size, grid, viewpoint and style exactly, replacing all six examples with the six described below. Keep all six snouts and tails within their cells and leave a small white gap around each animal.

### Gemeinsamer Teil

Use case: scientific-educational. Create ONE square zoological comparison plate of exactly SIX central bearded dragons (Pogona vitticeps), arranged as an invisible regular grid of TWO COLUMNS and THREE ROWS. Every row has exactly two separate specimens. All six centered at 25% or 75% of canvas width and 1/6, 1/2 or 5/6 of canvas height. Each fits fully in its own 3:2 space with white breathing room on every edge, no overlap. Pure uniform ivory-white untextured background. No text, numbers, labels, borders, boxes, separators or decoration. Beautiful meticulous natural history guide illustration, lifelike fine gouache and colored pencil, precise scales and markings, neutral daylight, minimal shadows. Same close elevated three-quarter view from above for each, facing left, huge broad triangular head with a visible eye at left, ear opening, relaxed beard, stocky flattened body and back with flanks clearly visible extending to right, short splayed legs, tapered tail curled neatly around near hind leg. Consistent scale. Natural reptile posture. No fantasy anatomy or chameleons. Each colour description is for a different specimen.

### [pigment.webp](public/images/morphs/pigment.webp)

Top left: normal wild-type, sandy brown with clear dark paired brown wavy patches across back and prominent spiny scales. Top right: Hypo, same natural pattern with vastly reduced black pigment, pale golden peach with light tan markings and clear ivory claws. Middle left: Translucent, patterned warm tan animal with a solid glossy black eye, subtle translucent bluish skin on side of belly. Middle right: Hypo Trans, light warm yellow-peach, soft orange markings, clear pale claws, all-black eye. Bottom left: Zero, entirely patternless uniform cool silver-grey with no spots or stripes, standard rough spiny scales. Bottom right: Witblits, entirely patternless warm sandy beige apricot, no spots or stripes, standard rough spiny scales.

### [scales.webp](public/images/morphs/scales.webp)

Focus on scalation, all in subdued golden ochre and brown with pale transverse saddle pattern, so the TEXTURE differences stand out. Top left: Italian Leatherback, back very fine flat scales, strong pointed side and beard spikes. Top right: Silkback, almost naked totally smooth soft skin with soft folds, no spikes or scales anywhere including cheeks, beard and sides, subtle muted pattern. Middle left: Recessive Leatherback, flattened small back scales and pointed side and beard spikes. Middle right: Microscale, extra fine pinprick scales with very small marginal spikes, tiny cheek spikes. Bottom left: Dunner with conspicuously rough multidirectional irregular raised pointed scales and scattered broken dark spots over back. Bottom right: Genetic Stripe, two obvious parallel pale ivory stripes running continuously down the brown back from neck to tail, one along either side of spine, regular spiny scales.

### [patterns.webp](public/images/morphs/patterns.webp)

Top left: Unbroken Lines, warm caramel brown with two crisp unbroken light cream longitudinal stripes from the neck down the back to tail running parallel on either side of spine. Top right: Wero, uniform warm porcelain off-white body with slightly darker warm grey near tail, completely patternless, dark eyes. Middle left: Paradox, random striking irregular isolated splashes of blue-grey pigment scattered asymmetrically on pale cream and tangerine body. Middle right: Tiger, very strong dark brown tiger-like transverse bars crossing the golden tan back from flanks. Bottom left: Blue Bar, distinct blue-grey crossbars along flanks of a warm orange-gold patterned animal. Bottom right: Pied as an illustrative colour concept, large irregular areas of plain ivory white skin sharply separated from patches of patterned chestnut brown.

### [red.webp](public/images/morphs/red.webp)

Six examples from the red and orange spectrum, natural subtle variations in pattern and hue, no flat candy colours. Top left: Red Monster, intense deep dark crimson across the entire animal with dark maroon patterned markings. Top right: Red, medium rusty red on head and sides with visible tan and brown saddle pattern on back. Middle left: Blood Red, dark wine-red with rich burgundy mottling. Middle right: High Red, bright vermilion red all over, lighter red saddles. Bottom left: Sandfire, ochre sand base with flame orange head and rusty red side markings. Bottom right: Orange, vibrant true orange, pale cream-orange markings.

### [gold.webp](public/images/morphs/gold.webp)

Six natural variations of yellow-orange colour. Top left: Citrus, deep vivid golden lemon-yellow with soft yellow ochre patterned back. Top right: Yellow/Citrus, soft butter yellow with light tan patterned back. Middle left: Sunburst, bright orange head fading to radiant yellow back with warm orange crossbars. Middle right: Tangerine, saturated tangerine orange and peach with slightly deeper orange bars. Bottom left: Lemon, pale lemon-yellow with very subtle pale golden markings. Bottom right: Coral, soft warm salmon pink and apricot patterned markings.

### [tones.webp](public/images/morphs/tones.webp)

Top left: Blue, a natural sandy beige patterned bearded dragon with just a few subtle slate blue-grey patches on the sides. Top right: Purple/Blue, sandy tan with muted lavender-grey and blue-grey accents amongst natural brown saddle patterns. No vivid blue. Middle left: Brown/Tan/Sand, sandy brown wild type with contrasting dark brown paired markings. Middle right: Tan, light fawn with subtle tan patterned markings. Bottom left: High Pink, soft blush pink and peach with light tan and rose pattern. Bottom right: Rainbow, natural warm yellow, orange, rusty red, cream and slate-grey side markings on one animal, no unnatural colours or literal rainbow.

### [pale.webp](public/images/morphs/pale.webp)

Pale colour terms and a size line, all with normal clearly visible bearded dragon spiny scales. Top left: White, paper-white skin with very subtle cool pale gray shadow and dark eye, patternless. Top right: Snow, pale ivory white with very faint cream coloured pattern and brown eye. Middle left: Leucistic as illustrative concept, very pale cream white animal with a dark eye, no pattern. Middle right: Silverback, grey silver with a faint darker gray ghost pattern near sides and tail. Bottom left: German Giant, sturdy adult normal brown sandy coloration with darker chevrons, robust healthy broad body, normal proportions. Bottom right: illustrative albinism concept, pale buttery cream body with light ochre pattern, no dark pigment and soft pinkish ruby iris.
