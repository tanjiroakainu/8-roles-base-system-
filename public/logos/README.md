# School Logos Directory

This folder contains the school logos that will be displayed throughout the Content Management System.

## Logo Files

### Primary Logo
- **Filename:** `school-logo-primary.png` (or `.svg`, `.jpg`, `.jpeg`)
- **Recommended Size:** 200x200px or higher (square)
- **Minimum Size:** 100x100px
- **Usage:** Displayed in header and footer of the public homepage
- **Formats Supported:** PNG, SVG, JPG, JPEG

### Secondary Logo
- **Filename:** `school-logo-secondary.png` (or `.svg`, `.jpg`, `.jpeg`)
- **Recommended Size:** 150x150px or higher
- **Minimum Size:** 100x100px
- **Usage:** Displayed alongside primary logo in header and footer
- **Formats Supported:** PNG, SVG, JPG, JPEG

## Instructions

1. Place your primary school logo in this folder
2. Rename it to: `school-logo-primary.png` (or `.svg`, `.jpg`, `.jpeg`)
3. Place your secondary school logo in this folder
4. Rename it to: `school-logo-secondary.png` (or `.svg`, `.jpg`, `.jpeg`)
5. Delete the placeholder files after adding your logos

## File Structure
```
public/logos/
├── school-logo-primary.png    (your primary logo)
├── school-logo-secondary.png   (your secondary logo)
└── README.md                   (this file)
```

## Note

The system will automatically detect when logos are added. If logos are not found, the default "CMS" icon will be displayed as a fallback.

## Logo Display Locations

- **Header (Top Navigation):** Both logos displayed side by side (if both are available)
- **Footer:** Both logos displayed next to the system name

## Best Practices

- Use high-quality images for better display
- Use PNG format for logos with transparency
- Use SVG format for scalable logos (best practice)
- Keep file sizes reasonable (under 500KB per logo)
- Use square aspect ratios for best visual results
