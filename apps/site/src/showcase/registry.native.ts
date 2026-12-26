/**
 * The NATIVE Example registry — export name → the examples for it.
 *
 * The web half of the showcase lives in `registry.ts`. This module holds
 * the native examples, which import `@xoroh/kern-native`; keeping them
 * apart is what stops a web page's chunk from pulling the native bundle.
 */
import type { ConfiguratorSpec } from "./configurator";
import { BUTTON_CONFIGURATOR } from "./configurators/button";
import { BUTTON_GROUP_CONFIGURATOR } from "./configurators/button-group";
import { EXTENDED_FAB_CONFIGURATOR } from "./configurators/extended-fab";
import { FAB_CONFIGURATOR } from "./configurators/fab";
import { FAB_MENU_CONFIGURATOR } from "./configurators/fab-menu";
import { ICON_BUTTON_CONFIGURATOR } from "./configurators/icon-button";
import { SEGMENTED_BUTTON_CONFIGURATOR } from "./configurators/segmented-button";
import { SPLIT_BUTTON_CONFIGURATOR } from "./configurators/split-button";
import { TOGGLE_CONFIGURATOR } from "./configurators/toggle";
import { TOGGLE_GROUP_CONFIGURATOR } from "./configurators/toggle-group";
import type { ExampleSpec } from "./example";
import { APP_SHELL_EXAMPLES } from "./examples/app-shell";
import { ASPECT_RATIO_EXAMPLES } from "./examples/aspect-ratio";
import { CONTRAST_TOGGLE_EXAMPLES } from "./examples/contrast-toggle";
import { ICON_BUTTON_TARGET_EXAMPLES } from "./examples/icon-button-target";
import { KERN_PRESSABLE_EXAMPLES } from "./examples/kern-pressable";
import { LIST_DETAIL_EXAMPLES } from "./examples/list-detail";
import { MENU_GROUP_LIST_EXAMPLES } from "./examples/menu-group-list";
import {
  NATIVE_BUTTON_EXAMPLES,
  NATIVE_BUTTON_GROUP_EXAMPLES,
  NATIVE_EXTENDED_FAB_EXAMPLES,
  NATIVE_FAB_EXAMPLES,
  NATIVE_FAB_MENU_EXAMPLES,
  NATIVE_ICON_BUTTON_EXAMPLES,
  NATIVE_SEGMENTED_BUTTON_EXAMPLES,
  NATIVE_SPLIT_BUTTON_EXAMPLES,
  NATIVE_TOGGLE_EXAMPLES,
  NATIVE_TOGGLE_GROUP_EXAMPLES,
} from "./examples/native-buttons";
import { NAVIGATION_BAR_ITEM_EXAMPLES } from "./examples/navigation-bar-item";
import { NAVIGATION_RAIL_EXAMPLES } from "./examples/navigation-rail";
import { SETTINGS_ROW_EXAMPLES } from "./examples/settings-row";
import { SHAPE_EXAMPLES } from "./examples/shape";
import { SHAPE_ART_EXAMPLES } from "./examples/shape-art";
import { SHEET_HANDLE_EXAMPLES } from "./examples/sheet-handle";
import { SNACKBAR_PROVIDER_EXAMPLES } from "./examples/snackbar-provider";
import { STATUS_BAR_EXAMPLES } from "./examples/status-bar";
import { SUCCESS_TRANSFORM_EXAMPLES } from "./examples/success-transform";

export const EXAMPLES: Record<string, ExampleSpec[]> = {
  AppShell: APP_SHELL_EXAMPLES,
  AspectRatio: ASPECT_RATIO_EXAMPLES,
  Button: NATIVE_BUTTON_EXAMPLES,
  ButtonGroup: NATIVE_BUTTON_GROUP_EXAMPLES,
  ContrastToggle: CONTRAST_TOGGLE_EXAMPLES,
  ExtendedFab: NATIVE_EXTENDED_FAB_EXAMPLES,
  Fab: NATIVE_FAB_EXAMPLES,
  FabMenu: NATIVE_FAB_MENU_EXAMPLES,
  IconButton: NATIVE_ICON_BUTTON_EXAMPLES,
  IconButtonTarget: ICON_BUTTON_TARGET_EXAMPLES,
  KernPressable: KERN_PRESSABLE_EXAMPLES,
  ListDetail: LIST_DETAIL_EXAMPLES,
  MenuGroupList: MENU_GROUP_LIST_EXAMPLES,
  NavigationBarItem: NAVIGATION_BAR_ITEM_EXAMPLES,
  NavigationRail: NAVIGATION_RAIL_EXAMPLES,
  SegmentedButton: NATIVE_SEGMENTED_BUTTON_EXAMPLES,
  SettingsRow: SETTINGS_ROW_EXAMPLES,
  ShapeArt: SHAPE_ART_EXAMPLES,
  Shape: SHAPE_EXAMPLES,
  SheetHandle: SHEET_HANDLE_EXAMPLES,
  SnackbarProvider: SNACKBAR_PROVIDER_EXAMPLES,
  SplitButton: NATIVE_SPLIT_BUTTON_EXAMPLES,
  StatusBar: STATUS_BAR_EXAMPLES,
  SuccessTransform: SUCCESS_TRANSFORM_EXAMPLES,
  Toggle: NATIVE_TOGGLE_EXAMPLES,
  ToggleGroup: NATIVE_TOGGLE_GROUP_EXAMPLES,
};

export const CONFIGURATORS: Record<string, ConfiguratorSpec> = {
  Button: BUTTON_CONFIGURATOR,
  ButtonGroup: BUTTON_GROUP_CONFIGURATOR,
  ExtendedFab: EXTENDED_FAB_CONFIGURATOR,
  Fab: FAB_CONFIGURATOR,
  FabMenu: FAB_MENU_CONFIGURATOR,
  IconButton: ICON_BUTTON_CONFIGURATOR,
  SegmentedButton: SEGMENTED_BUTTON_CONFIGURATOR,
  SplitButton: SPLIT_BUTTON_CONFIGURATOR,
  Toggle: TOGGLE_CONFIGURATOR,
  ToggleGroup: TOGGLE_GROUP_CONFIGURATOR,
};

/** The configurator for an export, if one is registered. */
export function configuratorFor(
  exportName: string,
): ConfiguratorSpec | undefined {
  return CONFIGURATORS[exportName];
}

/** Every export that has at least one registered example. */
export function examplesFor(exportName: string): ExampleSpec[] {
  return EXAMPLES[exportName] ?? [];
}
