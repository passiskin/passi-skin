"use client";

// A button that opens the Tally form as a pop-up on top of passiskin.com.
// If the Tally script hasn't loaded (slow connection, blocker), the button
// still works as a normal link and opens the form in a new tab.

type TallyPopupOptions = {
  layout?: "default" | "modal";
  width?: number;
  overlay?: boolean;
  hideTitle?: boolean;
  autoClose?: number;
};

declare global {
  interface Window {
    Tally?: {
      openPopup: (formId: string, options?: TallyPopupOptions) => void;
    };
  }
}

export default function TallyButton({
  href,
  className = "",
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  // The form ID is the last part of the link, e.g. "QoA2yA" in tally.so/r/QoA2yA
  const formId = href.match(/tally\.so\/r\/([A-Za-z0-9]+)/)?.[1];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={(e) => {
        if (formId && window.Tally) {
          e.preventDefault();
          window.Tally.openPopup(formId, {
            layout: "modal",
            width: 640,
            overlay: true,
            autoClose: 4000,
          });
        }
      }}
    >
      {children}
    </a>
  );
}
