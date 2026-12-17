"use client";

export type TourAnalyticsEvent =
  | { event: "tour_stop_view"; stopId: string; stopNumber: number; platformId: string }
  | { event: "tour_complete" }
  | { event: "tour_skip" }
  | { event: "tour_cta_click"; cta: "get_parts" | "repair_machine" | "health_check" | "full_page"; stopId: string; platformId: string }
  | { event: "part_selector_start"; source: "tour" | "page"; platformId: string };

export function trackTourEvent(payload: TourAnalyticsEvent): void {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ ...payload });
  }
  window.dispatchEvent(new CustomEvent("3j:analytics", { detail: payload }));
}
