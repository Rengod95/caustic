import { defineRecipe, type RecipeInput } from '../schema.ts';

export const recipe: RecipeInput = defineRecipe({
  id: 'theme-editor',
  title: 'Theme and token editor',
  intent:
    'Pick a theme, inspect how tokens resolve, edit colours and bindings, and review the change.',
  archetype: 'concentric-bento-tray',
  spatialProfile:
    'BL2 M3 bento token trays (p-4 bezel, gap-4 tiles, concentric lg -> md) + M2 inspector; SL3 productDefault (T5 gap-48, T4 gap-24, T3 p-card/gap-16, T0 gap-4); SZ1 field-md 36px.',
  regions: [
    {
      placement: 'start',
      purpose: 'The themes to start from, as selectable preview cards.',
      roles: ['choice.single'],
      suggested: ['side-panel', 'theme-gallery'],
    },
    {
      placement: 'stage',
      purpose: 'The token map: ramps as colour tiles and the chain of one selected token.',
      roles: ['display.token'],
      suggested: ['color-tile', 'alias-chain', 'tabs'],
    },
    {
      placement: 'inspector',
      purpose: 'Edit the selected token: its colour and its binding.',
      roles: ['input.color', 'property.editor', 'property.panel'],
      suggested: ['side-panel', 'color-well', 'color-picker', 'input', 'inspector-bindings'],
    },
    {
      placement: 'overlay',
      purpose: 'Review the token changes in a dialog.',
      roles: ['overlay.modal', 'display.change', 'action.primary'],
      suggested: ['dialog', 'token-diff', 'button'],
    },
  ],
  notes: [
    'Swatch colours are data, set through a CSS custom property; the chrome around them still uses tokens.',
    'ColorPicker is the popover a ColorWell opens; reach for the well first, not an inline picker.',
    'Spatial profile (Product): T5 ramps 48px, T4 swatch groups 24px, T3 panels 24px / inner 16px, T1 Bento trays 4px bezel/gap, T0 token/hex lockup 4px.',
  ],
});
