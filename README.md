# Wall of Fame Module

A Drupal 10 paragraph-based module for showcasing competition winners with customizable layouts and responsive design.

## Features

- **Paragraph-based component** that can be added to any content type
- **Support for up to 3 winners** with automatic positioning
- **Responsive design** that works on all devices and browsers
- **Rich field configuration** including image, title, subtitle, description, and date
- **Automatic winner positioning** based on order in CMS
- **SCSS preprocessing** with Gulp build system
- **Accessible markup** with proper semantic structure
- **Browser compatibility** across all modern browsers

## Requirements

- Drupal 10.x
- Paragraphs module
- Node.js and npm (for development)

## Installation

1. **Download the module** and place it in your `modules/custom/` directory

2. **Enable the module** via Drush or the admin interface:
   ```bash
   drush en wall_of_fame
   ```

3. **Clear cache**:
   ```bash
   drush cr
   ```

## Development Setup

If you plan to modify the SCSS files, set up the development environment:

1. **Install Node.js dependencies**:
   ```bash
   npm install
   ```

2. **Build CSS from SCSS**:
   ```bash
   npm run build
   ```

3. **Watch for changes during development**:
   ```bash
   npm run watch
   ```

## Usage

### Adding Wall of Fame to Content

1. Go to any content type that has paragraphs enabled
2. Add a new paragraph and select "Wall of Fame"
3. Add up to 3 winners with the following fields:
   - **Winner Image**: Upload an image (recommended 4:3 aspect ratio)
   - **Winner Title**: Name of the winner(s)
   - **Challenge Name**: Type or name of the challenge (optional)
   - **Description**: Detailed description of the achievement
   - **Date Added**: When the winner was added

### Winner Positioning

Winners are automatically positioned based on their order:
- **1st winner**: Displayed as main winner with larger layout
- **2nd winner**: Displayed as "Second place"
- **3rd winner**: Displayed as "Third place"

## Configuration

The module automatically imports all necessary configurations upon installation:

- Paragraph types (Wall of Fame, Wall of Fame Winner)
- Field configurations
- Form and view display settings

## Customization

### Styling

The module uses SCSS for styling. Main files:
- `scss/wall-of-fame.scss` - Main stylesheet
- `css/wall-of-fame.css` - Compiled CSS (auto-generated)

### Templates

Templates can be customized:
- `templates/paragraph--wall-of-fame.html.twig` - Main component template

### JavaScript

Custom functionality in:
- `js/wall-of-fame.js` - Interactive features and animations

## File Structure

```
wall_of_fame/
├── config/install/          # Configuration files
├── css/                     # Compiled CSS files
├── js/                      # JavaScript files
├── scss/                    # SCSS source files
├── templates/               # Twig templates
├── gulpfile.js              # Gulp build configuration
├── package.json             # Node.js dependencies
├── wall_of_fame.info.yml    # Module info
├── wall_of_fame.install     # Installation hooks
├── wall_of_fame.libraries.yml # Asset libraries
├── wall_of_fame.module      # Module hooks
└── README.md                # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- IE 11+ (with graceful degradation)

## Best Practices

- Use images with 4:3 aspect ratio (540x405px minimum, 1080x810px maximum)
- Keep winner titles concise for better display
- Descriptions should be informative but not too lengthy
- Test responsive behavior on various screen sizes

## Accessibility

The module follows Drupal accessibility standards:
- Semantic HTML markup
- Proper heading hierarchy
- Alt text for images
- Keyboard navigation support
- Screen reader compatibility

## Performance

- Images are lazy-loaded by default
- CSS is minified in production
- JavaScript uses efficient event handling
- Responsive images for different screen sizes

## Troubleshooting

### Module not appearing in paragraphs list
- Ensure the Paragraphs module is enabled
- Clear cache with `drush cr`
- Check module permissions

### Styles not loading
- Run `npm run build` to compile SCSS
- Clear Drupal cache
- Check that the library is properly attached

### Images not displaying
- Check file permissions in `sites/default/files/wall-of-fame/`
- Verify image field configuration
- Ensure uploaded images meet size requirements

## Contributing

When contributing to this module:

1. Follow Drupal coding standards
2. Update SCSS files (not CSS directly)
3. Test responsive behavior
4. Ensure accessibility compliance
5. Update documentation as needed

## License

This module is licensed under the GPL-2.0+ license, consistent with Drupal core.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review Drupal logs for errors
3. Ensure all requirements are met
4. Test with a minimal configuration