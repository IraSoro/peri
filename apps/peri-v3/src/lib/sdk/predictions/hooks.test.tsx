import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PermissionError } from "../apps/errors";
import { usePredictions } from "./hooks";
import { AppContext } from "../shared/AppContext";
import type { AppContextValue } from "../shared/AppContext";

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
const internal: AppContextValue = {
  id: "test",
  source: "internal",
  permissions: [],
};

describe("usePredictions", () => {
  it("returns the predictions with predictions:read", () => {
    expect(render(Predictions, community("predictions:read"))).toContain(
      "<p>0</p>",
    );
  });

  it("returns the predictions to an internal app", () => {
    expect(render(Predictions, internal)).toContain("<p>0</p>");
  });
});

describe("permission checks", () => {
  it("does not take one scope for another", () => {
    expect(() => {
      render(Predictions, community("cycles:read"));
    }).toThrow(new PermissionError("predictions:read"));
  });
});
