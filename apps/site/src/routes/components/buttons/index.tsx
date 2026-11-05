/**
 * `/components/buttons` — The Buttons Family Hub.
 *
 * Minimalist, visual-first M3 family overview page for all button components
 * in `@xoroh/kern` and `@xoroh/kern-native`, organized with M3 section tabs:
 *
 *   1. Overview & Playground (default): Interactive live button configurator
 *      with 1-click copyable JSX + visual cards for all 10 button family
 *      members (each rendering the real component + 1-click code copy + link
 *      to `/components/buttons/<slug>`).
 *   2. Variants & Sizes: Side-by-side M3 Expressive visual comparison of
 *      corner-morphing `Button` vs shape-locked `PulseButton`, the 6-step
 *      size ladder (`xs` -> `xl`), and the 5×2 variant/color grid.
 *   3. Specs & Tokens: Concise M3 Expressive size/shape/role token tables
 *      and decision matrix ("Which button should I use?").
 *   4. LLM & Quick Copy: 1-click copyable Markdown specification and minimal
 *      JSX recipes for AI agents and developers.
 */
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Button,
  type ButtonColor,
  ButtonGroup,
  type ButtonShape,
  type ButtonSize,
  type ButtonVariant,
  cn,
  ExtendedFab,
  Fab,
  FabMenu,
  IconButton,
  LoadingButton,
  PulseButton,
  SegmentedButton,
  SplitButton,
} from "@xoroh/kern";
import { Icon } from "@xoroh/kern-icons";
import { type ReactNode, useState } from "react";
import { CopyMarkdownButton } from "../../../components/chrome/copy-markdown-button";
import { Breadcrumbs } from "../../../domains/shared/chrome/docs-shell-parts";
import { PageCard } from "../../../domains/shared/chrome/page-card";
import { SiteLayout } from "../../../domains/shared/chrome/site-layout";
import { routeHead } from "../../../domains/shared/systems/seo";
import {
  T_BODY,
  T_BODY_MD,
  T_BODY_SM,
  T_CODE,
  T_KICKER,
  T_LABEL,
  T_LABEL_LG,
  T_PAGE,
  T_SECTION,
  T_SUB,
} from "../../../domains/shared/systems/type-scale";
import {
  CARD,
  FOCUS_RING,
  INK,
  INK_SOFT,
  PILL_ACTIVE,
  STAGE,
  STATE_LAYERS,
  TRANSITION,
} from "../../../domains/shared/systems/ui";
import { COPY_BUTTON_CLASS } from "../../../showcase/copy-button";
import {
  BUTTONS_FAMILY,
  type ComponentFamilyMemberSpec,
  llmMarkdownForFamily,
} from "../../../systems/component-families";

export const Route = createFileRoute("/components/buttons/")({
  head: () => routeHead("Buttons Family · Components", BUTTONS_FAMILY.oneLiner),
  component: ButtonsFamilyHubPage,
});

type HubTabId = "overview" | "visuals" | "specs" | "llm";

const HUB_TABS: { id: HubTabId; label: string; icon: string }[] = [
  { id: "overview", label: "Overview & Playground", icon: "widgets" },
  { id: "visuals", label: "Variants & Sizes", icon: "tune" },
  { id: "specs", label: "Specs & Tokens", icon: "straighten" },
  { id: "llm", label: "LLM & Quick Copy", icon: "content-copy" },
];

const SIZES: {
  size: ButtonSize;
  height: string;
  iconPx: string;
  padding: string;
  squareRadius: string;
  pressedRadius: string;
}[] = [
  {
    size: "xs",
    height: "32px",
    iconPx: "16px",
    padding: "12px",
    squareRadius: "8px",
    pressedRadius: "8px",
  },
  {
    size: "sm",
    height: "36px",
    iconPx: "18px",
    padding: "14px",
    squareRadius: "8px",
    pressedRadius: "8px",
  },
  {
    size: "default",
    height: "40px",
    iconPx: "18px",
    padding: "16px",
    squareRadius: "12px",
    pressedRadius: "8px",
  },
  {
    size: "md",
    height: "48px",
    iconPx: "20px",
    padding: "20px",
    squareRadius: "12px",
    pressedRadius: "12px",
  },
  {
    size: "lg",
    height: "56px",
    iconPx: "24px",
    padding: "24px",
    squareRadius: "16px",
    pressedRadius: "12px",
  },
  {
    size: "xl",
    height: "96px",
    iconPx: "32px",
    padding: "48px",
    squareRadius: "28px",
    pressedRadius: "16px",
  },
];

const VARIANTS: ButtonVariant[] = [
  "filled",
  "tonal",
  "elevated",
  "outlined",
  "text",
];

const COLORS: ButtonColor[] = ["primary", "danger"];
const SHAPES: ButtonShape[] = ["pill", "rounded", "square"];

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

function CopyCodePill({
  code,
  label = "Copy JSX",
}: {
  code: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        if (await copyToClipboard(code)) {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1400);
        }
      }}
      className={COPY_BUTTON_CLASS}
      title={`Copy: ${code}`}
    >
      <Icon name={copied ? "check" : "content-copy"} size={14} />
      <span>{copied ? "Copied" : label}</span>
    </button>
  );
}

function FamilyMemberLivePreview({ slug }: { slug: string }): ReactNode {
  switch (slug) {
    case "button":
      return (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <Button variant="filled" icon={<Icon name="check" />}>
            Filled
          </Button>
          <Button variant="tonal">Tonal</Button>
          <Button variant="outlined">Outlined</Button>
        </div>
      );
    case "pulse-button":
      return (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <PulseButton variant="filled" icon={<Icon name="bolt" />}>
            Pulse Filled
          </PulseButton>
          <PulseButton variant="tonal">Pulse Tonal</PulseButton>
        </div>
      );
    case "icon-button":
      return (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <IconButton
            variant="filled"
            label="Favorite"
            icon={<Icon name="favorite" filled />}
          />
          <IconButton
            variant="tonal"
            label="Edit"
            icon={<Icon name="edit" />}
          />
          <IconButton
            variant="outlined"
            label="Share"
            icon={<Icon name="share" />}
          />
          <IconButton
            variant="standard"
            label="Settings"
            icon={<Icon name="settings" />}
          />
        </div>
      );
    case "split-button":
      return (
        <SplitButton
          variant="filled"
          label="Send email"
          icon={<Icon name="send" />}
          onClick={() => {}}
          actions={[
            { key: "schedule", label: "Schedule send" },
            { key: "draft", label: "Save draft" },
          ]}
        />
      );
    case "button-group":
      return (
        <ButtonGroup variant="connected" aria-label="View options">
          <Button variant="tonal">Day</Button>
          <Button variant="filled">Week</Button>
          <Button variant="tonal">Month</Button>
        </ButtonGroup>
      );
    case "segmented-button":
      return (
        <SegmentedButton.Root aria-label="View" defaultValue={["day"]}>
          <SegmentedButton.Item value="day">Day</SegmentedButton.Item>
          <SegmentedButton.Item value="week">Week</SegmentedButton.Item>
          <SegmentedButton.Item value="month">Month</SegmentedButton.Item>
        </SegmentedButton.Root>
      );
    case "fab":
      return (
        <div className="flex items-center justify-center gap-3">
          <Fab size="sm" color="secondary" aria-label="Add">
            <Icon name="add" />
          </Fab>
          <Fab size="icon" color="primary" aria-label="Create">
            <Icon name="edit" />
          </Fab>
        </div>
      );
    case "extended-fab":
      return <ExtendedFab icon={<Icon name="add" />} label="New task" />;
    case "fab-menu":
      return (
        <FabMenu
          label="Create"
          icon={<Icon name="add" />}
          actions={[
            {
              key: "doc",
              label: "Document",
              icon: <Icon name="description" />,
            },
            { key: "folder", label: "Folder", icon: <Icon name="folder" /> },
          ]}
        />
      );
    case "loading-button":
      return (
        <div className="flex items-center justify-center gap-2.5">
          <LoadingButton loading>Saving…</LoadingButton>
          <LoadingButton loading={false} variant="tonal">
            Ready
          </LoadingButton>
        </div>
      );
    default:
      return <Button>{slug}</Button>;
  }
}

function FamilyMemberCard({ member }: { member: ComponentFamilyMemberSpec }) {
  return (
    <article
      className={`${CARD} flex flex-col justify-between gap-4 p-5 ${TRANSITION}`}
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <Link
            to="/components/buttons/$component"
            params={{ component: member.slug }}
            className={`m-0 ${T_SUB} ${INK} no-underline hover:underline ${FOCUS_RING}`}
          >
            {member.label}
          </Link>
          <Link
            to="/components/buttons/$component"
            params={{ component: member.slug }}
            className={`rounded-full bg-(--sys-color-surface-container-high) px-2.5 py-1 font-mono ${T_LABEL} text-(--sys-color-primary) no-underline hover:bg-(--sys-color-secondary-container) ${TRANSITION} ${FOCUS_RING}`}
          >
            Open docs →
          </Link>
        </div>
        <p className={`m-0 ${T_BODY_SM} ${INK_SOFT}`}>{member.summary}</p>
      </div>

      <div className={`${STAGE} flex min-h-28 items-center justify-center p-4`}>
        <FamilyMemberLivePreview slug={member.slug} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-(--sys-shape-corner-small) bg-(--sys-color-surface) px-3 py-2">
        <code className={`truncate font-mono ${T_CODE} ${INK_SOFT}`}>
          {member.minimalCode}
        </code>
        <CopyCodePill code={member.minimalCode} label="Copy" />
      </div>
    </article>
  );
}

function ButtonsFamilyHubPage() {
  const [activeTab, setActiveTab] = useState<HubTabId>("overview");

  // Interactive Playground state
  const [engine, setEngine] = useState<"button" | "pulse">("button");
  const [variant, setVariant] = useState<ButtonVariant>("filled");
  const [size, setSize] = useState<ButtonSize>("md");
  const [color, setColor] = useState<ButtonColor>("primary");
  const [shape, setShape] = useState<ButtonShape>("pill");
  const [withIcon, setWithIcon] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [disabled, setDisabled] = useState<boolean>(false);
  const [selected, setSelected] = useState<boolean>(false);
  const [llmCopied, setLlmCopied] = useState(false);

  const ActiveButton = engine === "button" ? Button : PulseButton;
  const componentName = engine === "button" ? "Button" : "PulseButton";

  const snippetProps = [
    variant !== "filled" ? `variant="${variant}"` : null,
    size !== "default" ? `size="${size}"` : null,
    color !== "primary" ? `color="${color}"` : null,
    engine === "button" && shape !== "pill" ? `shape="${shape}"` : null,
    withIcon ? `icon={<Icon name="bolt" />}` : null,
    loading ? "loading" : null,
    disabled ? "disabled" : null,
    engine === "button" && selected ? "toggle selected" : null,
  ]
    .filter(Boolean)
    .join(" ");

  const playgroundCode = `<${componentName}${snippetProps ? ` ${snippetProps}` : ""}>Confirm action</${componentName}>`;
  const llmSpec = llmMarkdownForFamily(BUTTONS_FAMILY);

  return (
    <SiteLayout>
      <PageCard width="wide" gap={10}>
        <article className="flex flex-col gap-10" data-copy-md-root>
          {/* Minimalist Family Header */}
          <header className="flex flex-col gap-4">
            <Breadcrumbs
              items={[
                { label: "Components", href: "/components" },
                { label: "Buttons" },
              ]}
            />
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <span
                  className={`uppercase text-(--sys-color-primary) ${T_KICKER}`}
                >
                  Component Family · Material 3 Expressive
                </span>
                <h1 className={`m-0 ${T_PAGE} ${INK}`}>Buttons</h1>
                <p className={`m-0 max-w-[68ch] ${T_BODY} ${INK_SOFT}`}>
                  {BUTTONS_FAMILY.oneLiner}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    if (await copyToClipboard(llmSpec)) {
                      setLlmCopied(true);
                      window.setTimeout(() => setLlmCopied(false), 1500);
                    }
                  }}
                  className={COPY_BUTTON_CLASS}
                  title="Copy the complete Buttons family Markdown specification for an LLM"
                >
                  <Icon name={llmCopied ? "check" : "content-copy"} size={16} />
                  <span>
                    {llmCopied ? "Copied LLM Spec" : "Copy Family for LLM"}
                  </span>
                </button>
                <CopyMarkdownButton />
              </div>
            </div>

            {/* Quick Member Pill Strip — 1-click jump to any button */}
            <nav
              aria-label="Button family members"
              className="flex flex-wrap items-center gap-1.5 pt-1"
            >
              <span
                className={`mr-1 ${T_LABEL} uppercase text-(--sys-color-on-surface-variant)`}
              >
                Members:
              </span>
              {BUTTONS_FAMILY.members.map((m) => (
                <Link
                  key={m.slug}
                  to="/components/buttons/$component"
                  params={{ component: m.slug }}
                  className={`inline-flex min-h-8 items-center gap-1.5 rounded-full bg-(--sys-color-surface-container-low) px-3 py-1 no-underline ${T_BODY_SM} ${INK} hover:bg-(--sys-color-secondary-container) hover:text-(--sys-color-on-secondary-container) ${TRANSITION} ${FOCUS_RING}`}
                >
                  <span>{m.label}</span>
                </Link>
              ))}
            </nav>

            {/* M3 Section Tabs */}
            <div
              role="tablist"
              aria-label="Buttons family sections"
              className="flex w-fit flex-wrap items-center gap-1 rounded-full border border-(--sys-color-outline-variant) p-1"
            >
              {HUB_TABS.map((t) => {
                const active = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(t.id)}
                    className={cn(
                      `inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-(--sys-shape-corner-full) border-0 px-4 ${T_LABEL_LG} ${TRANSITION} ${FOCUS_RING}`,
                      active
                        ? PILL_ACTIVE
                        : `bg-transparent text-(--sys-color-on-surface-variant) ${STATE_LAYERS} hover:text-(--sys-color-on-surface)`,
                    )}
                  >
                    <Icon name={t.icon as "widgets"} size={16} />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </header>

          {/* TAB 1: Overview & Playground */}
          <div
            className={
              activeTab === "overview" ? "flex flex-col gap-10" : "hidden"
            }
          >
            {/* Interactive Minimalist Playground */}
            <section
              aria-labelledby="playground-heading"
              className={`${CARD} flex flex-col gap-5 p-6`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <h2
                    id="playground-heading"
                    className={`m-0 ${T_SECTION} ${INK}`}
                  >
                    Interactive Playground
                  </h2>
                  <p className={`m-0 ${T_BODY_SM} ${INK_SOFT}`}>
                    Test variants, sizes, colors, and press physics live — copy
                    the exact JSX in one click.
                  </p>
                </div>
                <CopyCodePill code={playgroundCode} label="Copy JSX" />
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div
                  className={`${STAGE} flex min-h-56 flex-col items-center justify-center gap-5 p-8 lg:col-span-7`}
                >
                  <ActiveButton
                    variant={variant}
                    size={size}
                    color={color}
                    {...(engine === "button"
                      ? { shape, toggle: selected, selected }
                      : {})}
                    icon={withIcon ? <Icon name="bolt" /> : undefined}
                    loading={loading}
                    disabled={disabled}
                  >
                    Confirm action
                  </ActiveButton>
                  <div className="flex w-full items-center justify-between gap-2 rounded-(--sys-shape-corner-small) bg-(--sys-color-surface) px-3.5 py-2">
                    <code
                      className={`overflow-x-auto font-mono ${T_CODE} ${INK}`}
                    >
                      {playgroundCode}
                    </code>
                    <CopyCodePill code={playgroundCode} label="Copy" />
                  </div>
                </div>

                <div className="flex flex-col justify-center gap-3.5 lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={`w-16 ${T_LABEL} ${INK_SOFT}`}>
                      Component
                    </span>
                    <Button
                      size="xs"
                      variant={engine === "button" ? "filled" : "outlined"}
                      onClick={() => setEngine("button")}
                    >
                      Button (morph)
                    </Button>
                    <Button
                      size="xs"
                      variant={engine === "pulse" ? "filled" : "outlined"}
                      onClick={() => setEngine("pulse")}
                    >
                      PulseButton (scale)
                    </Button>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={`w-16 ${T_LABEL} ${INK_SOFT}`}>
                      Variant
                    </span>
                    {VARIANTS.map((v) => (
                      <Button
                        key={v}
                        size="xs"
                        variant={variant === v ? "filled" : "outlined"}
                        onClick={() => setVariant(v)}
                      >
                        {v}
                      </Button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={`w-16 ${T_LABEL} ${INK_SOFT}`}>Size</span>
                    {SIZES.map((s) => (
                      <Button
                        key={s.size}
                        size="xs"
                        variant={size === s.size ? "filled" : "outlined"}
                        onClick={() => setSize(s.size)}
                      >
                        {s.size}
                      </Button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={`w-16 ${T_LABEL} ${INK_SOFT}`}>Color</span>
                    {COLORS.map((c) => (
                      <Button
                        key={c}
                        size="xs"
                        color={c}
                        variant={color === c ? "filled" : "outlined"}
                        onClick={() => setColor(c)}
                      >
                        {c}
                      </Button>
                    ))}
                  </div>

                  {engine === "button" ? (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={`w-16 ${T_LABEL} ${INK_SOFT}`}>
                        Shape
                      </span>
                      {SHAPES.map((sh) => (
                        <Button
                          key={sh}
                          size="xs"
                          variant={shape === sh ? "filled" : "outlined"}
                          onClick={() => setShape(sh)}
                        >
                          {sh}
                        </Button>
                      ))}
                    </div>
                  ) : null}

                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className={`w-16 ${T_LABEL} ${INK_SOFT}`}>Flags</span>
                    <Button
                      size="xs"
                      variant={withIcon ? "tonal" : "outlined"}
                      onClick={() => setWithIcon((v) => !v)}
                    >
                      Icon
                    </Button>
                    <Button
                      size="xs"
                      variant={loading ? "tonal" : "outlined"}
                      onClick={() => setLoading((v) => !v)}
                    >
                      Loading
                    </Button>
                    <Button
                      size="xs"
                      variant={disabled ? "tonal" : "outlined"}
                      onClick={() => setDisabled((v) => !v)}
                    >
                      Disabled
                    </Button>
                    {engine === "button" ? (
                      <Button
                        size="xs"
                        variant={selected ? "tonal" : "outlined"}
                        onClick={() => setSelected((v) => !v)}
                      >
                        Selected
                      </Button>
                    ) : null}
                  </div>
                </div>
              </div>
            </section>

            {/* All Button Family Members Grid */}
            <section
              aria-labelledby="all-buttons-heading"
              className="flex flex-col gap-5"
            >
              <div className="flex flex-col gap-1">
                <h2
                  id="all-buttons-heading"
                  className={`m-0 ${T_SECTION} ${INK}`}
                >
                  All Button Components ({BUTTONS_FAMILY.members.length})
                </h2>
                <p className={`m-0 ${T_BODY_SM} ${INK_SOFT}`}>
                  Every button in the family — live preview, minimal copyable
                  code, and dedicated component page.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {BUTTONS_FAMILY.members.map((member) => (
                  <FamilyMemberCard key={member.slug} member={member} />
                ))}
              </div>
            </section>
          </div>

          {/* TAB 2: Variants & Sizes */}
          <div
            className={
              activeTab === "visuals" ? "flex flex-col gap-10" : "hidden"
            }
          >
            <section
              aria-labelledby="morph-vs-pulse"
              className={`${CARD} flex flex-col gap-5 p-6`}
            >
              <div className="flex flex-col gap-1">
                <h2 id="morph-vs-pulse" className={`m-0 ${T_SECTION} ${INK}`}>
                  Button vs PulseButton (Press Physics)
                </h2>
                <p className={`m-0 ${T_BODY_SM} ${INK_SOFT}`}>
                  Press and hold each button below to compare M3 Expressive
                  corner morphing (`Button`) against shape-locked spring scaling
                  (`PulseButton`).
                </p>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className={`${STAGE} flex flex-col gap-4 p-6`}>
                  <div className="flex items-center justify-between">
                    <span className={`${T_LABEL_LG} ${INK}`}>
                      Button — Corner Morph
                    </span>
                    <code className={`font-mono ${T_CODE} ${INK_SOFT}`}>
                      pill → pressed radius
                    </code>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button size="md" icon={<Icon name="check" />}>
                      Press &amp; Hold
                    </Button>
                    <Button size="md" variant="tonal" shape="square">
                      Square Shape
                    </Button>
                  </div>
                </div>
                <div className={`${STAGE} flex flex-col gap-4 p-6`}>
                  <div className="flex items-center justify-between">
                    <span className={`${T_LABEL_LG} ${INK}`}>
                      PulseButton — Shape-Locked Pill
                    </span>
                    <code className={`font-mono ${T_CODE} ${INK_SOFT}`}>
                      rounded-full + scale(0.97)
                    </code>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <PulseButton size="md" icon={<Icon name="bolt" />}>
                      Press &amp; Hold
                    </PulseButton>
                    <PulseButton size="md" variant="tonal">
                      Tonal Pulse
                    </PulseButton>
                  </div>
                </div>
              </div>
            </section>

            <section
              aria-labelledby="size-ladder"
              className={`${CARD} flex flex-col gap-5 p-6`}
            >
              <div className="flex flex-col gap-1">
                <h2 id="size-ladder" className={`m-0 ${T_SECTION} ${INK}`}>
                  M3 Expressive Size Ladder
                </h2>
                <p className={`m-0 ${T_BODY_SM} ${INK_SOFT}`}>
                  All sizes (`xs`, `sm`, `default`, `md`, `lg`, `xl`) work
                  identically across `Button`, `PulseButton`, `IconButton`, and
                  `SplitButton`.
                </p>
              </div>
              <div className={`${STAGE} flex flex-wrap items-end gap-4 p-6`}>
                {SIZES.map((s) => (
                  <div key={s.size} className="flex flex-col items-start gap-2">
                    <Button size={s.size} icon={<Icon name="add" />}>
                      {s.size} ({s.height})
                    </Button>
                    <span className={`font-mono ${T_CODE} ${INK_SOFT}`}>
                      size="{s.size}"
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section
              aria-labelledby="variant-color-matrix"
              className={`${CARD} flex flex-col gap-5 p-6`}
            >
              <div className="flex flex-col gap-1">
                <h2
                  id="variant-color-matrix"
                  className={`m-0 ${T_SECTION} ${INK}`}
                >
                  5 Variants × 2 Semantic Colors
                </h2>
                <p className={`m-0 ${T_BODY_SM} ${INK_SOFT}`}>
                  Every variant (`filled`, `tonal`, `elevated`, `outlined`,
                  `text`) supports `primary` and `danger` roles.
                </p>
              </div>
              <div className={`${STAGE} overflow-x-auto p-6`}>
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-(--sys-color-outline-variant)">
                      <th className={`pb-3 pr-4 ${T_LABEL} ${INK_SOFT}`}>
                        Variant
                      </th>
                      {COLORS.map((c) => (
                        <th
                          key={c}
                          className={`pb-3 pr-4 capitalize ${T_LABEL} ${INK_SOFT}`}
                        >
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-(--sys-color-outline-variant)/40">
                    {VARIANTS.map((v) => (
                      <tr key={v}>
                        <td className={`py-3 pr-4 font-mono ${T_CODE} ${INK}`}>
                          {v}
                        </td>
                        {COLORS.map((c) => (
                          <td key={c} className="py-3 pr-4">
                            <Button variant={v} color={c} size="xs">
                              {v}
                            </Button>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* TAB 3: Specs & Tokens */}
          <div
            className={
              activeTab === "specs" ? "flex flex-col gap-10" : "hidden"
            }
          >
            <section
              aria-labelledby="token-specs-heading"
              className={`${CARD} flex flex-col gap-5 p-6`}
            >
              <h2
                id="token-specs-heading"
                className={`m-0 ${T_SECTION} ${INK}`}
              >
                M3 Expressive Size &amp; Corner Token Table
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-(--sys-color-outline-variant)">
                      <th className={`py-2.5 pr-4 ${T_LABEL} ${INK_SOFT}`}>
                        Size
                      </th>
                      <th className={`py-2.5 pr-4 ${T_LABEL} ${INK_SOFT}`}>
                        Height
                      </th>
                      <th className={`py-2.5 pr-4 ${T_LABEL} ${INK_SOFT}`}>
                        Icon
                      </th>
                      <th className={`py-2.5 pr-4 ${T_LABEL} ${INK_SOFT}`}>
                        Padding X
                      </th>
                      <th className={`py-2.5 pr-4 ${T_LABEL} ${INK_SOFT}`}>
                        Square Radius
                      </th>
                      <th className={`py-2.5 pr-4 ${T_LABEL} ${INK_SOFT}`}>
                        Pressed Radius
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-(--sys-color-outline-variant)/40">
                    {SIZES.map((s) => (
                      <tr key={s.size}>
                        <td
                          className={`py-2.5 pr-4 font-mono ${T_CODE} ${INK}`}
                        >
                          {s.size}
                        </td>
                        <td className={`py-2.5 pr-4 ${T_BODY_SM} ${INK}`}>
                          {s.height}
                        </td>
                        <td className={`py-2.5 pr-4 ${T_BODY_SM} ${INK_SOFT}`}>
                          {s.iconPx}
                        </td>
                        <td className={`py-2.5 pr-4 ${T_BODY_SM} ${INK_SOFT}`}>
                          {s.padding}
                        </td>
                        <td className={`py-2.5 pr-4 ${T_BODY_SM} ${INK_SOFT}`}>
                          {s.squareRadius}
                        </td>
                        <td className={`py-2.5 pr-4 ${T_BODY_SM} ${INK_SOFT}`}>
                          {s.pressedRadius}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section
              aria-labelledby="decision-table-heading"
              className={`${CARD} flex flex-col gap-5 p-6`}
            >
              <h2
                id="decision-table-heading"
                className={`m-0 ${T_SECTION} ${INK}`}
              >
                Which Button Should I Use?
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-(--sys-color-outline-variant)">
                      <th className={`py-2.5 pr-4 ${T_LABEL} ${INK_SOFT}`}>
                        Component
                      </th>
                      <th className={`py-2.5 pr-4 ${T_LABEL} ${INK_SOFT}`}>
                        Use when
                      </th>
                      <th className={`py-2.5 pr-4 ${T_LABEL} ${INK_SOFT}`}>
                        Minimal JSX
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-(--sys-color-outline-variant)/40">
                    {BUTTONS_FAMILY.members.map((m) => (
                      <tr key={m.slug}>
                        <td className="py-3 pr-4">
                          <Link
                            to="/components/buttons/$component"
                            params={{ component: m.slug }}
                            className={`font-mono ${T_CODE} text-(--sys-color-primary) no-underline hover:underline`}
                          >
                            {m.exportName}
                          </Link>
                        </td>
                        <td className={`py-3 pr-4 ${T_BODY_SM} ${INK}`}>
                          {m.summary}
                        </td>
                        <td className="py-3 pr-4">
                          <div className="flex items-center justify-between gap-2">
                            <code className={`font-mono ${T_CODE} ${INK_SOFT}`}>
                              {m.minimalCode}
                            </code>
                            <CopyCodePill code={m.minimalCode} label="Copy" />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* TAB 4: LLM & Quick Copy */}
          <div
            className={activeTab === "llm" ? "flex flex-col gap-6" : "hidden"}
          >
            <section
              aria-labelledby="llm-spec-heading"
              className={`${CARD} flex flex-col gap-4 p-6`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <h2
                    id="llm-spec-heading"
                    className={`m-0 ${T_SECTION} ${INK}`}
                  >
                    LLM-Ready Family Specification
                  </h2>
                  <p className={`m-0 ${T_BODY_MD} ${INK_SOFT}`}>
                    Single compact Markdown block containing imports, every
                    button component, props, and minimal JSX snippets for AI
                    agents or hand-copying.
                  </p>
                </div>
                <CopyCodePill code={llmSpec} label="Copy Full LLM Markdown" />
              </div>
              <pre
                className={`m-0 overflow-x-auto rounded-(--sys-shape-corner-medium) bg-(--sys-color-surface) p-5 font-mono ${T_CODE} ${INK}`}
              >
                <code>{llmSpec}</code>
              </pre>
            </section>
          </div>
        </article>
      </PageCard>
    </SiteLayout>
  );
}
