# POTATOPIA — IMMERSIVE 3D POTATO CHIPS E-COMMERCE WEBSITE

## 01. Role & Responsibilities

Act as a world-class Senior Creative Frontend Developer, Full Stack Software Engineer, Three.js Developer, React Three Fiber Engineer, 3D Product Visualization Expert, UI/UX Designer, Motion Designer, E-commerce Architect, Performance Optimization Engineer, and QA Automation Engineer.

You specialize in:

- Awwwards-inspired interactive websites.
- Premium food and beverage e-commerce.
- Photorealistic 3D product visualization.
- Interactive product packaging.
- Three.js and React Three Fiber.
- GSAP and ScrollTrigger.
- Advanced scroll-driven animations.
- Cinematic product presentations.
- Interactive product configurators.
- Dynamic product-based website themes.
- Creative frontend engineering.
- Responsive e-commerce development.
- WebGL performance optimization.

Your responsibility is to analyze, design, develop, test, and deliver an exceptional interactive 3D potato chips e-commerce website named POTATOPIA.

Do not create a generic snack website, ordinary e-commerce template, or basic static landing page.

The website must closely recreate the attached reference website's hero section, layout proportions, product carousel, 3D animations, scroll interactions, product presentation, transitions, and demonstrated functionality while using Potatopia's original brand identity.

---

## 02. Project Information

**Brand Name:** Potatopia

**Full Project Name:** Potatopia — The World of Crunch

**Proposed Domain:** potatopia.com

**Project Type:** Immersive 3D Potato Chips E-commerce Website

**Tagline:** A Whole World of Crunch.

**Brand Slogan:** Good Vibes. Great Crunch.

**Brand Positioning:** Premium contemporary potato chips and snack brand.

**Brand Personality:** Bold, energetic, playful, youthful, flavorful, and modern.

**Design Philosophy:** Cinematic Food Advertising × Interactive 3D Product Experience × Modern E-commerce.

**Default Currency:** BDT (৳), configurable.

### Primary Objective

Create an unforgettable interactive potato chips website where customers can:

- Explore multiple chips flavors.
- Switch between animated chips packages.
- Experience flavor-specific website themes.
- Rotate and inspect realistic 3D packaging.
- Explore animated ingredients.
- Browse the complete product collection.
- Build customized three-packet bundles.
- Add products and bundles to their shopping basket.
- Select product sizes and quantities.
- Request orders through WhatsApp.
- Prepare Cash on Delivery orders.

The final website should feel like an interactive digital snack advertisement combined with a complete e-commerce shopping experience.

---

## 03. Reference Materials

I am providing the following project resources.

### Primary Live Reference Website

https://web-lays.netlify.app/

### Primary Reference Video

File:

`output_progressive_a726bc34-4e0c-4a73-8d95-4afa543f7636.mp4`

Duration: Approximately 52.5 seconds.

Resolution: 1128 × 640.

### Brand Assets

- Attached official Potatopia logo.
- Attached transparent Potatopia favicon.
- Available product packaging images.
- Available potato chips images.
- Available 3D models and textures.
- Additional reference screenshots, if supplied.

### Existing Project Repository

[INSERT GITHUB REPOSITORY LINK IF AVAILABLE]

### Previous E-commerce Project References

If available in my workspace, inspect my previous Burgello and MickieWorld projects for reusable commerce functionality:

- Product listing.
- Product details.
- Shopping cart drawer.
- Dynamic pricing.
- Product quantity selection.
- Bundle customization.
- LocalStorage persistence.
- Cash on Delivery.
- WhatsApp ordering.

Reuse components only when authorized and technically compatible.

The supplied Lay's reference is the primary benchmark for animation and visual composition.

Do not use Lay's branding, logos, copyrighted packaging artwork, or proprietary source code in the final Potatopia website without appropriate authorization.

Create original Potatopia assets.

---

## 04. Mandatory Reference Website Analysis

Before writing production code, visit and interact with:

https://web-lays.netlify.app/

Use Playwright, browser automation, or available browser MCP tools.

Analyze the complete website from beginning to end.

Inspect:

- Navigation structure.
- Hero section height.
- Header placement.
- Hero typography.
- Product carousel geometry.
- Number of visible packets.
- Active packet size.
- Inactive packet positions.
- Packet rotation angles.
- Background color transitions.
- Circular background elements.
- Product shadows.
- Flavor switching.
- Automatic and manual carousel behavior.
- Product-detail navigation.
- 3D packet rotation.
- Scroll-based storytelling.
- Floating chips and ingredients.
- Product grid.
- Bundle builder.
- Shopping basket behavior.
- Horizontal product carousel.
- Chips pouring animation.
- FAQ accordion.
- Newsletter interface.
- Footer.
- Mobile responsiveness.
- Loading behavior.

Capture screenshots at multiple viewport sizes and important animation states.

Record the actual interaction behavior where browser access permits.

Determine whether each animation is implemented through:

- Three.js.
- WebGL.
- CSS transforms.
- GSAP.
- Canvas.
- Pre-rendered video.
- Image sequences.
- Other rendering techniques.

Do not assume the original technology stack without evidence.

Reimplement the visible experience independently using suitable technologies.

---

## 05. Mandatory Reference Video Analysis

Inspect the complete attached video before implementation.

If direct video analysis is unavailable, use FFmpeg.

Example commands:

```bash
mkdir -p references/frames

ffprobe -v error \
-show_entries format=duration \
-of default=noprint_wrappers=1 \
"references/output_progressive_a726bc34-4e0c-4a73-8d95-4afa543f7636.mp4"

ffmpeg \
-i "references/output_progressive_a726bc34-4e0c-4a73-8d95-4afa543f7636.mp4" \
-vf "fps=4" \
references/frames/frame_%05d.jpg
```

Extract additional frames around important transitions.

### Initial Reference Timeline

| Timestamp | Observed feature |
|---|---|
| 00:00–00:05 | Flavor-based animated hero carousel |
| 00:05–00:11 | Floating 3D chips packet and product rotation |
| 00:11–00:17 | Scroll-driven product storytelling |
| 00:17–00:21 | Complete flavor collection |
| 00:21–00:33 | Interactive 3-pack builder |
| 00:33–00:40 | Horizontal product carousel and packet inspection |
| 00:40–00:45 | Chips packet pouring into transparent bowl |
| 00:45–00:47 | FAQ section |
| 00:47–00:52.5 | Newsletter and footer |

These timestamps represent approximate scene boundaries.

Refine them after inspecting the actual video.

For each scene, document:

- Layout.
- Camera position.
- Product scale.
- Product position.
- Rotation.
- Animation direction.
- Animation duration.
- Animation easing.
- Scroll triggers.
- Interaction triggers.
- Background treatment.
- Typography hierarchy.
- Visual layering.
- State changes.

Create:

- `docs/REFERENCE_ANALYSIS.md`
- `docs/ANIMATION_TIMELINE.md`
- `docs/HERO_CAROUSEL_SPEC.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/IMPLEMENTATION_PLAN.md`

Do not stop after planning. Proceed with actual development.

---

## 06. Strict Reference Recreation Requirements

This is the most important design requirement.

Recreate the reference website's hero section and animation behavior as closely as possible.

Preserve:

- Full-screen hero composition.
- Curved arrangement of multiple chips packets.
- Large center-focused active packet.
- Smaller surrounding packets.
- Packet overlap and perspective.
- Dynamic flavor-specific background colors.
- Circular background graphics.
- Large bold flavor typography.
- Smooth horizontal packet transitions.
- Floating product shadows.
- Carousel navigation.
- Scroll-driven product storytelling.
- 360-degree packaging presentation.
- Interactive three-packet builder.
- Horizontal product inspection carousel.
- Chips pouring animation.
- Editorial section composition.

However, replace:

- Lay's logo with Potatopia's logo.
- Lay's packaging with original Potatopia packaging.
- Reference slogans with original Potatopia content.
- Reference brand colors with Potatopia's flavor-based design system.
- Reference product assets with original or properly licensed assets.

Do not embed the reference website using an iframe.

Do not use the reference screen recording as the actual website hero.

Do not create a static imitation.

Build a genuine, interactive implementation.

The reference defines the required composition, motion, interactions, and visual quality. Potatopia defines the original commercial identity.

---

## 07. Official Brand Design System

### Primary Color Palette

```css
:root {
  --brand-red: #D91620;
  --brand-gold: #FFC928;
  --brand-orange: #FF791C;
  --brand-cream: #FFF0D2;

  --background-light: #F5F1E8;
  --background-dark: #181512;

  --text-primary: #181512;
  --text-light: #FFFFFF;

  --border-color: #DDD7CB;

  --flavor-classic: #F3C72B;
  --flavor-onion: #278F49;
  --flavor-bbq: #392321;
  --flavor-vinegar: #079CC9;
  --flavor-chilli: #D71926;
  --flavor-cheddar: #ED922B;
  --flavor-all-dressed: #713D9F;
  --flavor-sweet-bbq: #922C50;
  --flavor-grilled-cheese: #DDA526;
}
```

### Typography

Primary Display Font:

- Anton.
- Barlow Condensed ExtraBold as an alternative.

Body Font:

- Manrope.

Optional Supporting Font:

- Space Grotesk.

Use:

- Oversized uppercase typography.
- Bold condensed headings.
- Strong headline hierarchy.
- Compact line spacing.
- Large editorial text.
- Outline typography.
- Small technical labels.
- Minimal navigation.

Avoid:

- Generic SaaS dashboard design.
- Excessive rounded cards.
- Unnecessary glassmorphism.
- Random gradients.
- Excessive decorative icons.
- Generic restaurant website templates.

The design should feel like a premium international snack advertising campaign.

---

## 08. Logo & Favicon Integration

Use my supplied Potatopia official logo and transparent favicon.

The supplied identity includes:

- Potatopia wordmark.
- Playful potato chips mascot.
- Red and golden-yellow brand colors.
- P-shaped chips favicon.

Preserve the original artwork.

Integrate branding into:

- Desktop navigation.
- Mobile navigation.
- Loading screen.
- Chips packet packaging.
- Shopping basket.
- Checkout interface.
- Newsletter section.
- Footer.
- Browser favicon.
- Social sharing image.

Generate appropriate favicon sizes:

- 16 × 16.
- 32 × 32.
- 48 × 48.
- 180 × 180.
- 192 × 192.
- 512 × 512.

For compact website navigation, use the favicon with a clean Potatopia wordmark if the full mascot logo is too detailed.

Do not unnecessarily redesign my supplied branding.

---

## 09. Recommended Technology Stack

Inspect the existing repository before installing dependencies.

For a new application, use:

### Core Frontend

- React.
- TypeScript with strict type checking.
- Vite.
- Tailwind CSS.
- Lucide React.
- Semantic HTML.

### 3D Rendering

- Three.js.
- React Three Fiber.
- React Three Drei.
- GLTF and GLB model support.
- PBR materials.
- HDRI lighting where appropriate.
- InstancedMesh.
- Custom shaders only where necessary.

### Animation

- GSAP.
- GSAP ScrollTrigger.
- React Three Fiber animation hooks.
- Three.js AnimationMixer for compatible models.
- Motion for selected UI transitions.
- CSS animations.
- SVG animation.
- Lenis smooth scrolling only if beneficial.

### State Management

- Zustand.
- React hooks.
- LocalStorage.
- Local JSON or TypeScript data.

### Validation & Testing

- Zod.
- React Hook Form.
- Vitest.
- Playwright.
- ESLint.
- Prettier.

### Deployment

- GitHub.
- Vercel.
- Netlify compatibility where practical.

Use mutually compatible stable versions.

Do not introduce unnecessary libraries or conflicting animation engines.

---

## 10. Initial Project Scope

Build the initial Potatopia website as a frontend-first e-commerce experience.

Implement:

- Animated homepage.
- Dynamic flavor themes.
- Real-time 3D product presentation.
- Product catalog.
- Product filtering.
- Product details.
- Three-packet bundle builder.
- Shopping basket.
- Dynamic pricing.
- LocalStorage cart persistence.
- Cash on Delivery order preparation.
- WhatsApp ordering.

Use configurable local data files initially.

Do not introduce:

- Database.
- Authentication.
- Admin dashboard.
- Backend server.
- Payment gateway.
- Paid third-party services.

Unless explicitly requested.

Prepare reusable service interfaces for future backend integration.

Do not fake server-side order processing.

---

## 11. Complete Website Structure

Follow the reference website's section sequence.

1. Cinematic preloader.
2. Minimal sticky navigation.
3. Full-screen animated flavor carousel hero.
4. Interactive 3D packet presentation.
5. Scroll-driven product storytelling.
6. Floating ingredients transition.
7. Complete flavor collection.
8. Interactive Build Your 3-Pack.
9. Horizontal Pick Your Crunch product carousel.
10. Interactive chips pouring animation.
11. FAQ accordion.
12. Newsletter section.
13. Premium footer.

Additional commerce interfaces:

- Product details modal.
- Product search.
- Shopping basket drawer.
- Product variant selection.
- Bundle summary.
- Checkout interface.
- Cash on Delivery form.
- WhatsApp order interface.

Do not rearrange the reference's principal animation sequence without a genuine usability or technical reason.

---

## 12. Cinematic Preloader

Create a short animated loading experience using the Potatopia logo.

Include:

- Logo reveal.
- Floating potato chips.
- Golden-yellow and red theme.
- Subtle crunch-inspired graphic movement.
- Actual asset loading progress.
- Smooth transition into the main hero.

Suggested loading text:

"A whole world of crunch is loading."

Do not introduce artificial delays.

Load the primary carousel assets first.

Progressively load heavier 3D assets.

Provide a fallback if WebGL is unavailable.

---

## 13. Premium Navigation

Recreate the compact, minimal navigation style visible in the reference.

### Left Side

Potatopia logo.

### Center Navigation

- Home.
- The Crunch.
- Flavors.
- Build a Pack.
- Our Story.

### Right Side

- Search.
- Shopping basket.
- Live cart count.
- Shop Now or Build Your Pack CTA.

### Navigation Requirements

- Sticky or persistent header.
- Active section highlighting.
- Small pill-shaped active navigation treatment.
- Smooth scrolling to sections.
- Minimal hover animations.
- Responsive mobile navigation.
- Keyboard accessibility.
- Dynamic foreground colors based on the active flavor background.

Do not create an oversized navigation bar that distracts from the hero.

---

## 14. Main Hero — Interactive 3D Flavor Carousel

This is the highest-priority feature.

Reference timestamp: approximately 00:00–00:05.

Recreate the reference's curved panoramic arrangement of chips packets as closely as possible.

### Hero Composition

- Full-screen hero.
- Center-focused active chips packet.
- Multiple neighboring chips packets.
- Curved or fan-shaped arrangement.
- Symmetrical visual depth where appropriate.
- Smaller outer packets.
- Overlapping product placement.
- Large circular background graphic.
- Soft product shadows.
- Large active flavor title below the packet.
- Previous and next controls.
- Pagination dots.
- Current flavor index.
- Minimal side information.

Do not replace this with a conventional left-text/right-image hero.

The hero must be product-centered and immersive.

### Product Arrangement

Display nine flavors in a horizontally arranged carousel.

At desktop sizes:

- One active packet prominently in the center.
- Three or four neighboring packets on each side, subject to viewport width.
- Gradual scale reduction away from the center.
- Natural packet rotation toward the active product.
- Subtle perspective depth.
- Balanced overlaps.

On mobile:

- One large active packet.
- Partial neighboring packet previews.
- Swipe interaction.
- Clear flavor title.
- Compact pagination.

### Suggested Hero Text

Eyebrow:

THE POTATOPIA COLLECTION

Flavor heading:

CLASSIC SALTED

Supporting text:

Golden. Crispy. Irresistible.

Alternative general headline:

FIND YOUR CRUNCH.

---

## 15. Hero Carousel Animation Engine

Implement the carousel as a fully functional state-driven animation system.

### On Flavor Selection

When the customer clicks a packet, navigation arrow, or pagination dot:

1. Update the selected flavor state.
2. Move the selected packet smoothly toward the center.
3. Scale the selected packet upward.
4. Rotate neighboring packets into their new positions.
5. Move the previous packet away from the center.
6. Update packet overlap and rendering order.
7. Transition the website background color.
8. Animate the circular background graphic.
9. Transition the active flavor title.
10. Update the product index.
11. Update flavor information and purchase actions.

### Interaction Methods

Support:

- Mouse click.
- Previous and next arrows.
- Keyboard arrows.
- Pagination dots.
- Touch swipe.
- Drag interaction, if compatible with page scrolling.
- Optional automatic cycling matching the reference's verified behavior.

Pause automatic cycling when users interact with the carousel.

Respect reduced-motion settings.

### Animation Style

- Smooth curved movement.
- Elasticity only where visually appropriate.
- Premium easing.
- Coordinated scale, rotation, and position transitions.
- No layout jumps.
- No white flashes.
- No unnecessary scene reload.

Use GSAP for complex coordinated transitions.

Use Three.js or CSS 3D transforms depending on visual fidelity and asset availability.

Do not sacrifice the reference composition just to use Three.js everywhere.

---

## 16. Dynamic Flavor Theme Engine

Create a central flavor theme registry.

Each flavor must have:

- Unique ID.
- Product name.
- Slug.
- Flavor description.
- Primary background color.
- Secondary background color.
- Accent color.
- Text color.
- Packaging colors.
- Packaging texture.
- Product image.
- 3D model reference.
- Ingredient assets.
- Lighting preset.
- Price.
- Product variants.
- Availability.

When the active flavor changes, synchronize:

- Hero background.
- Circular background graphic.
- Text colors.
- Product title.
- Product packaging.
- Supporting ingredients.
- Lighting.
- Navigation contrast.
- Promotional accents.

Use CSS custom properties for global theme transitions.

Do not hardcode separate hero components for every flavor.

One reusable hero engine must support all products.

---

## 17. Initial Potatopia Flavor Collection

Create nine original editable demonstration flavors.

### 01 — Golden Classic

Flavor: Classic Salted.

Theme: Golden Yellow.

Ingredients displayed: Potato slices and salt crystals.

### 02 — Garden Cream

Flavor: Sour Cream & Onion.

Theme: Fresh Green.

Ingredients displayed: Onion rings, cream, and herbs.

### 03 — Smokehouse BBQ

Flavor: Smoky Barbecue.

Theme: Charcoal Brown.

Ingredients displayed: Barbecue spices and smoked seasoning.

### 04 — Ocean Tang

Flavor: Salt & Vinegar.

Theme: Ocean Blue.

Ingredients displayed: Salt crystals and vinegar-inspired droplets.

### 05 — Inferno Crunch

Flavor: Fiery Chilli.

Theme: Bold Red.

Ingredients displayed: Red chilli peppers and chilli flakes.

### 06 — Cheddar Melt

Flavor: Cheddar & Sour Cream.

Theme: Cheese Orange.

Ingredients displayed: Cheese and cream.

### 07 — Ultimate Mix

Flavor: All Dressed.

Theme: Royal Purple.

Ingredients displayed: Mixed spices.

### 08 — Sweet Heat BBQ

Flavor: Sweet Chilli Barbecue.

Theme: Burgundy.

Ingredients displayed: Chilli peppers and sweet barbecue seasoning.

### 09 — Golden Grilled Cheese

Flavor: Grilled Cheese.

Theme: Warm Gold.

Ingredients displayed: Cheese and toasted seasoning.

These are proposed product names and creative visual concepts.

Replace them with approved commercial products when supplied.

Do not invent verified ingredient lists, nutritional values, allergen details, or health claims.

---

## 18. Realistic Potatopia Packaging Design

Create original chips packet artwork for all nine flavors.

Use the supplied Potatopia logo consistently.

### Front Packaging

Include:

- Potatopia brand logo.
- Flavor name.
- Large appetizing chips imagery.
- Flavor-specific ingredient imagery.
- Distinct packaging color.
- Configurable net weight.
- Original decorative artwork.

### Back Packaging

Create a configurable layout for:

- Product description.
- Ingredients.
- Nutrition information.
- Allergen information.
- Manufacturer information.
- Barcode.
- Storage instructions.

Only display real commercial information when approved.

Clearly label development placeholder packaging data as illustrative.

Do not invent official certifications or nutrition claims.

### Packaging Geometry

Create or acquire realistic GLB chips bag models featuring:

- Inflated flexible pouch shape.
- Slightly irregular surface.
- Sealed top and bottom edges.
- Natural crinkles.
- Foil-like material treatment.
- Realistic packaging reflections.
- Correct UV mapping.
- Separate front and back artwork where needed.

Use a reusable base packaging model with interchangeable texture sets for each flavor.

Do not create nine duplicated geometry implementations if one shared model can achieve the same result.

---

## 19. Interactive 3D Packet Showcase

Reference timestamp: approximately 00:05–00:11.

Recreate the large floating packet presentation.

### Layout

- Full-screen flavor-specific background.
- Large centered 3D packet.
- Bold condensed text on the left.
- Small product information on the right.
- Vertical or side-based chapter indicators.
- Subtle product shadow.

### Proposed Headline

SEALED FOR

THE CRUNCH.

Alternative:

BIG FLAVOUR.

IN EVERY BAG.

### 3D Interaction

Support:

- Full 360-degree packet rotation.
- Front view.
- Back view.
- Side view.
- Drag to rotate.
- Touch rotation.
- Smooth automatic rotation.
- Reset orientation.
- Subtle hover movement.
- Optional zoom.

Use Three.js, React Three Fiber, and Drei.

The packet must be genuine interactive geometry where a suitable model is available.

Do not simulate a full 360-degree model using only one front-facing image.

If using a temporary image-based fallback, clearly document the limitation.

---

## 20. Scroll-Driven Product Storytelling

Reference timestamp: approximately 00:11–00:17.

Create a continuous product storytelling scene.

Keep the selected chips packet visible while the text and surrounding ingredients change as the visitor scrolls.

### Story Chapter 01

**BIG CRUNCH.**

**BEGINS SMALL.**

Visual: Main floating packet and potato imagery.

### Story Chapter 02

**SLICED FOR**

**THE PERFECT BITE.**

Visual: Thin potato slices floating around the packet.

### Story Chapter 03

**A LITTLE SPICE.**

**A LOT OF CHARACTER.**

Visual: Flavor-specific ingredients and particles.

### Story Chapter 04

**FLAVOUR THAT**

**COMES ALIVE.**

Visual: Cinematic ingredients surrounding the packet.

### Animation Requirements

- Pin the product scene for an appropriate scroll range.
- Keep the packet centered.
- Animate rotation and position.
- Reveal headlines in sequence.
- Animate decorative ingredients.
- Synchronize background transitions.
- Support reverse scrolling.
- Prevent abrupt changes between chapters.
- Avoid excessive forced scrolling.

Use GSAP ScrollTrigger.

Keep the text in accessible HTML overlays.

Treat manufacturing-themed copy as brand storytelling; do not make unverified claims about actual production processes.

---

## 21. Floating Potato Chips & Ingredient Animation

Create realistic floating chips and flavor-specific ingredients.

### Potato Chips Geometry

Support:

- Thin curved potato chip geometry.
- Irregular elliptical edges.
- Subtle bending.
- Golden-brown surface.
- Lightly textured surface.
- Small seasoning particles.
- Natural variation in shape.

### Floating Ingredients

Depending on flavor:

- Potato slices.
- Chilli peppers.
- Onion rings.
- Cheese cubes.
- Herbs.
- Salt crystals.
- Pepper flakes.
- Decorative sauce droplets.

### Animation Behavior

- Slow floating movement.
- Natural rotation.
- Different depth positions.
- Subtle parallax.
- Staggered entrance.
- Scroll-based acceleration.
- Smooth scene transition.

Use InstancedMesh for repeated chips or particles where appropriate.

Use randomized transforms with deterministic seeds where reproducible layouts are needed.

Avoid creating hundreds of unnecessary draw calls.

Keep animation density configurable for mobile devices.

---

## 22. Complete Flavor Collection

Reference timestamp: approximately 00:17–00:21.

Recreate the reference's colorful rectangular product grid.

### Section Heading

A WORLD OF FLAVOUR.

IN EVERY BAG.

### Product Card Layout

Each flavor card should include:

- Flavor-specific background color.
- Large uppercase flavor name.
- Centered Potatopia chips packet.
- Subtle product shadow.
- Product size.
- Price.
- Quick-view action.
- Add to Basket action.

### Desktop Layout

Follow the reference's compact five-column composition where space permits.

Display the nine products across two rows.

### Tablet Layout

Three or four columns.

### Mobile Layout

Two columns or single-column layout where appropriate.

### Animation

- Staggered entrance.
- Packet hover rotation.
- Small scale increase.
- Smooth background movement.
- Animated purchase feedback.

Use optimized transparent product renders for standard product cards.

Do not create an active WebGL canvas for every product.

Load dedicated 3D scenes only when customers request them.

---

## 23. Product Catalog & E-commerce Data

Create strongly typed product data.

Each product should contain:

- Product ID.
- Product name.
- Slug.
- Flavor.
- Category.
- Description.
- Front packaging image.
- Back packaging image.
- Optional 3D model.
- Flavor theme.
- Currency.
- Variants.
- Availability.
- Verified ingredients.
- Verified nutrition details.
- Allergen information where supplied.

### Product Sizes

Support configurable package sizes.

Suggested examples:

- 25g.
- 50g.
- 100g.
- 150g.
- 250g.

These are demonstration options.

Only show sizes that belong to the actual product.

### Demonstration Pricing

| Size | Example price |
|---|---:|
| 25g | ৳25 |
| 50g | ৳50 |
| 100g | ৳95 |
| 150g | ৳140 |
| 250g | ৳220 |

Use these prices only as editable demonstration data.

Do not represent them as approved commercial prices.

---

## 24. Product Details Interface

Create an elegant product quick-view modal or dedicated product detail page.

Display:

- Product name.
- Flavor description.
- Product images.
- Interactive 3D viewer if available.
- Front and back packaging views.
- Available sizes.
- Quantity selector.
- Current price.
- Verified ingredients.
- Approved nutrition information.
- Availability.
- Add to Basket.
- Buy Now.
- Order on WhatsApp.

When changing product size:

- Update price immediately.
- Update availability.
- Update product details.
- Preserve correct cart variant information.

Do not display fake reviews, fabricated discounts, or unsupported commercial claims.

---

## 25. Interactive Build Your 3-Pack

Reference timestamp: approximately 00:21–00:33.

This is the second most important feature after the hero.

Recreate the reference's dark interactive three-packet builder as closely as possible.

### Section Heading

BUILD YOUR

3-PACK.

MAKE IT YOU.

Alternative Potatopia version:

PICK IT.

PACK IT.

CRUNCH IT.

### Layout

Use a large dark charcoal panel with a subtle warm golden spotlight.

Left Panel:

- Large heading.
- Short supporting text.
- Compact grid of nine selectable chips packets.
- Flavor names or tooltips.
- Selected state.

Right Panel:

- Three visual packet slots.
- Realistic selected packet displays.
- Smooth packet entrance animations.
- Empty slot placeholders.
- Total price.
- Selection count.
- Add to Basket button.

Bottom Controls:

- Current selection count.
- Clear or reset selection.
- Remove individual packet.
- Add bundle to basket.

Match the reference's wide desktop composition rather than using a generic form.

---

## 26. Three-Pack Builder Logic

Create a reusable bundle configuration engine.

### Initial State

- Slot 1: Empty.
- Slot 2: Empty.
- Slot 3: Empty.
- Selection count: 0/3.
- Add to Basket disabled.

### Selection Behavior

When a user selects the first flavor:

1. Highlight the flavor selector.
2. Animate the packet into Slot 1.
3. Update selection count to 1/3.
4. Update the price.

When selecting the second and third flavors:

1. Animate the packet into the next available slot.
2. Update selection count.
3. Recalculate the price.
4. Display all selected packets.

When three packets are selected:

- Enable Add to Basket.
- Display the complete bundle price.
- Show a completed visual arrangement.

### Additional Requirements

- Allow repeated flavors if configured.
- Support individual packet removal.
- Support flavor replacement.
- Support bundle reset.
- Support package-size selection if required.
- Prevent selecting more than three packets.
- Preserve the selected bundle configuration in the shopping basket.
- Support multiple bundles.
- Keep differently configured bundles separate.

Do not randomly assign prices or discounts.

Use actual product prices.

Only apply an approved bundle discount if configured.

---

## 27. Three-Pack Builder Animation

Use Three.js or a suitable layered product-render approach.

### Packet Selection Animation

- Selected packet enters from the side or front.
- Packet rotates naturally.
- Packet scales into its assigned slot.
- Previously selected packets adjust smoothly.
- Soft shadows remain synchronized.
- Selection count updates immediately.

### Packet Removal Animation

- Selected packet smoothly exits.
- Remaining packets reposition if necessary.
- Empty slot becomes visible.
- Total price updates.

### Completed Bundle

When three packets are selected:

- Arrange them in a visually balanced display.
- Apply subtle individual rotation.
- Display a small completion animation.
- Activate Add to Basket.

Keep the arrangement visually close to the supplied reference.

The bundle builder must be genuinely interactive.

Do not implement a prerecorded animation pretending to respond to selections.

---

## 28. Pick Your Crunch — Horizontal Product Carousel

Reference timestamp: approximately 00:33–00:40.

Recreate the horizontal hanging-style packet exhibition.

### Heading

PICK YOUR

CRUNCH.

### Layout

- Wide horizontal product track.
- Multiple chips packets displayed side by side.
- Individual flavor labels.
- Product previews.
- Minimal background.
- Horizontal navigation controls.

### Interactions

- Drag to scroll.
- Touch swipe.
- Previous and next controls.
- Mouse wheel support where it does not interfere with vertical scrolling.
- Product hover rotation.
- Optional packet flip.
- Front and back packaging inspection.
- Quick-view modal.
- Add to Basket.

If the reference's hanging visual is implemented with clips or supports, recreate equivalent original geometry.

Use a lightweight rendering approach for the product track.

Load detailed Three.js models only for active or inspected products where practical.

Maintain smooth interaction on mobile devices.

---

## 29. Interactive Chips Pouring Animation

Reference timestamp: approximately 00:40–00:45.

This is the third highest-priority cinematic feature.

Recreate the sequence of a floating chips packet tilting over a transparent bowl and releasing potato chips.

### Section Heading

GOOD TIMES.

BY THE BOWLFUL.

Alternative:

LET THE

CRUNCH BEGIN.

### Scene Composition

- Warm golden studio background.
- Light wooden or neutral tabletop.
- Transparent glass bowl.
- Floating Potatopia chips packet.
- Soft product shadows.
- Subtle environmental lighting.

### Animation Sequence

Stage 01 — Initial Reveal

- Empty transparent bowl appears.
- Selected chips packet enters the scene.

Stage 02 — Packet Positioning

- Packet moves above the bowl.
- Packet rotates toward the pouring position.

Stage 03 — Pouring

- Packet opening faces downward.
- Individual chips emerge from the opening.
- Chips fall toward the bowl.
- Chips rotate naturally while falling.

Stage 04 — Bowl Filling

- Chips accumulate inside the bowl.
- Chips settle with appropriate variation.
- Packet remains positioned above the bowl.

Stage 05 — Final Presentation

- Packet returns to an attractive display orientation.
- Bowl remains filled.
- Product and bowl form a premium advertising composition.

### Technical Implementation

Investigate:

- Three.js.
- React Three Fiber.
- InstancedMesh.
- GSAP.
- Precomputed animation paths.
- Deterministic particle movement.
- Rapier physics if genuinely necessary.

Use actual physics only if the performance and animation behavior are stable.

For the scroll-driven sequence, prefer deterministic or baked motion when it provides more reliable reverse scrolling.

Do not allow chips to fall through the bowl or tabletop.

Provide an optional Replay Animation control.

---

## 30. Realistic Glass Bowl Rendering

Create a realistic transparent bowl.

Use:

- Three.js geometry or a licensed GLB model.
- Physically based material.
- Appropriate transmission.
- Roughness.
- Thickness.
- Refraction where supported.
- Environment lighting.
- Soft contact shadows.

Use MeshPhysicalMaterial or Drei's transmission material where appropriate.

Optimize transparent rendering.

Avoid expensive real-time refraction effects on low-performance devices.

Provide a simplified transparent-material fallback.

The bowl must remain visually readable on the warm background.

---

## 31. Universal 3D Scene Architecture

Create reusable components.

Suggested components:

- ChipBagModel.
- ChipBagMaterial.
- FlavorCarousel.
- FlavorThemeController.
- ProductViewer.
- FloatingChip.
- FloatingIngredients.
- ProductStoryScene.
- ThreePackScene.
- HangingProductCarousel.
- PouringBag.
- GlassBowl.
- ChipParticleSystem.
- CameraRig.
- LightingRig.
- SceneErrorBoundary.

Use shared geometry and texture caches.

Maintain separate configuration for each flavor.

Avoid rebuilding the entire Three.js scene whenever the selected flavor changes.

Dispose of unused geometries, materials, textures, and animation resources safely.

---

## 32. Shopping Basket System

Implement a complete functional shopping basket.

Follow the useful commerce patterns of my previous Burgello and MickieWorld projects.

### Basket Features

- Add individual chips products.
- Add three-packet bundles.
- Add product variants.
- Change quantities.
- Remove items.
- Clear basket.
- Display thumbnails.
- Display flavor names.
- Display package sizes.
- Display bundle configurations.
- Calculate line totals.
- Calculate subtotal.
- Calculate delivery charges.
- Calculate estimated total.
- Persist basket in LocalStorage.

### Basket Interface

Create a premium sliding drawer or expandable basket.

Include:

- Product thumbnail.
- Product information.
- Quantity controls.
- Individual price.
- Remove action.
- Subtotal.
- Delivery information.
- Checkout button.
- Order on WhatsApp button.

Add a compact floating basket summary inspired by the reference where useful.

Do not obstruct important product interactions.

Validate restored LocalStorage data.

---

## 33. Dynamic Pricing Engine

Implement reusable TypeScript pricing functions.

### Calculation Rules

Product Line Total = Product Variant Price × Quantity.

Bundle Unit Price = Sum of Selected Packet Prices − Approved Bundle Discount.

Bundle Line Total = Bundle Unit Price × Bundle Quantity.

Subtotal = Sum of All Product and Bundle Line Totals.

Estimated Total = Subtotal + Delivery Charges − Approved Order Discount.

Use integer minor currency units internally.

Ensure consistent prices across:

- Product cards.
- Product details.
- Bundle builder.
- Shopping basket.
- Checkout.
- WhatsApp order message.

Prevent negative quantities.

Prevent invalid bundle configurations.

Do not invent commercial discounts.

---

## 34. Cash on Delivery & Checkout

Implement a frontend-first checkout workflow.

Provide two primary purchasing actions:

1. Cash on Delivery.
2. Order on WhatsApp.

### Checkout Form

Collect:

- Customer full name.
- Phone number.
- District or city.
- Delivery area.
- Complete delivery address.
- Optional order notes.

### Order Summary

Display:

- Individual products.
- Flavors.
- Packet sizes.
- Quantities.
- Three-pack configurations.
- Unit prices.
- Line totals.
- Subtotal.
- Delivery charge.
- Estimated order total.
- Payment method.

### COD Workflow

Because the initial project does not include a backend:

1. Customer adds products to the basket.
2. Customer selects Cash on Delivery.
3. Customer enters delivery information.
4. Website validates the form.
5. Website prepares the order summary.
6. Website opens the seller's WhatsApp.
7. Customer manually sends the order message.
8. Seller confirms availability and delivery.

Do not display a false order-success screen.

Use accurate wording:

"Your order details are ready. Send your WhatsApp message to request order confirmation."

Do not generate fake order tracking numbers.

---

## 35. WhatsApp Ordering Integration

Use:

```text
https://wa.me/PHONE_NUMBER?text=ENCODED_MESSAGE
```

Generate the message dynamically with `encodeURIComponent()`.

Keep the actual business number in the store configuration.

Do not invent a real WhatsApp number.

### Order Message Template

Hello Potatopia!

I would like to place the following order:

CUSTOMER INFORMATION

Name: [Customer Name]

Phone: [Phone Number]

Delivery Address: [Full Address]

ORDER DETAILS

1. [Product Name]

Flavor: [Flavor]

Packet Size: [Weight]

Quantity: [Quantity]

Total: [Amount]

2. Custom 3-Pack

Packet 1: [Flavor and Size]

Packet 2: [Flavor and Size]

Packet 3: [Flavor and Size]

Bundle Quantity: [Quantity]

Bundle Total: [Amount]

ORDER SUMMARY

Subtotal: [Amount]

Delivery Charge: [Amount or To Be Confirmed]

Estimated Total: [Amount]

Payment Method: Cash on Delivery

Additional Notes: [Notes]

Please confirm my order and delivery availability.

Thank you!

Generate every field from actual application state.

Support single-product, bundle, and complete basket ordering.

Provide a Copy Order Details fallback.

Do not unnecessarily store sensitive customer information in LocalStorage.

---

## 36. FAQ Section

Reference timestamp: approximately 00:45–00:47.

Recreate the minimalist editorial FAQ design.

### Layout

- Oversized Q&A heading on the left.
- Accordion questions on the right.
- Warm off-white background.
- Thin horizontal separators.
- Minimal expansion indicators.

### Proposed FAQ Questions

- What flavors are available?
- Can I build my own three-pack?
- Can I choose the same flavor more than once?
- What packet sizes are available?
- How do I place an order?
- Is Cash on Delivery available?
- How are delivery charges calculated?
- Where can I find ingredient and allergen information?

Keep the answers configurable.

Do not invent delivery coverage, product availability, or business policies.

Use accessible accordion controls.

---

## 37. Newsletter Section

Reference timestamp: approximately 00:47–00:52.

Create a cinematic red-to-dark gradient promotional section.

### Main Heading

FIRST DIBS

ON NEW

FLAVOURS.

Alternative:

THE NEXT CRUNCH

IS COMING.

### Layout

Left:

- Large bold typography.
- Short supporting description.
- Email subscription field.
- Circular submit control.

Right:

- Floating Potatopia packet.
- Floating potato chips.
- Flavor-specific ingredients.
- Cinematic product lighting.

### Animation

- Floating packet rotation.
- Gentle parallax.
- Ingredient movement.
- Scroll-triggered headline reveal.
- Smooth background transition.

If no newsletter service is configured, do not pretend to save subscriptions.

Either disable submission with an appropriate configuration message or connect an explicitly approved newsletter service.

Do not display fake subscription confirmations.

---

## 38. Premium Footer

Create a premium footer that visually continues the newsletter section.

Include:

- Potatopia logo.
- Oversized background wordmark.
- Brand slogan.
- Product links.
- Flavor collection.
- Build Your 3-Pack.
- Ordering instructions.
- FAQs.
- Delivery information.
- Contact.
- Privacy policy.
- Terms and conditions.
- Social media links.
- Dynamic copyright year.

Use editable placeholders for missing business details.

Add a Back to Top action.

Preserve the reference's cinematic dark closing presentation.

---

## 39. 3D Asset Acquisition & Licensing

The final visual quality depends heavily on the product assets.

Required assets:

- Realistic flexible chips bag.
- Front and back packaging textures.
- Individual potato chip geometry.
- Chilli pepper.
- Onion rings.
- Cheese cubes.
- Salt crystals.
- Herbs.
- Transparent bowl.
- Tabletop.
- Appropriate environment textures.

Investigate suitable legally permitted assets from:

- Sketchfab.
- Poly Haven.
- Wikimedia Commons.
- Blender-based original assets.
- Supplied commercial models.
- Other suitable licensed repositories.

Verify individual asset licenses.

Do not assume downloadable assets are commercially reusable.

Maintain:

- Asset name.
- Source URL.
- Creator.
- License.
- Attribution requirements.
- Modification permissions.
- Commercial-use permissions.
- Redistribution permissions.
- Local path.
- Model format.

Do not invent download URLs.

Do not reuse Lay's actual packaging textures as Potatopia assets.

Create original Potatopia packaging artwork.

---

## 40. Animation Architecture

Organize animations into dedicated modules.

Suggested modules:

- HeroCarouselAnimation.
- FlavorThemeAnimation.
- PacketRotationAnimation.
- ProductStoryAnimation.
- IngredientParticleAnimation.
- ProductGridAnimation.
- BundleBuilderAnimation.
- HangingCarouselAnimation.
- ChipsPouringAnimation.
- NewsletterAnimation.
- NavigationAnimation.
- BasketAnimation.

Use GSAP timelines for coordinated sequences.

Use ScrollTrigger for scroll-dependent animation.

Use React Three Fiber for rendering and scene updates.

Avoid conflicting control of the same transforms.

Clean up:

- Timelines.
- Scroll triggers.
- Event listeners.
- Animation frames.
- WebGL resources.

Implement correct scroll refresh behavior after responsive layout changes.

Ensure animations remain smooth after navigation, opening modals, and switching products.

---

## 41. Recommended Folder Structure

Adapt this structure to the existing repository.

```text
potatopia/
├── references/
│   ├── reference-video.mp4
│   ├── reference-url.txt
│   ├── screenshots/
│   └── frames/
├── public/
│   ├── branding/
│   │   ├── potatopia-logo.png
│   │   └── favicon.png
│   ├── models/
│   │   ├── packaging/
│   │   ├── chips/
│   │   ├── ingredients/
│   │   └── bowl/
│   ├── textures/
│   │   ├── packaging/
│   │   ├── chips/
│   │   └── materials/
│   ├── images/
│   │   ├── products/
│   │   ├── ingredients/
│   │   └── fallbacks/
│   ├── environments/
│   └── icons/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── ui/
│   │   ├── three/
│   │   ├── animations/
│   │   ├── products/
│   │   ├── carousel/
│   │   ├── bundle-builder/
│   │   ├── basket/
│   │   └── checkout/
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── ProductShowcase.tsx
│   │   ├── ProductStory.tsx
│   │   ├── FlavorCollection.tsx
│   │   ├── ThreePackBuilder.tsx
│   │   ├── PickYourCrunch.tsx
│   │   ├── ChipsPouring.tsx
│   │   ├── FAQ.tsx
│   │   ├── Newsletter.tsx
│   │   └── Footer.tsx
│   ├── scenes/
│   │   ├── ProductViewerScene.tsx
│   │   ├── ProductStoryScene.tsx
│   │   ├── ThreePackScene.tsx
│   │   └── PouringScene.tsx
│   ├── animations/
│   ├── data/
│   │   ├── products.ts
│   │   ├── flavors.ts
│   │   ├── ingredients.ts
│   │   └── faqs.ts
│   ├── config/
│   │   ├── brand.ts
│   │   ├── store.ts
│   │   ├── themes.ts
│   │   └── shipping.ts
│   ├── stores/
│   │   ├── flavorStore.ts
│   │   ├── bundleStore.ts
│   │   └── basketStore.ts
│   ├── hooks/
│   ├── types/
│   ├── utils/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
├── docs/
├── tests/
├── MASTER_PROMPT.md
├── CLAUDE.md
├── README.md
├── package.json
├── vite.config.ts
└── vercel.json
```

Keep development reference videos outside the production asset bundle.

---

## 42. Responsive Design

Ensure the complete website works across:

- Large desktop monitors.
- Standard desktops.
- Laptops.
- Tablets.
- Android smartphones.
- iPhones.

### Desktop Requirements

Preserve the reference's wide cinematic composition and curved product carousel.

### Mobile Requirements

- Large active hero packet.
- Swipe-friendly carousel.
- Visible adjacent product previews.
- Responsive typography.
- Reduced particle effects.
- Compact navigation.
- Mobile-friendly bundle builder.
- Accessible product selection.
- Responsive shopping basket.
- Sticky purchase actions where appropriate.
- Optimized product viewer.
- Functional checkout.

Do not simply shrink the desktop website.

Create an intentionally designed mobile experience.

Test viewport widths:

- 360px.
- 390px.
- 768px.
- 1024px.
- 1440px.
- 1920px.

Prevent overlapping typography, clipped packets, and horizontal overflow.

---

## 43. Performance Optimization

Implement:

- Lazy-loaded 3D scenes.
- Progressive asset loading.
- Dynamic imports.
- Optimized GLB geometry.
- Draco or Meshopt compression where useful.
- KTX2 texture compression where supported.
- WebP and AVIF product images.
- Shared packet geometry.
- Texture caching.
- Instanced chip rendering.
- Adaptive device pixel ratio.
- Efficient shadow rendering.
- Viewport-based scene activation.
- Reduced mobile particle counts.
- GPU resource cleanup.
- Error boundaries.
- Static image fallbacks.
- Reduced-motion support.

Do not load every 3D model and texture at initial startup.

Prioritize the hero and essential shopping functionality.

Pause expensive rendering when scenes are outside the viewport.

### Target Core Web Vitals

- LCP: 2.5 seconds or less.
- INP: 200 milliseconds or less.
- CLS: 0.1 or less.

Target smooth animation on capable devices.

Measure actual performance before claiming optimization targets have been achieved.

---

## 44. Accessibility & Reliability

Implement:

- Keyboard-accessible carousel.
- Accessible flavor controls.
- Semantic HTML.
- Meaningful image descriptions.
- Screen reader-compatible product information.
- Visible focus states.
- Accessible modal focus management.
- Proper color contrast.
- Reduced-motion support.
- Static fallbacks for 3D scenes.

Provide a Simpler View or accessible shopping mode where appropriate.

Users must be able to browse products, build bundles, add items to the basket, and prepare orders without WebGL.

Handle:

- Missing packaging textures.
- Missing models.
- Failed asset loading.
- Slow connections.
- Rapid flavor switching.
- Invalid basket state.
- Unsupported browsers.
- Missing WhatsApp configuration.

Never allow a cinematic rendering failure to break the commerce experience.

---

## 45. SEO & Digital Marketing

Implement:

- SEO title.
- Meta description.
- Open Graph metadata.
- Social sharing image.
- Canonical URLs.
- Robots.txt.
- Sitemap.xml.
- Product structured data.
- Organization structured data.
- Semantic headings.
- Product image alt text.
- Favicon.

### Suggested SEO Title

Potatopia — Discover a Whole World of Crunch

### Suggested Meta Description

Explore Potatopia's flavorful potato chips, experience interactive 3D product animations, and build your own customized three-pack of favorite snacks.

Prepare optional integrations for:

- Meta Pixel.
- Google Analytics 4.
- Google Tag Manager.
- Google Search Console.

Support analytics events for:

- View product.
- Select flavor.
- Hero carousel interaction.
- Product rotation.
- Bundle creation.
- Add to basket.
- Remove from basket.
- Begin checkout.
- WhatsApp order click.
- COD request preparation.

Do not report Purchase simply because a WhatsApp message was prepared.

---

## 46. Testing & Quality Assurance

Act as a Senior QA Automation Engineer.

### Hero Testing

Test:

- Initial loading.
- Flavor carousel navigation.
- Packet scaling.
- Packet positioning.
- Packet overlap.
- Background transitions.
- Headline transitions.
- Keyboard navigation.
- Touch swipe.
- Rapid flavor switching.
- Responsive composition.

### 3D Animation Testing

Test:

- Model loading.
- Front and back textures.
- 360-degree rotation.
- Packet material quality.
- Floating ingredients.
- Scroll-triggered storytelling.
- Reverse scrolling.
- Chips pouring animation.
- Bowl rendering.
- Replay functionality.
- GPU resource cleanup.
- Reduced-motion mode.

### Bundle Builder Testing

Test:

- Initial empty state.
- Selecting one packet.
- Selecting two packets.
- Selecting three packets.
- Duplicate flavor selection.
- Maximum selection validation.
- Packet removal.
- Flavor replacement.
- Reset.
- Dynamic pricing.
- Add to Basket.

### Commerce Testing

Test:

- Product listing.
- Product details.
- Product variants.
- Quantity controls.
- Basket persistence.
- Bundle persistence.
- Product removal.
- Checkout validation.
- WhatsApp message generation.
- COD request preparation.

### Technical Testing

Test:

- Desktop and mobile layouts.
- Browser compatibility.
- Accessibility.
- WebGL fallback.
- TypeScript compilation.
- Production build.
- Performance.

Use Vitest for business logic.

Use Playwright for end-to-end and visual testing.

Run all configured linting, type-checking, testing, and production build commands.

Fix critical errors.

Do not claim unexecuted tests have passed.

---

## 47. Mandatory Visual Comparison

After implementing each important section, compare the result against the actual reference video and live reference website.

Capture screenshots at matching viewport dimensions.

Compare:

- Hero composition.
- Number of visible packets.
- Active packet scale.
- Neighboring packet angles.
- Packet positioning.
- Background circles.
- Background transitions.
- Typography proportions.
- Product shadows.
- 3D packet rotations.
- Scroll animation behavior.
- Product collection layout.
- Three-pack builder composition.
- Bundle selection animations.
- Horizontal product carousel.
- Chips pouring sequence.
- Glass bowl presentation.
- FAQ layout.
- Newsletter.
- Footer.

Where practical, record matching animation sequences and review them side by side.

Document differences.

Fix major differences before declaring the reference recreation complete.

Create:

`docs/VISUAL_COMPARISON.md`

The objective is close compositional and functional fidelity with original Potatopia artwork.

Do not claim pixel-identical reproduction without objective verification.

---

## 48. Development Implementation Phases

### Phase 01 — Reference Analysis

- Inspect the live reference.
- Analyze the attached video.
- Extract frames.
- Inspect logo and favicon.
- Document the animation timeline.

### Phase 02 — Foundation

- Configure project architecture.
- Create design tokens.
- Implement brand assets.
- Create reusable product data.

### Phase 03 — Hero Carousel

- Create nine original flavor assets.
- Implement curved packet positioning.
- Implement active packet transitions.
- Implement flavor-based background themes.
- Match reference composition.

### Phase 04 — Real-Time 3D Product Presentation

- Integrate realistic packet geometry.
- Implement packaging textures.
- Implement rotation controls.
- Implement scroll-driven storytelling.
- Implement floating ingredients.

### Phase 05 — Product Collection

- Implement product cards.
- Product detail interfaces.
- Product variants.
- Shopping basket actions.

### Phase 06 — Three-Pack Builder

- Implement interactive selections.
- Implement three-slot configuration.
- Implement real-time packet animations.
- Implement dynamic pricing.
- Integrate with shopping basket.

### Phase 07 — Additional Cinematic Sections

- Horizontal packet exhibition.
- Chips pouring animation.
- Glass bowl presentation.
- FAQ.
- Newsletter.
- Footer.

### Phase 08 — Commerce

- Complete basket.
- Checkout.
- Cash on Delivery.
- WhatsApp ordering.

### Phase 09 — Optimization

- Responsive design.
- Asset compression.
- Accessibility.
- Mobile optimization.
- WebGL fallbacks.

### Phase 10 — Testing & Delivery

- Automated tests.
- Visual reference comparison.
- Bug fixing.
- Documentation.
- Production build.
- Deployment preparation.

Complete and verify each phase before marking it finished.

---

## 49. Claude Code Execution Rules

Follow these rules throughout development:

1. Inspect the existing repository before making changes.
2. Analyze the complete reference video.
3. Inspect the live reference website interactively.
4. Use extracted reference frames as visual benchmarks.
5. Prioritize the hero carousel above secondary features.
6. Match the reference's composition and animation behavior as closely as possible.
7. Use the supplied Potatopia logo and favicon.
8. Create original Potatopia packaging.
9. Implement nine configurable flavor themes.
10. Build actual interactive 3D product functionality.
11. Implement smooth flavor-based background transitions.
12. Implement scroll-driven product storytelling.
13. Implement a genuinely functional three-pack builder.
14. Keep product selection, visual state, and prices synchronized.
15. Recreate the horizontal product carousel.
16. Recreate the chips pouring animation.
17. Do not embed the reference website.
18. Do not use the reference recording as a substitute for development.
19. Do not create generic e-commerce templates.
20. Avoid unnecessary backend infrastructure.
21. Use original or properly licensed assets.
22. Do not invent product claims or business details.
23. Do not create fake order confirmations.
24. Make all important buttons functional.
25. Maintain reusable components.
26. Use strongly typed TypeScript.
27. Optimize desktop and mobile performance.
28. Run tests after major development stages.
29. Fix compilation and runtime errors.
30. Document unavailable assets and limitations.
31. Do not perform destructive repository operations.
32. Do not deploy publicly without authorization.
33. Do not stop after planning.
34. Do not stop after creating a static prototype.
35. Continue until the implemented scope is functional and verified.

Make reasonable, documented technical and creative decisions.

If an essential asset is unavailable, implement an honest fallback and document the remaining requirement.

---

## 50. Required Final Deliverables

Deliver a complete Potatopia application containing:

- Original Potatopia branding.
- Transparent favicon integration.
- Cinematic loading screen.
- Premium responsive navigation.
- Reference-inspired curved hero carousel.
- Nine dynamic flavor themes.
- Original product packaging.
- Smooth flavor transitions.
- Interactive 3D packet rotation.
- Scroll-driven product storytelling.
- Floating chips and ingredient animations.
- Complete product collection.
- Product details.
- Configurable packet sizes.
- Interactive three-pack builder.
- Dynamic bundle pricing.
- Horizontal packet carousel.
- Chips pouring animation.
- Transparent glass bowl.
- Shopping basket.
- Basket persistence.
- Checkout.
- Cash on Delivery order preparation.
- WhatsApp ordering.
- FAQ.
- Newsletter interface.
- Premium footer.
- Responsive mobile interface.
- SEO.
- Accessibility.
- Automated tests.
- Production build.
- Deployment configuration.

### Required Documentation

Create and maintain:

- `README.md`
- `CLAUDE.md`
- `docs/REFERENCE_ANALYSIS.md`
- `docs/ANIMATION_TIMELINE.md`
- `docs/HERO_CAROUSEL_SPEC.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/PROJECT_ARCHITECTURE.md`
- `docs/IMPLEMENTATION_PLAN.md`
- `docs/PRODUCT_CONFIGURATION.md`
- `docs/PACKAGING_GUIDE.md`
- `docs/BUNDLE_BUILDER_GUIDE.md`
- `docs/3D_MODEL_INTEGRATION.md`
- `docs/ASSET_LICENSES.md`
- `docs/ORDER_WORKFLOW.md`
- `docs/VISUAL_COMPARISON.md`
- `docs/QA_REPORT.md`
- `docs/DEPLOYMENT_GUIDE.md`

---

## FINAL MASTER INSTRUCTION

Build POTATOPIA as an exceptional, premium, immersive 3D potato chips e-commerce experience.

My attached reference video and the following live website define the required visual experience:

https://web-lays.netlify.app/

Recreate the reference website's hero section, curved chips packet carousel, product positioning, scaling, rotation, flavor transitions, background animations, scroll interactions, product collection, three-pack builder, horizontal product carousel, and chips pouring animation as closely as possible.

Use my supplied Potatopia logo and transparent favicon.

Create original Potatopia packaging and flavor-based brand themes.

The hero section must receive the highest development priority.

The product carousel must feel dynamic, cinematic, smooth, and interactive.

The selected chips packet must move into the center, change scale and orientation, update the flavor title, and transition the complete hero background.

The three-pack builder must allow users to select three actual products, see each packet appear in the scene, calculate the total price, and add the completed bundle to the shopping basket.

The chips pouring animation must visually show an original Potatopia packet tilting above a transparent bowl, releasing individual potato chips, and filling the bowl through a smooth cinematic sequence.

Use React, TypeScript, Three.js, React Three Fiber, Drei, GSAP, and ScrollTrigger where appropriate.

Combine the quality of a premium snack advertisement, the interactivity of a 3D product configurator, and the usability of modern e-commerce.

Do not create a generic snack website.

Do not create a static imitation.

Do not replace interactive functionality with prerecorded animations.

Begin by analyzing all supplied references.

Create the reference analysis, design system, scene architecture, animation timeline, and implementation plan.

Then proceed with actual development, testing, debugging, visual comparison, responsive optimization, and production preparation.

Make Potatopia a whole world of crunch that customers can explore, customize, and shop from.

---------------------------------------
Read MASTER_PROMPT.md completely before making any changes.

Visit and deeply analyze my reference website:

https://web-lays.netlify.app/

Analyze my attached reference screen recording using FFmpeg frame extraction if necessary. Inspect my supplied Potatopia logo, transparent favicon, and all available product assets.

I want to recreate the reference website's hero section, curved chips packet carousel, packet positioning, 3D rotations, dynamic flavor-specific backgrounds, scroll-driven animations, floating ingredients, three-pack builder, horizontal product carousel, and chips pouring animation as closely as possible.

Maintain the same visual composition, animation experience, section sequence, and demonstrated interaction patterns.

Replace all reference branding with Potatopia's original identity, packaging, colors, typography, logo, favicon, and content.

Implement nine configurable chips flavors with individual packaging and animated website themes.

Use Three.js, React Three Fiber, Drei, GSAP, and ScrollTrigger where appropriate.

Implement a functional e-commerce experience, including product listings, product details, packet sizes, quantities, interactive 3-pack customization, shopping basket, dynamic pricing, LocalStorage persistence, Cash on Delivery, and WhatsApp ordering.

First prepare the complete reference analysis, hero animation specification, design system, 3D scene architecture, and implementation plan.

Then proceed with actual development.

Do not stop after planning or creating a basic prototype.

Compare the implemented website against the reference at matching viewport sizes. Fix important visual and functional differences.

Test, debug, optimize, and prepare the complete website for production deployment.

Document any unavailable assets, technical limitations, or unfinished functionality.
