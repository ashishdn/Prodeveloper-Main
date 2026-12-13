import details from "@/data/service-details.json";

/** Labels of the service page skeleton (the API pages render the content). */
export const serviceDetailLayout = {
  hero: details.hero,
  process: details.process,
};

/** "01" for index 0. */
export function stepNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}
