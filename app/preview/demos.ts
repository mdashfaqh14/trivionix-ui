import type { ComponentType } from "react";
export const demos: Record<string, {dir:string;load:()=>Promise<{default:ComponentType}>}> = {
"logo-marquee": {dir:"registry/blocks/logo-marquee",load:()=>import("@/registry/blocks/logo-marquee/demo")},
"pricing-toggle": {dir:"registry/blocks/pricing-toggle",load:()=>import("@/registry/blocks/pricing-toggle/demo")},
"spotlight-bento": {dir:"registry/blocks/spotlight-bento",load:()=>import("@/registry/blocks/spotlight-bento/demo")},
"hold-to-confirm": {dir:"registry/buttons/hold-to-confirm",load:()=>import("@/registry/buttons/hold-to-confirm/demo")},
"magnetic-button": {dir:"registry/buttons/magnetic-button",load:()=>import("@/registry/buttons/magnetic-button/demo")},
"card-fan": {dir:"registry/cards/card-fan",load:()=>import("@/registry/cards/card-fan/demo")},
"tilt-card": {dir:"registry/cards/tilt-card",load:()=>import("@/registry/cards/tilt-card/demo")},
"animated-tabs": {dir:"registry/navigation/animated-tabs",load:()=>import("@/registry/navigation/animated-tabs/demo")},
"command-palette": {dir:"registry/navigation/command-palette",load:()=>import("@/registry/navigation/command-palette/demo")},
"button-group": {dir:"registry/primitives/button-group",load:()=>import("@/registry/primitives/button-group/demo")},
"button": {dir:"registry/primitives/button",load:()=>import("@/registry/primitives/button/demo")},
"icon-button": {dir:"registry/primitives/icon-button",load:()=>import("@/registry/primitives/icon-button/demo")},
"input": {dir:"registry/primitives/input",load:()=>import("@/registry/primitives/input/demo")},
"number-ticker": {dir:"registry/text-effects/number-ticker",load:()=>import("@/registry/text-effects/number-ticker/demo")},
"split-flap": {dir:"registry/text-effects/split-flap",load:()=>import("@/registry/text-effects/split-flap/demo")},
"text-reveal": {dir:"registry/text-effects/text-reveal",load:()=>import("@/registry/text-effects/text-reveal/demo")},
};
