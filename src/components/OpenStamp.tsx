import { useState } from "react";
import { invitation } from "../content";

type OpenStampProps = {
  visible: boolean;
  onOpen: () => void;
};

export function OpenStamp({ visible, onOpen }: OpenStampProps) {
  const [pressing, setPressing] = useState(false);

  if (!visible && !pressing) {
    return null;
  }

  return (
    <button
      type="button"
      className={`paper-border relative z-10 bg-honey px-5 py-2 font-neucha text-lg shadow-stamp ${
        pressing ? "stamp-press" : "stamp-pulse"
      }`}
      onClick={() => {
        if (pressing) {
          return;
        }
        setPressing(true);
        window.setTimeout(onOpen, 280);
      }}
      onAnimationEnd={(event) => {
        if (event.animationName === "stampPress") {
          setPressing(false);
        }
      }}
    >
      {invitation.openStamp}
    </button>
  );
}
