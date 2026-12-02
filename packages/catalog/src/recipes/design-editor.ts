import { defineRecipe, type RecipeInput } from '../schema.ts';

export const recipe: RecipeInput = defineRecipe({
  id: 'design-editor',
  title: 'Design editor',
  intent:
    'A canvas design tool: titlebar, pages and layers, the canvas with its marks and floating tools, and an inspector.',
  archetype: 'contextual-product-shell',
  spatialProfile:
    'BL2 M2 shell panels + floating bar (GL3 shadow-md); SL3 compact inspector (T5 gap-24, T3 p-card-sm 16px, T2 gap-8, T1 p-4, T0 gap-2); SZ1 compact rows (-4px) via data-density="compact".',
  regions: [
    {
      placement: 'titlebar',
      purpose:
        'File name and sync state, undo and redo, the editor mode switch, collaborators and Share.',
      roles: [
        'navigation.global',
        'choice.single',
        'display.identity',
        'action.primary',
        'overlay.hint',
      ],
      suggested: ['badge', 'tooltip', 'icon-button', 'segmented-control', 'avatar', 'button'],
    },
    {
      placement: 'start',
      purpose: 'Pages and the layer tree, with a filter field, in a tabbed side panel.',
      roles: ['navigation.local', 'collection.tree', 'input.text'],
      suggested: ['side-panel', 'tabs', 'nav-list', 'input', 'layer-tree', 'section-header'],
    },
    {
      placement: 'canvas',
      purpose: 'Rulers, frame labels, the selection, guides and comments.',
      roles: ['canvas.surface', 'canvas.annotation'],
      suggested: [
        'canvas-ruler',
        'frame-label',
        'canvas-selection',
        'canvas-guide',
        'canvas-comment',
      ],
    },
    {
      placement: 'overlay',
      purpose:
        'Floating tools over the canvas: the tool bar, selection actions, key hints and zoom.',
      roles: ['canvas.control', 'action.group'],
      suggested: ['floating-bar', 'button', 'kbd', 'number-stepper'],
    },
    {
      placement: 'inspector',
      purpose:
        'Properties of the selection in sections: frame, auto layout, fill, radius, effects, layer and export.',
      roles: ['property.panel', 'property.editor', 'action.group'],
      suggested: [
        'side-panel',
        'button-group',
        'position-size',
        'auto-layout',
        'property-stack',
        'corner-radius',
        'slider',
        'number-field',
      ],
    },
  ],
  notes: [
    'The app owns the frame: a titlebar band, SidePanel for the start and end regions, a stage and an overlay layer, laid out with plain grid or flex.',
    'Canvas marks take canvas coordinates through rect; floating bars and hints go in the overlay layer above the stage.',
    'The human selection is ink with square handles.',
    'One primary action in the titlebar (Share); the rest of the chrome stays neutral.',
    'Spatial profile (Compact/Inspector): T5 sections 24px, T3 panel padding 12-16px, T2 row gap 8px, T1 bezel 4px, T0 lockup 2px via data-density="compact".',
  ],
});
