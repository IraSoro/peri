/** Gives the text to the user as a JSON file */
export const downloadJson = (name: string, text: string) => {
  const blob = new Blob([text], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  // Some browsers start the download after the click returns
  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
};
