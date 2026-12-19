# Preview 2 responsive development rules

- Work only in this Preview 2 folder and its `preview-2` branch. Keep Preview 1 isolated.
- Preserve the approved desktop section order, copy, imagery, typography, colors and interactions unless the request specifically changes them.
- Use `--gutter` and `.contained` for aligned content. Keep intentionally full-bleed backgrounds and carousels full width.
- Size new layouts with fluid Grid or Flexbox and `clamp()` where useful. Avoid fixed widths that can exceed a narrow viewport. Add breakpoints only for a real change in layout.
- Any new or modified section must work at 320, 360, 375, 390, 430, 768, 820, 1024, 1280, 1366, 1440, 1536, 1920 and 2560 CSS pixels, as well as landscape sizes.
- Run `npm run test:responsive` after changing HTML, CSS or JavaScript. Review its full-page screenshots in `test-results/responsive/`, check the relevant section visually, and fix overflow, clipping, broken images and controls before pushing.
- Verify desktop mega menus, mobile drawer links, slider controls and reduced-motion behavior when those elements change.
- Do not push or deploy until the responsive test passes. Commit and push only from the Preview 2 repository.
