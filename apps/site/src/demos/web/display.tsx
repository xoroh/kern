/**
 * Live demos: display, actions, and containment components.
 *
 * Every export named in the manifest is rendered here as real markup with its
 * real variants and states. Nothing is described in prose instead of shown.
 */
import {
  Avatar,
  Badge,
  Banner,
  BloomButton,
  BootIndicator,
  Button,
  ButtonGroup,
  Card,
  Chip,
  CircularProgress,
  EmptyState,
  ExtendedFab,
  Fab,
  FabMenu,
  FilterChipRow,
  IconButton,
  Kbd,
  KernErrorBoundary,
  Label,
  LinearProgress,
  LinkButton,
  ListItem,
  Loader,
  LoadingButton,
  LoadingIndicator,
  LoadingRegion,
  PageLoader,
  PulseButton,
  Separator,
  Skeleton,
  Text,
  ThemeToggle,
} from "@xoroh/kern";
import { Link, LinkProvider } from "@xoroh/kern/start";
import {
  Preview,
  PreviewGrid,
  PreviewStack,
  Row,
} from "../../components/preview/preview";
import { T_BODY_MD } from "../../domains/shared/systems/type-scale";

const Gear = (props: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 15.5A3.5 3.5 0 1 1 15.5 12 3.5 3.5 0 0 1 12 15.5m7.43-2.53a7.9 7.9 0 0 0 0-1.94l2.05-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7 7 0 0 0-1.67-.97l-.36-2.54a.5.5 0 0 0-.5-.42h-3.84a.5.5 0 0 0-.5.42l-.36 2.54a7.7 7.7 0 0 0-1.67.97l-2.39-.96a.5.5 0 0 0-.6.22L2.4 8.81a.5.5 0 0 0 .12.64l2.05 1.58a8 8 0 0 0 0 1.94l-2.05 1.58a.5.5 0 0 0-.12.64l1.92 3.32a.5.5 0 0 0 .6.22l2.39-.96c.52.4 1.08.72 1.67.97l.36 2.54a.5.5 0 0 0 .5.42h3.84a.5.5 0 0 0 .5-.42l.36-2.54a7 7 0 0 0 1.67-.97l2.39.96a.5.5 0 0 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64Z" />
  </svg>
);

const Plus = (props: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M11 13H5v-2h6V5h2v6h6v2h-6v6h-2Z" />
  </svg>
);

export function ButtonDemo() {
  return (
    <PreviewStack>
      <Preview
        label="variant — elevated · filled · tonal · outlined · text"
        span={3}
      >
        <Row>
          <Button variant="elevated">Elevated</Button>
          <Button variant="filled">Filled</Button>
          <Button variant="tonal">Tonal</Button>
          <Button variant="outlined">Outlined</Button>
          <Button variant="text">Text</Button>
        </Row>
      </Preview>
      <Preview
        label="action — destructive is color=danger, not a variant"
        span={3}
      >
        <Row>
          <Button color="danger">Delete</Button>
          <Button variant="outlined" color="danger">
            Discard
          </Button>
          <Button variant="tonal" color="danger">
            Remove
          </Button>
        </Row>
      </Preview>
      <Preview
        label="size — xs · sm · default · md · xl · lg · 2xl · 3xl · icon"
        span={3}
      >
        <Row>
          <Button size="xs">XS</Button>
          <Button size="sm">Small</Button>
          <Button>Default</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button size="2xl">2XL</Button>
          <Button size="icon" aria-label="Settings">
            <Gear />
          </Button>
        </Row>
      </Preview>
      <Preview label="shape — pill · rounded · square" span={3}>
        <Row>
          <Button shape="pill">Pill</Button>
          <Button shape="rounded">Rounded</Button>
          <Button shape="square">Square</Button>
        </Row>
      </Preview>
      <Preview label="state — disabled · loading · block" span={3}>
        <Row>
          <Button disabled>Disabled</Button>
          <Button variant="tonal" disabled>
            Disabled tonal
          </Button>
          <Button loading>Loading</Button>
        </Row>
      </Preview>
    </PreviewStack>
  );
}

export function ButtonGroupDemo() {
  return (
    <PreviewStack>
      <Preview label="orientation — horizontal" span={3}>
        <ButtonGroup>
          <Button variant="tonal">Left</Button>
          <Button variant="tonal">Middle</Button>
          <Button variant="tonal">Right</Button>
        </ButtonGroup>
      </Preview>
      <Preview label="orientation — vertical" span={3}>
        <ButtonGroup orientation="vertical">
          <Button variant="tonal">Top</Button>
          <Button variant="tonal">Bottom</Button>
        </ButtonGroup>
      </Preview>
    </PreviewStack>
  );
}

export function FabDemo() {
  return (
    <PreviewStack>
      <Preview
        label="size — small · default · md · medium · large (M3's FAB axis)"
        span={3}
      >
        <Row>
          <Fab size="sm">
            <Plus />
            Compose
          </Fab>
          <Fab>
            <Plus />
            Compose
          </Fab>
          <Fab size="md" aria-label="Compose">
            <Plus />
          </Fab>
          <Fab size="large" aria-label="Compose">
            <Plus />
          </Fab>
        </Row>
      </Preview>
      <Preview
        label="color — surface · primary · secondary · tertiary"
        span={3}
      >
        <Row>
          <Fab color="surface" aria-label="Compose">
            <Plus />
          </Fab>
          <Fab color="primary" aria-label="Compose">
            <Plus />
          </Fab>
          <Fab color="secondary" aria-label="Compose">
            <Plus />
          </Fab>
          <Fab color="tertiary" aria-label="Compose">
            <Plus />
          </Fab>
        </Row>
      </Preview>
      <Preview
        label="color — expressive fills · primary-fill · secondary-fill · tertiary-fill"
        span={3}
      >
        <Row>
          <Fab color="primary-fill" aria-label="Compose">
            <Plus />
          </Fab>
          <Fab color="secondary-fill" aria-label="Compose">
            <Plus />
          </Fab>
          <Fab color="tertiary-fill" aria-label="Compose">
            <Plus />
          </Fab>
        </Row>
      </Preview>
      <Preview
        label="elevation — standard · lowered (level1, quieter)"
        span={3}
      >
        <Row>
          <Fab aria-label="Compose">
            <Plus />
          </Fab>
          <Fab lowered aria-label="Compose">
            <Plus />
          </Fab>
        </Row>
      </Preview>
      <Preview label="form — extended · icon only" span={3}>
        <Row>
          <Fab>
            <Plus />
            Compose
          </Fab>
          <Fab size="icon" aria-label="Add">
            <Plus />
          </Fab>
        </Row>
      </Preview>
    </PreviewStack>
  );
}

export function PulseButtonDemo() {
  return (
    <PreviewStack>
      <Preview
        label="PulseButton — shape-stable spring pulse (filled · tonal · outlined · elevated · text)"
        span={3}
      >
        <Row>
          <PulseButton variant="filled" icon={<Plus />}>
            Confirm order
          </PulseButton>
          <PulseButton variant="tonal">Save draft</PulseButton>
          <PulseButton variant="outlined" shape="square">
            Square locked
          </PulseButton>
          <PulseButton variant="elevated">Elevated pulse</PulseButton>
          <PulseButton variant="text">Learn more</PulseButton>
        </Row>
      </Preview>
      <Preview
        label="toggle & danger — locked silhouette across binary selection"
        span={3}
      >
        <Row>
          <PulseButton toggle defaultPressed variant="filled">
            Pinned
          </PulseButton>
          <PulseButton toggle variant="tonal" shape="square">
            Filter active
          </PulseButton>
          <PulseButton color="danger" variant="filled">
            Delete
          </PulseButton>
        </Row>
      </Preview>
    </PreviewStack>
  );
}

export function BloomButtonDemo() {
  return (
    <PreviewStack>
      <Preview
        label="BloomButton — shape-stable press bloom (filled · tonal · outlined · elevated · text)"
        span={3}
      >
        <Row>
          <BloomButton variant="filled" icon={<Plus />}>
            Confirm order
          </BloomButton>
          <BloomButton variant="tonal">Save draft</BloomButton>
          <BloomButton variant="outlined" shape="square">
            Square locked
          </BloomButton>
          <BloomButton variant="elevated">Elevated bloom</BloomButton>
          <BloomButton variant="text">Learn more</BloomButton>
        </Row>
      </Preview>
      <Preview
        label="determinate loading & toggle — silhouette never morphs"
        span={3}
      >
        <Row>
          <BloomButton variant="filled" loading loadingValue={0.5}>
            Uploading
          </BloomButton>
          <BloomButton toggle defaultPressed variant="tonal" shape="square">
            Filter active
          </BloomButton>
          <BloomButton color="danger" variant="filled">
            Delete
          </BloomButton>
        </Row>
      </Preview>
    </PreviewStack>
  );
}

export function LoadingButtonDemo() {
  return (
    <Preview label="loading — embedded progress, interaction blocked" span={3}>
      <Row>
        <LoadingButton loading>Save</LoadingButton>
        <LoadingButton loading value={0.6} variant="tonal">
          Uploading
        </LoadingButton>
        <LoadingButton>Save</LoadingButton>
      </Row>
    </Preview>
  );
}

export function TextDemo() {
  return (
    <Preview label="variant — body · label · title · headline" span={3}>
      <div className="flex w-full flex-col items-start gap-2 text-left">
        <Text variant="headline">Headline small</Text>
        <Text variant="title">Title large</Text>
        <Text variant="label">Label large</Text>
        <Text variant="body">Body medium — the M3 default.</Text>
      </div>
    </Preview>
  );
}

export function BadgeDemo() {
  return (
    <Preview label="variant — count · dot">
      <Row>
        <Badge>7</Badge>
        <Badge aria-label="3 unread">3</Badge>
        <Badge variant="dot" aria-label="New activity" />
      </Row>
    </Preview>
  );
}

export function ChipDemo() {
  return (
    <PreviewStack>
      <Preview label="variant — assist · suggestion" span={3}>
        <Row>
          <Chip>Assist chip</Chip>
          <Chip variant="suggestion">Suggestion</Chip>
        </Row>
      </Preview>
      <Preview label="variant — filter (click a chip to toggle)" span={3}>
        <Row>
          <Chip variant="filter" defaultValue>
            All
          </Chip>
          <Chip variant="filter">Unread</Chip>
          <Chip variant="filter">Starred</Chip>
        </Row>
      </Preview>
      <Preview label="state — disabled">
        <Chip disabled>Disabled</Chip>
      </Preview>
    </PreviewStack>
  );
}

export function CardDemo() {
  return (
    <PreviewGrid>
      {(["filled", "outlined", "elevated"] as const).map((variant) => (
        <Preview key={variant} label={`variant — ${variant}`}>
          <Card variant={variant} className="w-full max-w-56 p-6 text-left">
            <p className="m-0">Card content</p>
            <p
              className={`m-0 mt-1 ${T_BODY_MD} text-(--sys-color-on-surface-variant)`}
            >
              Cards group related content.
            </p>
          </Card>
        </Preview>
      ))}
    </PreviewGrid>
  );
}

export function AvatarDemo() {
  return (
    <PreviewGrid>
      {(["sm", "default", "lg"] as const).map((size) => (
        <Preview key={size} label={`size — ${size}`}>
          <Avatar.Root size={size}>
            <Avatar.Fallback delay={0}>KO</Avatar.Fallback>
          </Avatar.Root>
        </Preview>
      ))}
      <Preview label="Avatar.Image + Avatar.Fallback" span={3}>
        <Avatar.Root size="lg">
          <Avatar.Image
            src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 56 56'%3E%3Crect width='56' height='56' fill='%23475569'/%3E%3Ccircle cx='28' cy='22' r='9' fill='%23a5b4fc'/%3E%3Cpath d='M10 56a18 18 0 0 1 36 0Z' fill='%23a5b4fc'/%3E%3C/svg%3E"
            alt="Portrait"
          />
          <Avatar.Fallback delay={0}>KO</Avatar.Fallback>
        </Avatar.Root>
      </Preview>
    </PreviewGrid>
  );
}

export function KbdDemo() {
  return (
    <Preview label="Kbd — semantic key markup">
      <Row>
        <span className={`flex items-center gap-1 ${T_BODY_MD}`}>
          <Kbd>Ctrl</Kbd>
          <span>+</span>
          <Kbd>K</Kbd>
        </span>
      </Row>
    </Preview>
  );
}

export function LabelDemo() {
  return (
    <Preview label="Label">
      <Label className={`${T_BODY_MD}`}>Email address</Label>
    </Preview>
  );
}

export function SeparatorDemo() {
  return (
    <Preview label="Separator" span={3}>
      <div className="flex w-full max-w-xs flex-col items-center gap-3">
        <span className={`${T_BODY_MD}`}>Above</span>
        <Separator className="w-full" />
        <span className={`${T_BODY_MD}`}>Below</span>
      </div>
    </Preview>
  );
}

export function SkeletonDemo() {
  return (
    <Preview label="Skeleton" span={3}>
      <div className="flex w-full max-w-xs flex-col gap-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </Preview>
  );
}

export function ListItemDemo() {
  return (
    <Preview label="headline · supporting · leading · trailing" span={3}>
      <ul className="w-full max-w-sm divide-y divide-(--sys-color-outline-variant)">
        <ListItem
          headline="Inbox"
          supporting="12 unread"
          leading={
            <Avatar.Root size="sm">
              <Avatar.Fallback delay={0}>IN</Avatar.Fallback>
            </Avatar.Root>
          }
          trailing={<Badge>12</Badge>}
        />
        <ListItem
          headline="Sent"
          supporting="Last 7 days"
          leading={
            <Avatar.Root size="sm">
              <Avatar.Fallback delay={0}>SE</Avatar.Fallback>
            </Avatar.Root>
          }
        />
      </ul>
    </Preview>
  );
}

export function EmptyStateDemo() {
  return (
    <PreviewStack>
      <Preview label="with visual, description and action" span={3}>
        <EmptyState
          visual={<Gear className="size-8" />}
          title="No messages yet"
          description="Compose a message and it will show up here."
          action={<Button variant="tonal">Compose</Button>}
        />
      </Preview>
      <Preview label="title only" span={3}>
        <EmptyState title="Nothing to review" />
      </Preview>
    </PreviewStack>
  );
}

export function BannerDemo() {
  return (
    <PreviewStack>
      <Preview label="variant — info · success · warning · error" span={3}>
        <div className="flex w-full max-w-lg flex-col gap-2">
          {(["info", "success", "warning", "error"] as const).map((variant) => (
            <Banner key={variant} variant={variant}>
              A {variant} banner carries one message.
            </Banner>
          ))}
        </div>
      </Preview>
      <Preview label="dismissible" span={3}>
        <div className="w-full max-w-lg">
          <Banner variant="warning" onDismiss={() => {}}>
            Dismissible banners pass onDismiss.
          </Banner>
        </div>
      </Preview>
    </PreviewStack>
  );
}

export function LoaderDemo() {
  return (
    <Preview label="size — sm · default · lg">
      <Row>
        <Loader size="sm" label="Loading" />
        <Loader label="Loading" />
        <Loader size="lg" label="Loading" />
      </Row>
    </Preview>
  );
}

export function LinearProgressDemo() {
  return (
    <PreviewStack>
      <Preview label="value 0.25" span={3}>
        <div className="w-full max-w-sm">
          <LinearProgress value={0.25} label="Uploading" />
        </div>
      </Preview>
      <Preview label="value 0.75" span={3}>
        <div className="w-full max-w-sm">
          <LinearProgress value={0.75} label="Almost done" />
        </div>
      </Preview>
      <Preview label="wavy — expressive indicator" span={3}>
        <div className="w-full max-w-sm">
          <LinearProgress value={0.6} label="Syncing" wavy />
        </div>
      </Preview>
      <Preview label="stop — end marker" span={3}>
        <div className="w-full max-w-sm">
          <LinearProgress value={0.6} label="Syncing" stop />
        </div>
      </Preview>
    </PreviewStack>
  );
}

export function CircularProgressDemo() {
  return (
    <PreviewStack>
      <Preview label="determinate — value 0.75" span={3}>
        <Row>
          <CircularProgress value={0.75} label="75 percent" />
        </Row>
      </Preview>
      <Preview label="indeterminate — omit value" span={3}>
        <Row>
          <CircularProgress label="Loading" />
        </Row>
      </Preview>
    </PreviewStack>
  );
}

export function PageLoaderDemo() {
  return (
    <Preview label="PageLoader — centred in-content loading surface" span={3}>
      <div className="h-64 w-full overflow-hidden rounded-(--sys-shape-corner-small) border border-(--sys-color-outline-variant)">
        <PageLoader label="Loading components" className="min-h-64" />
      </div>
    </Preview>
  );
}

export function BootIndicatorDemo() {
  return (
    <Preview label="BootIndicator — tone surface · tone inverse" span={3}>
      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="h-56 overflow-hidden rounded-(--sys-shape-corner-small) border border-(--sys-color-outline-variant)">
          <BootIndicator signature="Xoroh" className="min-h-56" />
        </div>
        <div className="h-56 overflow-hidden rounded-(--sys-shape-corner-small)">
          <BootIndicator tone="inverse" className="min-h-56" />
        </div>
      </div>
    </Preview>
  );
}

export function IconButtonDemo() {
  return (
    <PreviewStack>
      <Preview
        label="IconButton — variant: standard · filled · tonal · outlined"
        span={3}
      >
        <Row>
          <IconButton
            label="Add"
            variant="standard"
            icon={<Plus className="size-5" />}
          />
          <IconButton
            label="Add"
            variant="filled"
            icon={<Plus className="size-5" />}
          />
          <IconButton
            label="Add"
            variant="tonal"
            icon={<Plus className="size-5" />}
          />
          <IconButton
            label="Add"
            variant="outlined"
            icon={<Plus className="size-5" />}
          />
        </Row>
      </Preview>
      <Preview
        label="IconButton — width (narrow · default · wide) · shape (round · square) · toggle"
        span={3}
      >
        <Row>
          <IconButton
            label="Narrow"
            variant="tonal"
            width="narrow"
            icon={<Plus className="size-5" />}
          />
          <IconButton
            label="Default"
            variant="tonal"
            width="default"
            icon={<Plus className="size-5" />}
          />
          <IconButton
            label="Wide"
            variant="tonal"
            width="wide"
            icon={<Plus className="size-5" />}
          />
          <IconButton
            label="Square"
            variant="outlined"
            shape="square"
            icon={<Plus className="size-5" />}
          />
          <IconButton
            label="Toggle"
            variant="filled"
            toggle
            defaultPressed
            icon={<Plus className="size-5" />}
            selectedIcon={<Gear className="size-5" />}
          />
        </Row>
      </Preview>
    </PreviewStack>
  );
}

export function ExtendedFabDemo() {
  return (
    <Preview label="ExtendedFab — label + icon, collapsible" span={3}>
      <Row>
        <ExtendedFab label="Create" icon={<Plus className="size-5" />} />
        <ExtendedFab label="Create" icon={<Plus className="size-5" />} value />
      </Row>
    </Preview>
  );
}

export function FabMenuDemo() {
  return (
    <Preview label="FabMenu — speed-dial actions" span={3}>
      <FabMenu
        label="Actions"
        icon={<Plus className="size-5" />}
        actions={[
          { key: "create", label: "Create", onSelect: () => {} },
          { key: "upload", label: "Upload", onSelect: () => {} },
        ]}
      />
    </Preview>
  );
}

export function FilterChipRowDemo() {
  return (
    <Preview label="FilterChipRow — multi-select group" span={3}>
      <div className="w-full max-w-sm">
        <FilterChipRow
          label="Filters"
          defaultValue={["open"]}
          options={[
            { value: "open", label: "Open" },
            { value: "closed", label: "Closed" },
            { value: "draft", label: "Draft" },
          ]}
        />
      </div>
    </Preview>
  );
}

export function LinkDemo() {
  return (
    <Preview label="Link — router seam + button treatment" span={3}>
      <div className="flex w-full flex-col gap-2">
        <LinkProvider
          component={({ to, href, ...props }) => (
            <a href={href ?? to} {...props} />
          )}
        >
          <Link to="/components">Component catalog</Link>
        </LinkProvider>
        <LinkButton href="/docs/getting-started">Get started</LinkButton>
      </div>
    </Preview>
  );
}

export function LoadingIndicatorDemo() {
  return (
    <Preview label="LoadingIndicator — size: sm · default · lg" span={3}>
      <Row>
        <LoadingIndicator size="sm" label="Small" />
        <LoadingIndicator label="Default" showLabel />
        <LoadingIndicator size="lg" label="Large" />
      </Row>
    </Preview>
  );
}

export function LoadingRegionDemo() {
  return (
    <PreviewStack>
      <Preview label="LoadingRegion — loading" span={3}>
        <LoadingRegion loading label="Dashboard">
          <p className={`m-0 ${T_BODY_MD}`}>Dashboard content.</p>
        </LoadingRegion>
      </Preview>
      <Preview label="LoadingRegion — ready" span={3}>
        <LoadingRegion loading={false} label="Dashboard">
          <p className={`m-0 ${T_BODY_MD}`}>Dashboard content.</p>
        </LoadingRegion>
      </Preview>
    </PreviewStack>
  );
}

export function KernErrorBoundaryDemo() {
  return (
    <Preview label="KernErrorBoundary — fallback on throw" span={3}>
      <KernErrorBoundary
        fallback={({ error }) => (
          <p className={`m-0 ${T_BODY_MD}`}>
            Caught: {(error as Error).message}
          </p>
        )}
      >
        <p className={`m-0 ${T_BODY_MD}`}>Healthy content renders untouched.</p>
      </KernErrorBoundary>
    </Preview>
  );
}

export function ThemeToggleDemo() {
  return (
    <Preview label="ThemeToggle — destination-named light/dark toggle" span={3}>
      <Row>
        <ThemeToggle />
      </Row>
    </Preview>
  );
}
