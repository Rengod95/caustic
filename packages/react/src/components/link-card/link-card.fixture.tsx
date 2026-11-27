import { FileUp, MessageCircle, Plus } from '../../icons/index.ts';
import { defineFixture } from '../../lib/fixture.ts';
import { Avatar } from '../avatar/avatar.tsx';
import { Badge } from '../badge/badge.tsx';
import { Card, CardBody, CardDescription, CardFooter, CardHeader, CardHeading, CardIcon, CardMeta, CardSpacer, CardTitle, CardTrailing } from '../card/card.tsx';
import { LinkCard, LinkCardArrow, type LinkCardProps } from './link-card.tsx';

const grid = 'grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,calc(var(--spacing)*260)),1fr))] items-start gap-14';

function NewProject(props: LinkCardProps) {
  return (
    <LinkCard {...(props.as === 'button' ? {} : { href: '#' })} {...props}>
      <CardHeader><CardIcon><Plus /></CardIcon><CardSpacer /><LinkCardArrow /></CardHeader>
      <CardBody><CardTitle className="leading-[inherit]">New project</CardTitle><p>Start blank or from a theme.</p></CardBody>
    </LinkCard>
  );
}

export default defineFixture({
  id: 'link-card',
  frame: children => <div className="w-320 bg-surface">{children}</div>,
  render: props => <NewProject {...(props as LinkCardProps)} />,
  examples: {
    'link-card': () => (
      <div className="grid gap-14">
        <div className={grid}>
          <NewProject />
          <LinkCard href="#">
            <CardHeader><CardIcon><FileUp /></CardIcon><CardSpacer /><LinkCardArrow /></CardHeader>
            <CardBody><CardTitle className="leading-[inherit]">Import</CardTitle><p>URL, HTML, JSX or Figma.</p></CardBody>
          </LinkCard>
          <LinkCard as="button" variant="outline" onClick={() => {}}>
            <CardHeader>
              <CardHeading><CardTitle>Run in place</CardTitle><CardDescription>A button card runs its action.</CardDescription></CardHeading>
              <LinkCardArrow />
            </CardHeader>
          </LinkCard>
        </div>
        <div className={grid}>
          <LinkCard href="#">
            <CardHeader>
              <CardHeading><CardTitle>Orbit Pay · Pricing</CardTitle><CardDescription>4 frames · edited 2m ago</CardDescription></CardHeading>
              <CardTrailing><Badge tone="success">AA</Badge></CardTrailing>
            </CardHeader>
            <CardFooter>
              <div className="flex [&>*]:shadow-[0_0_0_2px_var(--cs-color-surface)] [&>*+*]:-ml-6"><Avatar name="Mina Kim" color="coral" /><Avatar name="Caustic" kind="agent" /></div>
              <CardSpacer />
              <CardMeta><MessageCircle />3</CardMeta>
            </CardFooter>
          </LinkCard>
          <Card variant="soft">
            <CardHeader><CardHeading><CardTitle>Not a link</CardTitle><CardDescription>A plain Card does not react to the pointer.</CardDescription></CardHeading></CardHeader>
          </Card>
        </div>
      </div>
    ),
  },
});
