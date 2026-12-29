const copyWithSelection = (text: string): boolean => {
  const field = document.createElement("textarea");
  field.value = text;
  field.style.cssText =
    "position:fixed;top:0;left:-9999px;font-size:16px;opacity:0";
  document.body.append(field);
  field.select();
  field.setSelectionRange(0, text.length);
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    field.remove();
  }
};

/** Puts the text in the clipboard, tells whether it got there */
export const copyText = (text: string): Promise<boolean> => {
  // The clipboard API exists only on secure pages, a dev server opened by IP
  // address on a phone is not one. Then the old way has to do
  if (!window.isSecureContext || !navigator.clipboard) {
    return Promise.resolve(copyWithSelection(text));
  }
  return navigator.clipboard.writeText(text).then(
    () => {
      return true;
    },
    () => {
      return copyWithSelection(text);
    },
  );
};
