import { actionIcons } from './actions.ts';
import { aiAgenticIcons } from './ai-agentic.ts';
import { billingMeteringIcons } from './billing-metering.ts';
import { communicationUiIcons } from './communication-ui.ts';
import { dataOpsIcons } from './data-ops.ts';
import { devObservabilityIcons } from './dev-observability.ts';
import { editorCompatIcons } from './editor-compat.ts';
import { fileIcons } from './files.ts';
import { identityGovernanceIcons } from './identity-governance.ts';
import { navigationIcons } from './navigation.ts';
import { statusIcons } from './status.ts';
import type { IconDef } from '../types.ts';

export const ALL_ICON_DEFS: readonly IconDef[] = [
  ...navigationIcons,
  ...actionIcons,
  ...fileIcons,
  ...statusIcons,
  ...aiAgenticIcons,
  ...identityGovernanceIcons,
  ...billingMeteringIcons,
  ...dataOpsIcons,
  ...devObservabilityIcons,
  ...communicationUiIcons,
  ...editorCompatIcons,
];
