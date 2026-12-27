# Prompts pour générer les photos du site

Le site public affiche une image à 49 emplacements. Tant qu'un fichier manque, un motif aux couleurs
de la charte le remplace : vous pouvez donc ajouter les photos une par une.

## Mode d'emploi

1. Copiez un prompt ci-dessous dans votre générateur d'images (Midjourney, ChatGPT, Firefly, Flux…).
   Les prompts sont en anglais : c'est la langue que ces outils comprennent le mieux.
2. Enregistrez l'image **sous le nom indiqué**, en `.jpg` (ou `.webp`, `.png`), dans le dossier indiqué.
3. Rechargez la page : la photo apparaît, sans autre réglage. Sur le site en production, redémarrez
   l'application si elle n'apparaît pas.
4. Pour remplacer une image, déposez la nouvelle sous le même nom : elle est prise en compte au
   rechargement suivant.

| Emplacement | Dossier | Format à demander | Taille minimale |
|---|---|---|---|
| Cartes professions et thématiques (photos) | `public/images/professions/`, `public/images/thematiques/` | vertical 4:5 | 800 × 1000 px |
| Cartes recherches et projets (papier découpé) | `public/images/recherches/` | vertical 4:5 | 800 × 1000 px |
| Illustrations de la page « Comprendre les enjeux » (papier découpé) | `public/images/pages/` | carré 1:1 (introduction : vertical 4:5) | 1000 × 1000 px |
| Grande photo de l'accueil | `public/images/pages/` | horizontal 16:9 | 2400 × 1350 px |
| Photos rondes | `public/images/pages/` | carré 1:1 | 1000 × 1000 px |

L'image d'une profession, d'une thématique ou d'un travail de recherche sert deux fois : sur sa carte,
et en rond en haut de sa fiche. Le site redimensionne et compresse les images lui-même, inutile de les optimiser avant.

Pour une profession, une thématique ou un travail de recherche créé plus tard dans l'administration, le nom
du fichier est son identifiant (le dernier segment de son adresse) :
`/professions/dentistes` → `public/images/professions/dentistes.jpg`.

## Pour une série homogène

- Générez toutes les images avec le même outil, à la suite. Si l'outil accepte une image de référence
  de style (`--sref` dans Midjourney), réutilisez la première image réussie pour les suivantes.
- Chaque prompt se termine par le même bloc de style. Il y en a deux : rendu photo documentaire pour les
  professions, les thématiques et les pages ; papier découpé pour les recherches et projets. Ne le
  modifiez pas d'une image à l'autre au sein d'une même série.
- Vérifiez avant de garder une image : mains et doigts, badges ou écrans avec du faux texte, matériel
  médical incohérent, tenues peu crédibles pour un hôpital français.
- Ces images montrent des personnes qui n'existent pas. Une mention du type « Images d'illustration
  générées par IA » dans le pied de page est recommandée.

## Cadrage imposé par le site

- **Cartes** : le tiers inférieur de l'image est recouvert par le bloc de texte, et une étiquette jaune
  occupe le coin supérieur gauche. Le sujet doit donc être en haut et au centre.
- **Cartes recherches** : comme elles servent aussi en rond, le motif doit rester compact, centré, un peu
  au-dessus du milieu.
- **Photos rondes** : l'image est découpée en cercle. Le sujet doit être centré, rien d'important dans les coins.
- **Accueil** : la moitié gauche est recouverte d'un voile marine et du titre. Les personnes doivent être à droite.

Ces consignes sont déjà écrites dans chaque prompt.

## Professions

Dossier : `public/images/professions/`

### Aides-soignants

Fichier : `aides-soignants.jpg`

```text
A healthcare assistant, a woman in her forties, helps an elderly patient stand up from an armchair in a bright hospital room, knees bent and back straight, attentive and warm expression. The patient is seen from behind. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Infirmiers

Fichier : `infirmiers.jpg`

```text
A male nurse in his thirties prepares an intravenous drip at a care trolley in a hospital corridor, concentrated, sleeves short, hands precise. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Médecins

Fichier : `medecins.jpg`

```text
A female hospital doctor in her fifties, white coat over plain clothes, stands in a ward corridor reading a patient file on a tablet, thoughtful and slightly tired but composed. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### ASH & personnels employés

Fichier : `ash-employes.jpg`

```text
A hospital service agent, a woman in her fifties in a pale tunic, disinfects a bed rail beside her cleaning trolley in an empty patient room, careful gestures, quiet dignity. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Sages-femmes

Fichier : `sages-femmes.jpg`

```text
A midwife in her thirties in a maternity ward leans over a hospital cot and adjusts the blanket of a newborn, of whom only a small hand is visible, gentle and focused expression. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Métiers de la rééducation

Fichier : `reeducation.jpg`

```text
A physiotherapist, a man in his forties in a polo shirt, guides the arm movement of a patient in a rehabilitation room with parallel bars, encouraging look. The patient is seen from behind. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Professions médico-techniques

Fichier : `medico-techniques.jpg`

```text
A radiographer, a woman in her thirties, stands at the control console of a CT scanner room and looks through the glass towards the machine, calm and precise. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Pharmaciens

Fichier : `pharmaciens.jpg`

```text
A hospital pharmacist, a man in his forties in a white coat, checks plain medicine boxes on the shelves of a hospital pharmacy, holding a clipboard, meticulous. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

## Thématiques

Dossier : `public/images/thematiques/`

Plusieurs sujets sont sensibles (violences, addictions, cancer, épuisement). Les prompts les évoquent sans les montrer : gardez cette retenue si vous les adaptez.

### Santé mentale & RPS

Fichier : `sante-mentale-rps.jpg`

```text
A nurse sits alone in a hospital staff break room holding a cup with both hands and looks out of the window, a quiet moment of fatigue and reflection, neither dramatic nor desperate. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### TMS & santé physique

Fichier : `tms-sante-physique.jpg`

```text
Two caregivers move a patient from bed to wheelchair with a mobile patient lift, focus on their posture, bent knees and coordinated hands. The patient's face is out of frame. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Violences & sécurité

Fichier : `violences-securite.jpg`

```text
At an emergency department reception desk, a nurse stands calm with open hands, speaking to a visitor who is only a blurred silhouette in the foreground. Tense atmosphere, no physical contact, no aggression shown. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Sommeil & récupération

Fichier : `sommeil-recuperation.jpg`

```text
Night shift: a nurse walks down a dimly lit hospital corridor, cool blue night lighting, the first light of dawn in a window at the end of the corridor, a sense of tiredness and silence. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Addictions & accès aux soins

Fichier : `addictions.jpg`

```text
A clinician's hand turns the key of a locked medicine cabinet in a hospital ward; behind, out of focus, the clinician looks away, pensive. Subdued, respectful mood. No pills in hand, no consumption shown. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Grossesse & santé reproductive

Fichier : `grossesse-sante-reproductive.jpg`

```text
A visibly pregnant nurse works standing at a ward station, one hand resting on her lower back, a slight smile, colleagues blurred behind her. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Cancer & expositions

Fichier : `cancer-expositions.jpg`

```text
A radiographer wearing a lead protection apron stands next to a mammography machine in a clean, softly lit screening room, reassuring and professional. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Vieillissement & maintien en emploi

Fichier : `vieillissement-maintien-emploi.jpg`

```text
A senior nurse around sixty with grey hair shows a gesture to a young colleague at a ward station, an exchange of experience, both smiling slightly. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Présentéisme & organisation

Fichier : `presenteisme-organisation.jpg`

```text
Morning handover: a small care team stands around a table in front of a planning board with coloured magnets and no readable writing; one nurse rubs her neck, visibly unwell but present. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Expositions professionnelles & exposome

Fichier : `exposome.jpg`

```text
A laboratory technician in gloves, protective glasses and a lab coat handles sample tubes under a fume hood, concentrated, protective equipment clearly visible. Vertical 4:5 composition. The person's head and upper body sit in the upper-centre of the frame; the bottom third shows only hands, uniform or softly blurred surroundings (a text panel will cover it). Leave some empty space in the top-left corner. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

## Recherches & projets

Dossier : `public/images/recherches/`

Une image par travail référencé, dans un style différent du reste du site : des scènes symboliques en papier découpé, sans photo de soignants. Sans image, la carte affiche un aplat de couleur avec le numéro de référence.

Pour une série homogène, générez les 14 à la suite avec le même outil ; si une image sort en dessin à plat sans relief, ajoutez « real paper craft, visible paper edges and shadows » au début du prompt.

### SOIGNANCES — cohorte des soignants

Fichier : `soignances.jpg`

```text
A cohort: many small identical paper figures with round heads and no faces, arranged in neat rows like a crowd, a few of them in yellow among the navy and turquoise ones, and a thin paper line running above them like a timeline. Vertical 4:5 composition. The main motif is compact and centred horizontally, sitting slightly above the middle of the frame, with generous margins around it (the image is also cropped into a circle). The bottom third contains only background paper layers (a text panel will cover it). Keep the top-left corner empty. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### SANSAS — étude qualitative

Fichier : `sansas.jpg`

```text
Two large overlapping paper speech bubbles, one navy and one turquoise, facing each other; inside one of them a small yellow paper heart. Vertical 4:5 composition. The main motif is compact and centred horizontally, sitting slightly above the middle of the frame, with generous margins around it (the image is also cropped into a circle). The bottom third contains only background paper layers (a text panel will cover it). Keep the top-left corner empty. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### SOPS — santé bucco-dentaire

Fichier : `sops.jpg`

```text
A large white paper tooth with a turquoise toothbrush leaning against it, and a navy paper stethoscope looped around the tooth. Vertical 4:5 composition. The main motif is compact and centred horizontally, sitting slightly above the middle of the frame, with generous margins around it (the image is also cropped into a circle). The bottom third contains only background paper layers (a text panel will cover it). Keep the top-left corner empty. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### TRAILSS — trajectoires des infirmières

Fichier : `trailss.jpg`

```text
A winding yellow paper path that forks in two: one branch leads to a small paper house, the other to a paper hospital building; a small nurse's bag stands at the fork. Vertical 4:5 composition. The main motif is compact and centred horizontally, sitting slightly above the middle of the frame, with generous margins around it (the image is also cropped into a circle). The bottom third contains only background paper layers (a text panel will cover it). Keep the top-left corner empty. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### Projet TMS (EVREST)

Fichier : `tms-evrest.jpg`

```text
A stylised spine made of stacked rounded paper vertebrae with a shoulder joint, in white and navy, with three small yellow paper circles marking the points of strain. Vertical 4:5 composition. The main motif is compact and centred horizontally, sitting slightly above the middle of the frame, with generous margins around it (the image is also cropped into a circle). The bottom third contains only background paper layers (a text panel will cover it). Keep the top-left corner empty. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### WOCAPREG — grossesse et travail

Fichier : `wocapreg.jpg`

```text
The faceless side silhouette of a pregnant woman cut out of navy paper, a turquoise stethoscope around her neck, and a simple paper clock without numbers behind her. Vertical 4:5 composition. The main motif is compact and centred horizontally, sitting slightly above the middle of the frame, with generous margins around it (the image is also cropped into a circle). The bottom third contains only background paper layers (a text panel will cover it). Keep the top-left corner empty. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### CAPESSA — cancers et dépistage

Fichier : `capessa.jpg`

```text
A large paper magnifying glass held over a cluster of small paper circles in turquoise and pale blue, one single circle in yellow under the lens. Vertical 4:5 composition. The main motif is compact and centred horizontally, sitting slightly above the middle of the frame, with generous margins around it (the image is also cropped into a circle). The bottom third contains only background paper layers (a text panel will cover it). Keep the top-left corner empty. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### « Soignants oubliés »

Fichier : `soignants-oublies.jpg`

```text
A yellow paper spotlight beam falling on the tools of the hospital's unseen workers, all cut out of paper: a cleaning trolley, a meal tray, a laundry cart and an empty bed, with the outline of a hospital building behind. Vertical 4:5 composition. The main motif is compact and centred horizontally, sitting slightly above the middle of the frame, with generous margins around it (the image is also cropped into a circle). The bottom third contains only background paper layers (a text panel will cover it). Keep the top-left corner empty. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### Vieillissement en santé

Fichier : `vieillissement.jpg`

```text
A sturdy paper tree with layered foliage in turquoise and navy and a few yellow leaves, next to a cut log showing its growth rings. Vertical 4:5 composition. The main motif is compact and centred horizontally, sitting slightly above the middle of the frame, with generous margins around it (the image is also cropped into a circle). The bottom third contains only background paper layers (a text panel will cover it). Keep the top-left corner empty. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### VALORIS — coût de la mauvaise santé

Fichier : `valoris.jpg`

```text
A paper balance scale: on one pan a yellow paper heart, on the other a stack of paper coins, the scale tilting slightly towards the heart. Vertical 4:5 composition. The main motif is compact and centred horizontally, sitting slightly above the middle of the frame, with generous margins around it (the image is also cropped into a circle). The bottom third contains only background paper layers (a text panel will cover it). Keep the top-left corner empty. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### Santé des femmes professionnelles de santé

Fichier : `sante-femmes.jpg`

```text
Three overlapping faceless profiles of women cut out of navy, turquoise and yellow paper, looking in the same direction, with a small paper heart crossed by a pulse line beside them. Vertical 4:5 composition. The main motif is compact and centred horizontally, sitting slightly above the middle of the frame, with generous margins around it (the image is also cropped into a circle). The bottom third contains only background paper layers (a text panel will cover it). Keep the top-left corner empty. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### 3e colloque Fondation MNH

Fichier : `colloque-mnh.jpg`

```text
A paper lectern with a microphone in front of a large blank paper screen, and three rows of small paper chairs seen from behind; two small empty speech bubbles float above. Vertical 4:5 composition. The main motif is compact and centred horizontally, sitting slightly above the middle of the frame, with generous margins around it (the image is also cropped into a circle). The bottom third contains only background paper layers (a text panel will cover it). Keep the top-left corner empty. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### DIU Soigner les Soignants

Fichier : `diu-soigner-les-soignants.jpg`

```text
A paper graduation cap resting on a stack of three paper books in navy, turquoise and yellow, with a stethoscope draped over the books. Vertical 4:5 composition. The main motif is compact and centred horizontally, sitting slightly above the middle of the frame, with generous margins around it (the image is also cropped into a circle). The bottom third contains only background paper layers (a text panel will cover it). Keep the top-left corner empty. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### Addictions chez les professionnels de santé

Fichier : `addictions-ps.jpg`

```text
A tangled knot of navy paper ribbon that gradually unravels into one smooth yellow line, which ends in an open paper hand. Gentle, hopeful and respectful; no substances shown. Vertical 4:5 composition. The main motif is compact and centred horizontally, sitting slightly above the middle of the frame, with generous margins around it (the image is also cropped into a circle). The bottom third contains only background paper layers (a text panel will cover it). Keep the top-left corner empty. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

## Page « Comprendre les enjeux » — illustrations en papier découpé

Dossier : `public/images/pages/`

Chaque bloc de la page a son illustration. **Ces 11 images sont facultatives** : en attendant, la page réutilise l'illustration d'un travail de recherche proche du sujet (indiquée sous chaque titre). Dès qu'un fichier ci-dessous est déposé, il la remplace.

Les six fichiers `exposition-1` à `exposition-6` suivent l'ordre des blocs de la section « Une santé façonnée par des expositions multiples ».

### Introduction

Fichier : `comprendre-intro.jpg` — en attendant : `recherches/soignances.jpg`

```text
A faceless paper caregiver figure standing at the centre, with five small paper symbols orbiting around it on a thin circular line: a clock, a crescent moon, a weight, a speech bubble and a small lightning bolt. Vertical 4:5 composition. The main motif is compact and centred, with generous margins all around; nothing important near the edges. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### Un enjeu humain

Fichier : `enjeu-humain.jpg` — en attendant : `recherches/sante-femmes.jpg`

```text
Two open paper hands holding a large paper heart crossed by a pulse line, a small paper plaster stuck on the heart. Square 1:1 composition. The main motif is compact and centred, with generous margins all around; nothing important near the edges. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### Un enjeu organisationnel

Fichier : `enjeu-organisationnel.jpg` — en attendant : `recherches/valoris.jpg`

```text
A paper staffing board made of a grid of small coloured paper squares, several squares missing and leaving empty holes, with a paper clock overlapping one corner of the board. Square 1:1 composition. The main motif is compact and centred, with generous margins all around; nothing important near the edges. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### Un enjeu pour le système de soins

Fichier : `enjeu-systeme.jpg` — en attendant : `recherches/vieillissement.jpg`

```text
Three interlocking paper gears of different sizes, the largest one carrying the paper silhouette of a hospital building, the smallest one carrying a small heart. Square 1:1 composition. The main motif is compact and centred, with generous margins all around; nothing important near the edges. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### Des contraintes physiques importantes

Fichier : `exposition-1.jpg` — en attendant : `recherches/tms-evrest.jpg`

```text
A faceless paper figure bending forward to lift a heavy paper box, with a curved yellow paper arrow following the line of its back. Square 1:1 composition. The main motif is compact and centred, with generous margins all around; nothing important near the edges. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### L'organisation du travail comme déterminant de santé

Fichier : `exposition-2.jpg` — en attendant : `recherches/trailss.jpg`

```text
A large paper clock without numbers whose face is half a yellow sun and half a navy crescent moon, with a strip of seven small paper squares below it. Square 1:1 composition. The main motif is compact and centred, with generous margins all around; nothing important near the edges. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### Des risques psychosociaux étroitement liés au travail

Fichier : `exposition-3.jpg` — en attendant : `recherches/sansas.jpg`

```text
A faceless paper head in profile; inside the head, a small paper storm cloud with a lightning bolt, and a small yellow sun peeking from behind the cloud. Square 1:1 composition. The main motif is compact and centred, with generous margins all around; nothing important near the edges. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### Les conduites addictives

Fichier : `exposition-4.jpg` — en attendant : `recherches/addictions-ps.jpg`

```text
A paper medicine cabinet with one door slightly ajar and a small key hanging from its lock. Subdued and respectful; no pills, no substances shown. Square 1:1 composition. The main motif is compact and centred, with generous margins all around; nothing important near the edges. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### Prendre soin de soi peut devenir plus difficile

Fichier : `exposition-5.jpg` — en attendant : `recherches/sops.jpg`

```text
A paper stethoscope whose tube curls round so that it listens to its own small paper heart, next to an empty paper chair. Square 1:1 composition. The main motif is compact and centred, with generous margins all around; nothing important near the edges. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### Des effets qui s'inscrivent dans le parcours de vie

Fichier : `exposition-6.jpg` — en attendant : `recherches/wocapreg.jpg`

```text
A curved paper path seen from above with four small paper symbols placed along it: a seedling, a cradle, a ribbon and a mature tree. Square 1:1 composition. The main motif is compact and centred, with generous margins all around; nothing important near the edges. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

### Des résultats à interpréter avec prudence

Fichier : `prudence.jpg` — en attendant : `recherches/capessa.jpg`

```text
A paper bar chart with three bars of different heights, each topped with a thin paper bracket showing its margin of uncertainty, and a small paper pencil lying beside it. Square 1:1 composition. The main motif is compact and centred, with generous margins all around; nothing important near the edges. Handcrafted paper-cut illustration made of layered cut paper, soft natural shadows between the layers giving a slight relief, matte lightly textured paper, photographed straight-on under soft even studio light. Limited palette: deep navy blue, soft turquoise, warm yellow, pale blue and off-white, nothing else. Simple rounded shapes, symbolic and minimal, clean and airy, warm and artisanal feel. The background is plain coloured paper with two or three large overlapping paper arcs. No photograph of people, no realistic faces, no text, no letters, no numbers, no logos, no watermark.
```

## Pages

Dossier : `public/images/pages/`

### Accueil — grande photo du haut de page

Fichier : `accueil.jpg`

```text
Four hospital professionals of different roles and ages (a nurse, a healthcare assistant, a doctor, a service agent) walk together and talk in a bright hospital corridor, relaxed and complicit. Wide 16:9 composition. All people are in the right half of the frame. The left half is calm, darker and almost empty (plain wall, corridor depth, soft shadow) because a title will be printed over it. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Accueil — bloc « La démarche » (photo ronde)

Fichier : `demarche.jpg`

```text
A researcher and a nurse sit side by side at a table and discuss printed charts with no readable text, the researcher pointing at a graph, the nurse listening: research meeting practice. Square 1:1 composition, main subject centred with generous margin all around (the image will be cropped into a circle), nothing important in the corners. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Page « Professions » (photo ronde)

Fichier : `professions.jpg`

```text
An informal group portrait of six hospital workers of different roles, ages and origins standing close together in a hospital hall, natural smiles. Square 1:1 composition, main subject centred with generous margin all around (the image will be cropped into a circle), nothing important in the corners. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Page « Thématiques » (photo ronde)

Fichier : `thematiques.jpg`

```text
Close-up of a caregiver's hand resting on the shoulder of a colleague in uniform, a gesture of support, faces out of frame. Square 1:1 composition, main subject centred with generous margin all around (the image will be cropped into a circle), nothing important in the corners. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Page « Comprendre les enjeux » (photo ronde)

Fichier : `comprendre.jpg`

```text
A hospital care team in a morning handover meeting around a table, seen slightly from above, attentive faces, notebooks closed on the table. Square 1:1 composition, main subject centred with generous margin all around (the image will be cropped into a circle), nothing important in the corners. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```

### Page « Recherches & projets » (photo ronde)

Fichier : `recherches.jpg`

```text
A woman researcher in her forties works at a desk with a laptop, notebooks and a stack of scientific journals in a university office, a hospital building visible through the window behind her. Square 1:1 composition, main subject centred with generous margin all around (the image will be cropped into a circle), nothing important in the corners. Documentary editorial photograph, full-frame camera, 50mm lens, f/2.8, natural window light, soft shadows, true-to-life skin tones, candid unposed moment, contemporary French public hospital, realistic uniforms (white or pale tunic and trousers, no American-style scrubs caps), muted colour palette with deep navy blue, soft turquoise and one small warm yellow accent, shallow depth of field, photorealistic, high detail. No text, no letters, no logos, no watermark, no brand names, no blood, patients never recognisable.
```
