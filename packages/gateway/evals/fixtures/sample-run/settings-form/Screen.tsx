import { useState } from 'react';
import { Button, Checkbox, Field, Input, Select, SelectOption, Textarea } from '@caustic-ui/react';

export function SettingsForm() {
  const [displayName, setDisplayName] = useState('Mina Kang');
  const [email, setEmail] = useState('mina@orbit.co');
  const [bio, setBio] = useState('Designs the agent workspace.');
  const [role, setRole] = useState('editor');
  const [notifications, setNotifications] = useState(true);
  const [dirty, setDirty] = useState(false);

  return (
    <div className="grid max-w-dialog-md gap-16 p-16">
      <div className="grid gap-4">
        <h2 className="text-title-sm font-semibold text-text">Profile</h2>
        <p className="text-small text-text-secondary">
          These details appear next to your name in shared workspaces.
        </p>
      </div>

      <Field label="Display name">
        <Input
          value={displayName}
          onValueChange={(value) => {
            setDisplayName(value);
            setDirty(true);
          }}
        />
      </Field>

      <Field label="Email">
        <Input
          type="email"
          value={email}
          onValueChange={(value) => {
            setEmail(value);
            setDirty(true);
          }}
        />
      </Field>

      <Field label="Bio" hint="Up to 160 characters.">
        <Textarea
          rows={3}
          maxLength={160}
          value={bio}
          onValueChange={(value) => {
            setBio(value);
            setDirty(true);
          }}
        />
      </Field>

      <Field label="Role">
        <Select
          value={role}
          onValueChange={(value) => {
            setRole(value);
            setDirty(true);
          }}
        >
          <SelectOption value="admin">Admin</SelectOption>
          <SelectOption value="editor">Editor</SelectOption>
          <SelectOption value="viewer">Viewer</SelectOption>
        </Select>
      </Field>

      <div className="flex items-center justify-between gap-16">
        <div className="grid gap-2">
          <span className="text-body font-medium text-text">Email notifications</span>
          <span className="text-small text-text-secondary">
            Mentions and replies, sent once a day.
          </span>
        </div>
        <Checkbox
          aria-label="Email notifications"
          checked={notifications}
          onCheckedChange={(value) => {
            setNotifications(value === true);
            setDirty(true);
          }}
        />
      </div>

      <div className="flex justify-end">
        <Button tone="neutral" variant="solid" disabled={!dirty} onClick={() => setDirty(false)}>
          Save
        </Button>
      </div>
    </div>
  );
}
