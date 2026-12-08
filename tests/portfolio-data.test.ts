import { describe, expect, it } from "vitest";
import { brandConfig } from "@/config/brand";
import { projectTypes } from "@/config/contact";
import { teamMembers } from "@/data/team";
import { servicesData } from "@/data/services";
import { projectsData } from "@/data/projects";
import { technologyCategories } from "@/data/technologies";
import { developmentProcess } from "@/data/process";

describe("studio portfolio data integrity", () => {
  it("configures ARNAOL Labs brand identity and 3 naming options", () => {
    expect(brandConfig.name).toBe("ARNAOL Labs");
    expect(brandConfig.tagline).toBe("Build. Automate. Innovate.");
    expect(brandConfig.suggestedNames).toHaveLength(3);
  });

  it("defines 3 unique team members with LinkedIn links and no GitHub URLs", () => {
    expect(teamMembers).toHaveLength(3);
    const ids = new Set(teamMembers.map((m) => m.id));
    const accents = new Set(teamMembers.map((m) => m.accentColor));
    expect(ids.size).toBe(3);
    expect(accents.size).toBe(3);

    for (const member of teamMembers) {
      expect(member.links.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\/in\//);
      expect("github" in member.links).toBe(false);
      expect(member.skillGroups.length).toBeGreaterThan(0);
      expect(member.highlights.length).toBeGreaterThan(0);
    }
  });

  it("maps all 9 services to valid contact project types", () => {
    expect(servicesData).toHaveLength(9);
    for (const service of servicesData) {
      expect(projectTypes).toContain(service.contactProjectType);
      expect(service.deliverables.length).toBeGreaterThan(0);
      expect(service.technologies.length).toBeGreaterThan(0);
      expect(service.problemsSolved.length).toBeGreaterThan(0);
    }
  });

  it("contains 10 projects with unique slugs, valid contributors, and safe links", () => {
    expect(projectsData).toHaveLength(10);
    const slugs = new Set(projectsData.map((p) => p.slug));
    const memberIds = new Set(teamMembers.map((m) => m.id));
    expect(slugs.size).toBe(10);

    for (const project of projectsData) {
      expect(project.contributors.length).toBeGreaterThan(0);
      for (const contributor of project.contributors) {
        expect(memberIds.has(contributor)).toBe(true);
      }
      expect(project.features.length).toBeGreaterThan(0);
      expect(project.technologies.length).toBeGreaterThan(0);
      for (const link of project.links) {
        expect(link.url).not.toBe("#");
        expect(link.url.toLowerCase()).not.toContain("github.com");
      }
    }
  });

  it("defines 9 tech ecosystem categories and 5 process steps", () => {
    expect(technologyCategories).toHaveLength(9);
    const memberIds = new Set(teamMembers.map((m) => m.id));
    for (const cat of technologyCategories) {
      for (const item of cat.items) {
        expect(item.owners.length).toBeGreaterThan(0);
        for (const owner of item.owners) {
          expect(memberIds.has(owner)).toBe(true);
        }
      }
    }

    expect(developmentProcess).toHaveLength(5);
  });
});
