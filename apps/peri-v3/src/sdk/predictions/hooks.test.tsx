import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { PermissionError } from "../apps/errors";
import type { AppContextValue } from "../shared/AppContext";
import { AppContext } from "../shared/AppContext";

import { usePredictions } from "./hooks";

function Predictions() {
  return <p>{usePredictions().menstruation.length}</p>;
}

function render(
  component: () => React.JSX.Element,
  access: AppContextValue,
): string {
  const Component = component;
  return renderToStaticMarkup(
    <AppContext.Provider value={access}>
      <Component />
    </AppContext.Provider>,
  );
}

const community = (...permissions: string[]): AppContextValue => {
  return { id: "test", source: "community", permissions };
};

describe("permission checks", () => {
  it("gives the predictions only to a community app with predictions:read", () => {
    expect(render(Predictions, community("predictions:read"))).toContain(
      "<p>0</p>",
    );
    expect(() => {
      render(Predictions, community("cycles:read"));
    }).toThrow(new PermissionError("predictions:read"));
  });
});
