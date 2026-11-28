import { useId } from 'react';
import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Pagination, type PaginationProps } from './pagination.tsx';

// Each generated case renders its own landmark, so the label is made unique to keep landmarks distinguishable.
function CaseNav(props: Partial<PaginationProps>) {
  const label = `Pagination ${useId()}`;
  return <Pagination aria-label={label} pageCount={12} defaultValue={2} {...props} />;
}

const fixture: Fixture = defineFixture({
  id: 'pagination',
  render: props => <CaseNav {...(props as Partial<PaginationProps>)} />,
  examples: {
    pagination: () => (
      <Pagination pageCount={12} value={2} />
    ),
    'pagination-icon-steps': () => (
      <>
        <Pagination aria-label="Pagination, text steps" pageCount={12} value={2} />
        <Pagination aria-label="Pagination, icon steps" pageCount={12} value={2} stepLabel="icon" />
      </>
    ),
  },
});
export default fixture;
