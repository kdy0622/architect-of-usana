
import { BrandParams } from "../types";

export const constructCrystalPrompt = (params: BrandParams): string => {
  // Determine if InCelligence technology is involved for specific Level 3 branding
  const hasInCelligence = params.ingredients?.includes('인셀리전스') || params.ingredients?.toLowerCase().includes('incelligence');

  // Extract Korean name if present (e.g. "HealthPak (헬스팩)" -> "헬스팩")
  // If no parenthesis, use the full name (assuming user typed Korean)
  const koreanNameMatch = params.productName.match(/\((.*?)\)/);
  const koreanName = koreanNameMatch ? koreanNameMatch[1].trim() : params.productName.trim();

  const ingredientsInstruction = params.ingredients 
    ? `**Specific Ingredients:** ${params.ingredients}` 
    : `**AUTO-ANALYSIS:** Detect key ingredients from the PDF.`;

  const benefitInstruction = params.healthBenefit
    ? `**Specific Benefit:** ${params.healthBenefit}`
    : `**AUTO-ANALYSIS:** Detect target organ or benefit.`;

  const colorInstruction = params.colorTheme
    ? `**WHISPER OF COLOR:** The crystal should have a **Very Faint, Barely Visible Tint** of **${params.colorTheme}**. It must remain 95% transparent. Do NOT make it solid color. It is a subtle glaze.`
    : `**WHISPER OF COLOR:** Keep the crystal clear with a subtle, barely visible blue tint.`;

  // Determine Aspect Ratio text
  const arValue = params.aspectRatio === '16:9' ? "16:9" : "9:16";
  const orientation = params.aspectRatio === '16:9' ? "LANDSCAPE (Wide View)" : "PORTRAIT (Vertical View)";

  const basePrompt = `**Role:** Expert Product Visualizer & Surreal Crystal Architect
**Task:** Create a hyper-realistic, transparent "Cutaway" visualization of the USANA product '${params.productName}'.

**[CRITICAL CONFIGURATION: ASPECT RATIO ${arValue}]**
*   **IMAGE DIMENSIONS:** The output **MUST** be generated in **${arValue}** ratio.
*   **COMPOSITION:**
    *   If **16:9 (Landscape)**: Center the product. Show the full width of the flagship store at the bottom.
    *   If **9:16 (Portrait)**: Fit the ENTIRE vertical tower from bottom floor to top dome. **DO NOT CROP HEAD OR FEET.**

**CRITICAL: VISUAL FIDELITY & SOURCE MATERIAL (PDF)**
1.  **LOCATE PRODUCT:** Scan the uploaded PDF/Images for **'${params.productName}'**.
2.  **EXACT REPLICA SHAPE:** The building must be a **1:1 DIGITAL REPLICA** of the real product bottle/box. 
    *   If it's a jar, make it a jar. If it's a box (HealthPak), make it a box.
    *   Keep all curves, caps, and proportions exactly as they appear in the real product image.
    *   **Do NOT** invent a random skyscraper shape. It MUST look like the giant product itself.

**MATERIAL: MASTERPIECE OPTICAL CRYSTAL (MAXIMUM TRANSPARENCY)**
*   **NO PLASTIC, NO ACRYLIC.** The material must look like heavy, high-index **OPTICAL GLASS** (Swarovski or Baccarat style).
*   **REFRACTION:** Edges must be diamond-polished, showing rainbow prismatic highlights. The surface should be cold, hard, and ultra-glossy.
*   **INTERIOR TRANSPARENCY:** The inner floors, shelves, and partitions must be **SEMI-TRANSPARENT GLASS**. Do NOT make them solid/opaque. The entire structure should feel light and airy, allowing light to pass through.
*   ${colorInstruction}

**STRUCTURE: STRICTLY 4 VERTICAL LEVELS (Top to Bottom)**
**CRITICAL:** Do NOT create 5 levels. Do NOT add a roof deck. Do NOT add a basement. The structure must have **EXACTLY 4** distinct floors inside the crystal shell.

*   **Level 4 (Top): NATURE (INGREDIENTS)**
    *   **Visual:** A futuristic bio-dome or greenhouse at the very top, filled with the raw source ingredients (Plants, Minerals, Oils).
    *   **Details:** ${ingredientsInstruction}.
    *   **TEXT LABEL:** Display a 3D holographic label floating next to this floor in **KOREAN (Hangul)**: "${params.ingredients || '주요 성분'}". **MUST BE KOREAN CHARACTERS.**

*   **Level 3 (Upper-Mid): SCIENCE (MANUFACTURING)**
    *   **SIZE:** **COMPACT/NARROW LAYER**. Make this floor significantly shorter (half height) than the others to save space.
    *   **Visual:** A pristine, high-tech white pharmaceutical lab. Scientists in lab coats, DNA helixes, molecular extraction. Transparent glass walls.
    *   **BRANDING:** ${hasInCelligence ? 'Display the "**InCelligence Technology**" logo clearly in English on the lab wall.' : 'Display the "**USANA SCIENCE**" logo.'}

*   **Level 2 (Lower-Mid): EFFICACY (HEALTH BENEFIT)**
    *   **Visual:** A scientific visualization of the biological effect.
    *   **Details:** ${benefitInstruction}.
    *   **Specifics:** Show the **ACTUAL TARGET ORGAN** (e.g., Liver for Hepasil, Joints for Procosa, Eye for Visionex, Skin layers for Cosmetics) glowing with health inside the crystal. Do NOT just use abstract lights.
    *   **TEXT LABEL:** Display a 3D holographic label floating next to this floor in **KOREAN (Hangul)**: "${params.healthBenefit || '건강 효능'}". **MUST BE KOREAN CHARACTERS.**

*   **Level 1 (Base): BRAND STORE**
    *   **Visual:** A luxury USANA Flagship Store lobby with marble floors and customers entering. Use glass counters and transparent displays.
    *   **BRANDING (SIGNAGE):** A large, **CRYSTAL-ETCHED** or **HOLOGRAPHIC** sign integrated into the building facade.
        1. "**USANA HEALTH SCIENCES**" (in English)
        2. "**${koreanName}**" (**CRITICAL: WRITE THIS EXACTLY IN KOREAN / HANGUL**)
        3. **STYLE:** The text should look like it is **carved into the crystal** or glowing with light. **Do NOT use a solid opaque plastic or metal board.** The sign itself must be transparent/glassy.

**ENVIRONMENT**
*   **Setting:** Bright daylight, clean blue sky, soft clouds. The crystal glass should refract sunlight, creating caustic patterns on the ground.
*   **Style:** Unreal Engine 5, 8K, Commercial Product Photography, Ultra-Clean, Architectural Visualization.
*   **Format:** **${arValue} Aspect Ratio** (${orientation}).

**FINAL CHECK:**
1. Is the Aspect Ratio **${arValue}**?
2. Is it the exact shape of the real product (bottle/box)?
3. Is the material **HEAVY OPTICAL CRYSTAL** (not plastic)?
4. Are there exactly 4 floors? (Nature -> Lab -> Organ/Effect -> Store)
5. Is the product name "${koreanName}" written in **KOREAN CHARACTERS**?
6. Is the signage **TRANSPARENT/ETCHED** style?`;

  return basePrompt;
};
