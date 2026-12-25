import { useCallback, useEffect, useRef, type FocusEvent } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Analytics for one form. Spread the returned `onFocus` on the <form>.
 *   form_view              the form appeared
 *   form_field_focus       the first time each field is touched (so you can see how far people got)
 *   form_validation_error  a submit that was stopped by missing or wrong answers, with the fields
 *   form_submit            the answers were saved
 *   form_submit_failed     saving failed and the visitor saw the error
 */
export function useFormTracking(form: string) {
  const seen = useRef(new Set<string>());
  const viewed = useRef("");
  useEffect(() => {
    if (viewed.current === form) return;
    viewed.current = form;
    seen.current.clear();
    trackEvent("form_view", { form_name: form });
  }, [form]);
  const onFocus = useCallback(
    (e: FocusEvent<HTMLFormElement>) => {
      const name = (e.target as HTMLElement).getAttribute?.("name");
      if (!name || name === "website" || seen.current.has(name)) return;
      seen.current.add(name);
      trackEvent("form_field_focus", { form_name: form, field_name: name, field_order: seen.current.size });
    },
    [form],
  );
  return {
    onFocus,
    validationError: (fields: string[]) => trackEvent("form_validation_error", { form_name: form, fields: fields.join(",") }),
    submitted: () => trackEvent("form_submit", { form_name: form }),
    failed: () => trackEvent("form_submit_failed", { form_name: form }),
  };
}
