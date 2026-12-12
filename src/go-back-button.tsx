"use client";

import { ButtonIcon } from "@/components/ButtonIcon";

export function GoBackButton() {
  return (
    <button
      type="button"
      onClick={() => window.history.back()}
      className="pd-btn pd-btn--dark"
    >
      <span>Go Back</span>
      <ButtonIcon direction="left" />
    </button>
  );
}
