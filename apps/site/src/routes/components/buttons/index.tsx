/**
 * `/components/buttons` — The Buttons Family Hub.
 *
 * Spacious Material 3 Expressive family gallery for all 8 button components in
 * `@xoroh/kern` and `@xoroh/kern-native`, organized into three clear M3 groups:
 * Standard & Icon Buttons, Grouped & Segmented Controls, and Floating Action
 * Buttons. Every card has a generous live stage, full copyable JSX, and a
 * direct link to its interactive Playground.
 */
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Button,
  ButtonGroup,
  ExtendedFab,
  Fab,
  FabMenu,
  IconButton,
  SegmentedButton,
  SplitButton,
} from "@xoroh/kern";
import { Icon } from "@xoroh/kern-icons";
import { type ReactNode, useState } from "react";
import { CopyMarkdownButton } from "../../../components/chrome/copy-markdown-button";
import { HighlightedCode } from "../../../components/docs/highlight";
import { Breadcrumbs } from "../../../domains/shared/chrome/docs-shell-parts";
import { PageCard } from "../../../domains/shared/chrome/page-card";
import { SiteLayout } from "../../../domains/shared/chrome/site-layout";
import { routeHead } from "../../../domains/shared/systems/seo";
import {
  T_BODY,
  T_BODY_SM,
  T_CODE,
  T_KICKER,
  T_LABEL,
  T_PAGE,
  T_SECTION,
  T_SUB,
} from "../../../domains/shared/systems/type-scale";
import {
  CARD,
  FOCUS_RING,
  INK,
  INK_SOFT,
  STAGE,
  TRANSITION,
} from "../../../domains/shared/systems/ui";
import { COPY_BUTTON_CLASS, CopyButton } from "../../../showcase/copy-button";
import {
  BUTTONS_FAMILY,
  type ComponentFamilyMemberSpec,
  llmMarkdownForFamily,
} from "../../../systems/component-families";

export const Route = createFileRoute("/components/buttons/")({
  head: () => routeHead("Buttons · Components", BUTTONS_FAMILY.oneLiner),
  component: ButtonsFamilyHubPage,
});

const CATEGORY_LABELS: Record<ComponentFamilyMemberSpec["category"], string> = {
  standard: "Standard & Icon",
  grouped: "Connected & Segmented",
  floating: "Floating Action (FAB)",
};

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

function FamilyMemberLivePreview({ slug }: { slug: string }): ReactNode {
  switch (slug) {
    case "button":
      return (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button variant="filled" icon={<Icon name="check" />}>
            Filled
          </Button>
          <Button variant="tonal">Tonal</Button>
          <Button variant="elevated">Elevated</Button>
          <Button variant="outlined">Outlined</Button>
        </div>
      );
    case "icon-button":
      return (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <IconButton
            variant="filled"
            label="Favorite"
            toggle
            defaultPressed
            icon={<Icon name="favorite" />}
            selectedIcon={<Icon name="favorite" filled />}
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
            label="Bookmark"
            icon={<Icon name="bookmark" />}
          />
        </div>
      );
    case "split-button":
      return (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <SplitButton
            variant="filled"
            label="Send message"
            icon={<Icon name="send" />}
            onClick={() => {}}
            actions={[
              { key: "schedule", label: "Schedule send" },
              { key: "draft", label: "Save draft" },
            ]}
          />
          <SplitButton
            variant="tonal"
            label="Export"
            onClick={() => {}}
            actions={[
              { key: "csv", label: "Export CSV" },
              { key: "json", label: "Export JSON" },
            ]}
          />
        </div>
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
        <div className="flex items-center justify-center gap-4">
          <Fab size="sm" color="secondary" aria-label="Add">
            <Icon name="add" />
          </Fab>
          <Fab size="icon" color="primary" aria-label="Edit">
            <Icon name="edit" />
          </Fab>
          <Fab size="md" color="tertiary" aria-label="Create">
            <Icon name="add" size={28} />
          </Fab>
        </div>
      );
    case "extended-fab":
      return (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <ExtendedFab icon={<Icon name="edit" />} label="Compose" />
          <ExtendedFab
            color="secondary"
            icon={<Icon name="add" />}
            label="New event"
          />
        </div>
      );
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
    default:
      return <Button>{slug}</Button>;
  }
}

function FamilyMemberCard({ member }: { member: ComponentFamilyMemberSpec }) {
  return (
    <article
      className={`${CARD} flex flex-col justify-between gap-4 p-6 ${TRANSITION}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className={`uppercase text-(--sys-color-primary) ${T_KICKER}`}>
            {CATEGORY_LABELS[member.category]}
          </span>
          <h3 id={`member-${member.slug}`} className={`m-0 ${T_SUB} ${INK}`}>
            <Link
              to="/components/buttons/$component"
              params={{ component: member.slug }}
              className={`${INK} no-underline hover:underline ${FOCUS_RING}`}
            >
              {member.label}
            </Link>
          </h3>
          <p className={`m-0 ${T_BODY_SM} ${INK_SOFT}`}>{member.summary}</p>
        </div>
        <Link
          to="/components/buttons/$component"
          params={{ component: member.slug }}
          className={`shrink-0 rounded-full bg-(--sys-color-secondary-container) px-4 py-1.5 ${T_LABEL} text-(--sys-color-on-secondary-container) no-underline hover:opacity-90 ${TRANSITION} ${FOCUS_RING}`}
        >
          Playground →
        </Link>
      </div>

      <div className={`${STAGE} flex min-h-40 items-center justify-center p-6`}>
        <FamilyMemberLivePreview slug={member.slug} />
      </div>

      <div className="flex items-center justify-between gap-3 rounded-(--sys-shape-corner-medium) bg-(--sys-color-surface-container-high) px-4 py-2.5">
        <pre
          className={`codeblock m-0 min-w-0 flex-1 overflow-x-auto ${T_CODE} ${INK}`}
        >
          <HighlightedCode code={member.minimalCode} language="tsx" />
        </pre>
        <CopyButton text={member.minimalCode} />
      </div>
    </article>
  );
}

function ButtonsFamilyHubPage() {
  const [llmCopied, setLlmCopied] = useState(false);
  const llmSpec = llmMarkdownForFamily(BUTTONS_FAMILY);

  return (
    <SiteLayout>
      <PageCard width="wide" gap={10}>
        <article className="flex flex-col gap-10" data-copy-md-root>
          <header className="flex flex-col gap-4 border-b border-(--sys-color-outline-variant)/50 pb-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Breadcrumbs
                items={[
                  { label: "Components", href: "/components" },
                  { label: "Buttons" },
                ]}
              />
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
                  <span>{llmCopied ? "Copied" : "Copy Family for LLM"}</span>
                </button>
                <CopyMarkdownButton />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span
                className={`uppercase text-(--sys-color-primary) ${T_KICKER}`}
              >
                Material 3 Expressive · Component Family
              </span>
              <h1 className={`m-0 ${T_PAGE} ${INK}`}>Buttons</h1>
              <p className={`m-0 max-w-[65ch] ${T_BODY} ${INK_SOFT}`}>
                {BUTTONS_FAMILY.oneLiner}
              </p>
            </div>
          </header>

          <section
            aria-labelledby="buttons-gallery-heading"
            className="flex flex-col gap-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2
                id="buttons-gallery-heading"
                className={`m-0 ${T_SECTION} ${INK}`}
              >
                All 8 Button Components
              </h2>
              <p className={`m-0 ${T_BODY_SM} ${INK_SOFT}`}>
                Click any button below to test M3 ripple and press morph, or
                open its Playground for full customization.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {BUTTONS_FAMILY.members.map((member) => (
                <FamilyMemberCard key={member.slug} member={member} />
              ))}
            </div>
          </section>
        </article>
      </PageCard>
    </SiteLayout>
  );
}
