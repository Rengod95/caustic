// Gateway findings. Two gates: G0 (foundation, once per run) and G2 (static source rules, per component).
export type Gate = 'G0' | 'G2';
export interface Finding {
  gate: Gate;
  check: string;
  blocking: boolean;
  message: string;
  expected?: string;
  actual?: string;
  where?: string | undefined;          // file:line, slot or case
  fix?: string;            // one-line direction
  artifact?: string;       // path to a diff image or log
}

export class Collector {
  findings: Finding[] = [];
  constructor(public id: string) {}
  fail(f: Omit<Finding, 'blocking'> & { blocking?: boolean }): void { this.findings.push({ blocking: true, ...f }); }
  warn(f: Omit<Finding, 'blocking'>): void { this.findings.push({ ...f, blocking: false }); }
  get blocking(): Finding[] { return this.findings.filter(f => f.blocking); }
}
