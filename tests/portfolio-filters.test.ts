import { describe, expect, it } from "vitest";
import { projectsData } from "@/data/projects";
import { technologyCategories } from "@/data/technologies";
import {
  filterProjects,
  filterTechnologyCategories,
} from "@/lib/portfolioFilters";

describe("filterProjects", () => {
  it("returns all 10 projects when filters are default", () => {
    const result = filterProjects(projectsData, {
      category: "All",
      member: "all",
      query: "",
    });
    expect(result).toHaveLength(10);
  });

  it("filters by category", () => {
    const mobile = filterProjects(projectsData, {
      category: "Mobile Applications",
      member: "all",
      query: "",
    });
    expect(mobile.map((p) => p.slug)).toEqual(["hrms-mobile-application"]);
  });

  it("filters by contributor and search technology keyword", () => {
    const anushaAi = filterProjects(projectsData, {
      category: "All",
      member: "anusha",
      query: "ollama",
    });
    expect(anushaAi.map((p) => p.slug)).toEqual(["mindsense-ai-mental-health"]);
  });

  it("returns empty array when combined filters match nothing", () => {
    const none = filterProjects(projectsData, {
      category: "Data Analytics",
      member: "lokesh",
      query: "",
    });
    expect(none).toHaveLength(0);
  });
});

describe("filterTechnologyCategories", () => {
  it("filters stack categories to Lokesh mobile/frontend/backend/automation domains", () => {
    const lokeshStack = filterTechnologyCategories(
      technologyCategories,
      "lokesh",
      ""
    );
    const labels = lokeshStack.map((c) => c.label);
    expect(labels).toContain("Mobile");
    expect(labels).toContain("Frontend");
    expect(labels).not.toContain("Cloud");
    expect(labels).not.toContain("Analytics");
  });

  it("filters stack items by search query", () => {
    const matches = filterTechnologyCategories(
      technologyCategories,
      "all",
      "terraform"
    );
    expect(matches).toHaveLength(1);
    expect(matches[0].label).toBe("DevOps");
    expect(matches[0].matchingItems.map((i) => i.name)).toContain("Terraform");
  });
});
