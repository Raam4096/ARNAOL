import type { ProjectItem } from "@/data/projects";
import type { MemberId } from "@/data/team";
import type { TechCategory } from "@/data/technologies";

export interface ProjectFilterCriteria {
  category: string;
  member: MemberId | "all";
  query: string;
}

/**
 * Filters portfolio projects by category, contributor, and search query.
 */
export function filterProjects(
  projects: ProjectItem[],
  criteria: ProjectFilterCriteria
): ProjectItem[] {
  const q = criteria.query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory =
      criteria.category === "All" ||
      project.categories.includes(
        criteria.category as ProjectItem["categories"][number]
      );
    const matchesMember =
      criteria.member === "all" ||
      project.contributors.includes(criteria.member);
    const matchesSearch =
      !q ||
      project.title.toLowerCase().includes(q) ||
      project.tagline.toLowerCase().includes(q) ||
      project.technologies.some((t) => t.toLowerCase().includes(q)) ||
      project.classification.toLowerCase().includes(q);

    return matchesCategory && matchesMember && matchesSearch;
  });
}

export interface FilteredTechCategory extends TechCategory {
  matchingItems: TechCategory["items"];
}

/**
 * Filters the 9-domain technology ecosystem by specialist and keyword.
 */
export function filterTechnologyCategories(
  categories: TechCategory[],
  member: MemberId | "all",
  query: string
): FilteredTechCategory[] {
  const q = query.trim().toLowerCase();

  return categories
    .map((category) => {
      const matchingItems = category.items.filter((item) => {
        const matchesOwner =
          member === "all" || item.owners.includes(member);
        const matchesQuery =
          !q ||
          item.name.toLowerCase().includes(q) ||
          category.label.toLowerCase().includes(q);
        return matchesOwner && matchesQuery;
      });
      return { ...category, matchingItems };
    })
    .filter((c) => c.matchingItems.length > 0);
}
