import { House } from '../../icons/index.ts';
import { defineFixture, without } from '../../lib/fixture.ts';
import { Breadcrumb, BreadcrumbCurrent, BreadcrumbEllipsis, BreadcrumbItem, type BreadcrumbProps } from './breadcrumb.tsx';

export default defineFixture({
  id: 'breadcrumb',
  render: props => (
    <Breadcrumb aria-label="Breadcrumb" {...(without(props, 'onPressedChange') as Partial<BreadcrumbProps>)}>
      <BreadcrumbItem href="#" icon={<House />}>Home</BreadcrumbItem>
      <BreadcrumbItem href="#">Pricing refresh</BreadcrumbItem>
      <BreadcrumbItem href="#">Pages</BreadcrumbItem>
      <BreadcrumbCurrent>Pricing / Desktop</BreadcrumbCurrent>
    </Breadcrumb>
  ),
  examples: {
    trail: () => (
      <>
        <Breadcrumb aria-label="Breadcrumb">
          <BreadcrumbItem href="#" icon={<House />}>Home</BreadcrumbItem>
          <BreadcrumbItem href="#">Pricing refresh</BreadcrumbItem>
          <BreadcrumbItem href="#">Pages</BreadcrumbItem>
          <BreadcrumbCurrent>Pricing / Desktop</BreadcrumbCurrent>
        </Breadcrumb>
        <Breadcrumb aria-label="Breadcrumb">
          <BreadcrumbItem href="#">Home</BreadcrumbItem>
          <BreadcrumbEllipsis label="Show 3 more" />
          <BreadcrumbCurrent>Button / Primary</BreadcrumbCurrent>
        </Breadcrumb>
      </>
    ),
  },
});
