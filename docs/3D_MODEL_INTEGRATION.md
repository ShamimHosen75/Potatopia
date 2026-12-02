# 3D model integration

## Current assets (procedural, no downloads)
- **Bag:** `createBagFaceGeometry` (48×70 grid) inflates a plane into a pillow pouch: puff = sin(πu)^0.55 × smoothstep seal fall-off, slight waist pinch and low-amplitude crinkles. The back is the same geometry rotated 180°, so one shared geometry renders every flavor; textures swap per flavor. Transparent texture corners are cut with `alphaTest`.
- **Chip:** polar-grid saddle with irregular rim; one geometry, instanced (`InstancedMesh`) for floating and pouring chips; procedural speckled canvas texture.
- **Bowl:** closed `LatheGeometry` profile (outer wall, rolled rim, inner wall) with `MeshPhysicalMaterial` transmission; mobile uses a cheap transparent standard material.
- **Lighting:** drei `Environment` built from `Lightformer`s (no HDRI download) + two directional lights + `ContactShadows`.

## Limitations
The procedural bag has no side gusset or sculpted wrinkles; edges are infinitely thin. Good from front/back/¾, simplified in pure profile.

## Swapping in a GLB
1. Put the model in `public/models/packaging/bag.glb` (Draco/Meshopt compressed), UVs laid out so the front face reads the 600×880 front texture and the back face the back texture.
2. Set `model` on the flavor (or one shared path) in `src/data/flavors.ts`.
3. In `ChipBagModel`, load with drei `useGLTF(model)` and assign `map` to the front/back materials; keep the component API (`flavor`, group props) so every scene keeps working.
4. Record the source and licence in `docs/ASSET_LICENSES.md`.
