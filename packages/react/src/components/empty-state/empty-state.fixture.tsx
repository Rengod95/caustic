import {
  FileImage, FolderOpen, Frame, ImagePlus, LayoutTemplate, PenTool, Plus, SearchX, Shapes, SwatchBook, Upload, WandSparkles,
} from '../../icons/index.ts';
import { defineFixture } from '../../lib/fixture.ts';
import { Button } from '../button/button.tsx';
import { EmptyState, type EmptyStateProps } from './empty-state.tsx';

export default defineFixture({
  id: 'empty-state',
  render: props => (
    <EmptyState
      icon={<FolderOpen />} title="No projects yet"
      description="Projects hold your frames, themes and agent sessions. Start from a theme or describe a screen."
      actions={<Button size="sm">New project</Button>}
      {...(props as Partial<EmptyStateProps>)}
    />
  ),
  examples: {
    'empty-state': () => (
      <>
        <EmptyState
          variant="dashed" icon={<FolderOpen />} title="No projects yet"
          description="Projects hold your frames, themes and agent sessions. Start from a theme or describe a screen."
          actions={(
            <>
              <Button size="sm" iconStart={<Plus />}>New project</Button>
              <Button variant="outline" size="sm" iconStart={<WandSparkles />}>Describe a screen</Button>
            </>
          )}
        />
        <EmptyState
          size="sm" variant="dashed" icon={<SearchX />} title="No tokens match “brnd”"
          description="Check the spelling or clear the filter."
          actions={<Button variant="outline" size="xs">Clear filter</Button>}
        />
      </>
    ),
    // Media in place of the tile (three icons) and three action objects on the ladder: ink, secondary, quiet.
    'empty-state-media': () => (
      <EmptyState
        variant="dashed" media={<><Frame /><Shapes /><FileImage /></>}
        title="No frames on this page"
        description="Add a frame, import a design, or start from a template."
        actions={[
          { label: 'New frame', icon: <Plus /> },
          { label: 'Import', icon: <Upload /> },
          { label: 'Browse templates', icon: <LayoutTemplate /> },
        ]}
      />
    ),
    // The former agent preset (was CanvasEmpty): the same region with the dashed outline and the soft tile, no orb or serif.
    'canvas-empty-empty-canvas': () => (
      <EmptyState
        variant="dashed" icon={<PenTool />}
        title="What are we designing today?"
        description="Describe a screen, paste a reference, or pick a theme to start from."
        actions={(
          <>
            <Button variant="outline" size="sm" iconStart={<WandSparkles />}>Describe a screen</Button>
            <Button variant="outline" size="sm" iconStart={<SwatchBook />}>Browse themes</Button>
          </>
        )}
      />
    ),
    // The former agent preset with media in place of the tile and three action objects on the ladder.
    'canvas-empty-empty-canvas-media': () => (
      <EmptyState
        variant="dashed" media={<><Frame /><PenTool /><LayoutTemplate /></>}
        title="Start from a frame"
        description="Draw a frame, drop an image, or let Caustic lay out a first screen."
        actions={[
          { label: 'Describe a screen', icon: <WandSparkles /> },
          { label: 'Import image', icon: <ImagePlus /> },
          { label: 'Upload file', icon: <Upload /> },
        ]}
      />
    ),
    // One dashed row (was EmptyLine): empty section, and a failed load with a retry action.
    'empty-state-line': () => (
      <>
        <EmptyState layout="line" variant="dashed" icon={<FolderOpen />} title="No metrics yet" description="They appear after the first run." />
        <EmptyState layout="line" variant="dashed" icon={<SearchX />} title="Could not load metrics" actions={[{ label: 'Retry', variant: 'outline' }]} />
      </>
    ),
    // The plain default, as Fresnel draws it (size sm, no outline): a toned tile, title, description and two actions.
    'empty-state-mixed': () => (
      <EmptyState
        size="sm" tone="info"
        icon={<Shapes />}
        title="Nothing on this layer yet"
        description="Ask the agent to fill it, or draw a frame."
        actions={[
          { label: 'Ask the agent', icon: <WandSparkles /> },
          { label: 'New frame', icon: <Frame /> },
        ]}
      />
    ),
  },
});
