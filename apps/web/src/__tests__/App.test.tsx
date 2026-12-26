import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { App } from "../App";

describe("App", () => {
  it("serves the dashboard prototype inside the React shell", () => {
    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain('src="/prototype.html"');
    expect(markup).toContain("Ethiocybersecurity threat defense dashboard");
  });
});
