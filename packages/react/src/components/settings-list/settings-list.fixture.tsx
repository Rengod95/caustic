import { defineFixture } from '../../lib/fixture.ts';
import { Badge } from '../badge/badge.tsx';
import { Button } from '../button/button.tsx';
import { Input } from '../input/input.tsx';
import { Select, SelectOption } from '../select/select.tsx';
import { Switch } from '../switch/switch.tsx';
import { SettingsList, SettingsNote, SettingsRow } from './settings-list.tsx';

const VARIANTS = ['solid', 'subtle', 'soft', 'outline', 'ghost'] as const;
const TONES = ['neutral', 'success', 'warning', 'danger', 'info'] as const;
const RADII = ['none', 'xs', 'sm', 'md', 'lg', 'xl'] as const;
const GAPS = ['auto', 'none', 'xs', 'sm', 'md', 'lg', 'xl'] as const;
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const LAYOUTS = ['inline', 'stacked'] as const;

/** The candidate equal to value, else the fallback. Narrows the untyped harness props without a cast. */
const pick = <T extends string>(value: unknown, candidates: readonly T[], fallback: T): T =>
  candidates.find(candidate => candidate === value) ?? fallback;

export default defineFixture({
  id: 'settings-list',
  render: props => {
    const disabled = props.disabled === true;
    const layout = pick(props.layout, LAYOUTS, 'inline');
    const wide = layout === 'stacked' ? 'w-full' : undefined;
    return (
      <SettingsList
        title="General"
        description="Window, theme and motion for this app."
        end={<Button variant="ghost" size="sm">Reset</Button>}
        variant={pick(props.variant, VARIANTS, 'outline')}
        tone={pick(props.tone, TONES, 'neutral')}
        radius={pick(props.radius, RADII, 'md')}
        gap={pick(props.gap, GAPS, 'auto')}
        size={pick(props.size, SIZES, 'md')}
      >
        <SettingsRow
          label="Keep running in the tray"
          labelId="settings-list-tray"
          description="Closing the window leaves the app in the menu bar."
          disabled={disabled}
        >
          <Switch aria-labelledby="settings-list-tray" size="sm" defaultChecked disabled={disabled} />
        </SettingsRow>
        <SettingsRow
          label="Theme"
          labelId="settings-list-theme"
          badges={<Badge size="xs" variant="outline">Default</Badge>}
          layout={layout}
          disabled={disabled}
        >
          <Select aria-labelledby="settings-list-theme" size="xs" defaultValue="system" disabled={disabled} className={wide}>
            <SelectOption value="system">System</SelectOption>
            <SelectOption value="light">Light</SelectOption>
            <SelectOption value="dark">Dark</SelectOption>
          </Select>
        </SettingsRow>
        <SettingsRow
          label="Extra protected paths"
          labelId="settings-list-paths"
          description="Folders the agent may read while the sandbox is on."
          layout="stacked"
          disabled={disabled}
        >
          <Input
            aria-labelledby="settings-list-paths"
            size="xs"
            placeholder="~/projects/shared"
            containerClassName="w-full"
            disabled={disabled}
          />
        </SettingsRow>
        <SettingsRow
          label="Sandbox"
          labelId="settings-list-sandbox"
          disabled={disabled}
          notes={(
            <SettingsNote actions={<Button size="xs" variant="soft">Restart now</Button>}>
              Changes apply after the app restarts.
            </SettingsNote>
          )}
        >
          <Switch aria-labelledby="settings-list-sandbox" size="sm" disabled={disabled} />
        </SettingsRow>
      </SettingsList>
    );
  },
  examples: {},
});
