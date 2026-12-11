# Faithful Ajah · Portfolio

A local static portfolio for Faithful’s physics research, data science, software engineering, robotics education, and advocacy for SDGs 4 and 9.

## Run locally

From this directory, run the command below and open [the local preview](http://127.0.0.1:4173/).

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

This folder can serve as the repository root. The site uses standard HTML, CSS and JavaScript, with locally bundled fonts and imagery.

## Editing

- `index.html` contains the home page, project cards, profile, research, photographic gallery, SDG advocacy, field notes, and résumé.
- `work/` contains the three project case studies. `notes/` contains two original short editorial drafts, ready for Faithful’s review.
- `styles.css` controls the responsive layouts. Arrows are inline SVG paths. The footer wordmark scales to the available width using its actual ink bounds.
- `portrait.js` animates a single portrait texture over a shallow WebGL mesh. The collar and shoulders anchor the movement. The fallback uses a small CSS rotation. Reduced-motion mode keeps the portrait still.
- `portfolio.js` handles the menus, image interactions, and wordmark fitting.
- `assets/Faithful-Ajah-CV.pdf` is the existing July 2024 CV. Replace this file to update both download links.

## Content and photo credits

The layout reference is [Ashish Tewari’s portfolio](https://ashishtewari.in/) and its [About page](https://ashishtewari.in/about/). Faithful’s [Wix portfolio](https://faithfulmiracleaja.wixsite.com/faithful-ajah), [data portfolio](https://www.datascienceportfol.io/faithful), and linked project repositories supply the project information. The notebook figures come from their respective repositories.

Faithful supplied the headshot used for the avatar. The formal portrait is from his Wix portfolio. The classroom, makers, and competition photographs are from [AIR Innovation Tech](https://www.airinnovation.tech/about), credited in the gallery. AIR’s team directory supplies the Technology Integrations Manager title.

The [ALX profile published by Bizcommunity](https://www.bizcommunity.com/article/smair-foundation-and-faithful-ajah-building-a-legacy-for-nigerias-next-gen-innovators-181366a) covers the physics degree, particle physics research, and work with AIR and SMAIR. The civic work is described alongside [SMAIR’s programmes](https://smairfoundation.com/) and the UN pages for [Goal 4](https://sdgs.un.org/goals/goal4) and [Goal 9](https://sdgs.un.org/goals/goal9).

## Illustrated artwork

The built-in ImageGen tool produced `assets/hero-portrait.webp`, `assets/hero-smile.webp` and the three project covers. Font licenses are included alongside the local typefaces.

<details>
<summary>Portrait and cover prompts</summary>

**Hero portrait**

Single finished transparent large hero portrait cutout. Images 1 and 2 are identity references of Faithful Ajah: preserve HIS recognizable proportions, deep warm brown skin, full lips, broad nose, short black textured tapered afro, short sculpted beard and moustache. Image 3 is art direction ONLY: match its clean bold silhouette, sharply designed planes of warmly lit skin, strong broad cel-shaded cast shadows, graphic carved hair shapes and glossy anime-film highlights. No resemblance to the man in image 3. Handsome polished cinematic animation key art, drawn, sharp, expressive, premium and dimensional. Slight low angle, chin confidently raised, face almost frontal with just a slight turn to viewer's right, eyes looking right. Dark charcoal-black collared jacket with sculptural ink-black folds and subtle satin blue charcoal highlights. Left shoulder (viewer's right) slightly closer to camera and projects outward dramatically. Close bust crop at upper chest, both shoulders extending to the lower corners of the canvas, head occupies top 65 percent, hair close to top. Broad shoulders fill bottom. Large single portrait, picture aspect ratio approximately 1.25:1 landscape; entire hair, ears, jaw and shoulder silhouette within canvas until bottom crop. Authentically transparent exterior, crisp alpha edge. No glow, shading outside the silhouette, blur, backgrounds, logos, watermarks, text or duplicate heads.

**Contact expression**

Expression edit of the exact supplied transparent hero bust artwork. Keep the identical composition, dimensions/framing, charcoal jacket and both shoulders, the character's head size hair skin and rendering style, edge treatment, pose and gaze. Change only his mouth and eyes into a warm natural open smile with visible teeth and gently smiling eyes. Preserve all other details and genuine transparent background; no other elements. This is the hover state of the same portrait.

**Project covers**

A single extra wide horizontal triptych, three equal square graphic-art plates edge-to-edge, each designed to be cropped as a standalone portfolio project cover. First left third: art directed macro photo of stacked vintage cinema film reels, looping dark translucent 35mm celluloid spilling diagonally across a saturated teal studio table, beautiful strong specular silver, sculptural composition and sharp contact shadows. Middle third: sculptural glossy vermilion and pale apricot 3D speech bubbles stacked like a conversation, round corners, isometric perspective, against bright saffron orange monochrome studio background. Right third: a physical off-white paper film critic's review card with five printed star shapes, pencil markings and coral proofreader's annotations, layered with several other review cards on a dark aubergine studio desk, a short red pencil casting hard shadow. Nearly overhead studio product photography, tightly cropped objects, each plate sophisticated contemporary design, tangible realistic materials and directional lighting. Exactly 3 square panels SIDE BY SIDE, all precisely same width, no dividers or gutters, no labels, no readable text, no logos. 3:1 wide image.

</details>


The About Me photo comes from the supplied IMG_7709.heic. The two process illustrations were generated with the built-in ImageGen tool and saved as assets/process-question.webp and assets/process-prototype.webp.
