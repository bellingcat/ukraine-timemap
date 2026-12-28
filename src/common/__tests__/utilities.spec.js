import { getFilterLabel } from "../utilities";

describe("getFilterLabel", () => {
  const filters = [
    { filter_paths: ["Area", "Roads/Highways/Transport"] },
    { filter_paths: ["Area", "Residential"] },
  ];

  it("keeps the full name of a filter with a slash in it", () => {
    expect(getFilterLabel(filters, "Area/Roads/Highways/Transport")).toBe(
      "Roads/Highways/Transport"
    );
  });

  it("uses the last part of the path for other filters and for groups", () => {
    expect(getFilterLabel(filters, "Area/Residential")).toBe("Residential");
    expect(getFilterLabel(filters, "Area")).toBe("Area");
  });
});
