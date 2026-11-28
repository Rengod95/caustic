import { defineRecipe, type RecipeInput } from '../schema.ts';

const recipe: RecipeInput = defineRecipe({
  id: 'theme-editor',
  title: 'Theme and token editor',
  intent: 'Pick a theme, inspect how tokens resolve, edit colours and bindings, and review the change.',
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
  ],
});
export default recipe;
