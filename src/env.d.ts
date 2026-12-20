/// <reference types="astro/client" />
/// <reference path="../.astro/types.d.ts" />

declare namespace App {
  interface Locals {
    lang: import('./i18n/config').Lang;
    /** URL de la page courante dans chaque langue (balises hreflang + sélecteur de langue). */
    alternates: Record<import('./i18n/config').Lang, string>;
    routeKey: import('./i18n/config').RouteKey;
  }
}
