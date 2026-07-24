import { getIcon } from "@/lib/icons";
import { createElement } from "react";

export function IconByName({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return createElement(getIcon(name), {
    className,
    "aria-hidden": true,
  });
}
