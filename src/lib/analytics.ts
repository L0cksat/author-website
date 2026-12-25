const MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/i;

export function getGaMeasurementId(): string {
  const value = import.meta.env.PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";
  return MEASUREMENT_ID_PATTERN.test(value) ? value : "";
}

export function isAnalyticsEnabled(): boolean {
  return getGaMeasurementId().length > 0;
}
