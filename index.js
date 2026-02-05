const sharp = require('sharp');

/**
 Composites a logo and watermark onto a base image.
 * @param {string} baseImagePath - Path to the AI generated image
 * @param {string} logoPath - Path to the user's logo (PNG recommended)
 * @param {string} outputPath - Where to save the branded image
 */
async function applyBranding(baseImagePath, logoPath, outputPath) {
    try {
        // 1. Get metadata of the base image to calculate relative scaling
        const baseMetadata = await sharp(baseImagePath).metadata();
        const { width, height } = baseMetadata;

        // 2. Prepare the Logo (Scaling + Opacity)
        // We want the logo to be roughly 15% of the base image width
        const logoWidth = Math.floor(width * 0.15);
        
        const processedLogo = await sharp(logoPath)
            .resize({ width: logoWidth })
            // Adjust opacity: 0.7 means 70% opaque
            .ensureAlpha(0.7) 
            .toBuffer();

        // 3. Composite everything together
        await sharp(baseImagePath)
            .composite([
                {
                    input: processedLogo,
                    gravity: 'southeast', // Positions logo at bottom-right
                    blend: 'over'
                }
                /* To add a CTA Badge as mentioned in your plan, 
                   you would add another object to this array.
                */
            ])
            .toFile(outputPath);

        console.log(`Branding complete: ${outputPath}`);
    } catch (error) {
        console.error('Error in branding pipeline:', error);
    }
}

// Example Usage
applyBranding('generated-art.jpg', 'user-logo.png', 'final-marketing-asset.jpg');