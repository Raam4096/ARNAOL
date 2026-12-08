"use client";

import React, { useState } from "react";
import type { ProjectTypeOption } from "@/config/contact";
import { HeroSection } from "./HeroSection";
import { AboutTeamSection } from "./AboutTeamSection";
import { ServicesSection } from "./ServicesSection";
import { ProjectsSection } from "./ProjectsSection";
import { ConfidentialSection } from "./ConfidentialSection";
import { TechEcosystemSection } from "./TechEcosystemSection";
import { ProcessSection } from "./ProcessSection";
import { ContactSection } from "./ContactSection";

export function PortfolioShell() {
  const [selectedProjectType, setSelectedProjectType] =
    useState<ProjectTypeOption>("Web Application");

  return (
    <>
      <HeroSection />
      <AboutTeamSection />
      <ServicesSection onSelectProjectType={setSelectedProjectType} />
      <ProjectsSection />
      <ConfidentialSection />
      <TechEcosystemSection />
      <ProcessSection />
      <ContactSection
        selectedProjectType={selectedProjectType}
        onProjectTypeChange={setSelectedProjectType}
      />
    </>
  );
}
