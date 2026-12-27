import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { App } from "../App";

describe("App", () => {
  it("serves the dashboard prototype inside the React shell at the configured base path", () => {
    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain(
      `src="${import.meta.env.BASE_URL}prototype.html"`,
    );
    expect(markup).toContain("Ethiocybersecurity threat defense dashboard");
  });
});
