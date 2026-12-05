import Header from "./Header";
import Hero from "./Hero";

import { StackPanel, AboutPanel, ContactPanel } from "./DrawerPanels";
import OrbitalNavigation from "./Navigation";
import Footer from "./Footer";

import { translations, TranslationsInterface } from "../data/translations";
import { ProjectsPanel } from "./Projects";
import React, { useCallback, useEffect, useState } from "react";
import ProjectModal from "./ProjectDetails";

export default function Home() {
  const [lang, setLang] = useState("ru");
  const [activePanel, setActivePanel] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const t: TranslationsInterface = translations[lang];

  const handleToggleLang = () => {
    setLang((prev) => (prev === "ru" ? "en" : "ru"));
  };

  const handleTogglePanel = (panelId) => {
    setActivePanel((prev) => (prev === panelId ? null : panelId));
  };

  const handleCloseAll = () => {
    setActivePanel(null);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleCloseAll();
      }
    };

    const handleClickOutside = (e) => {
      if (
        !e.target.closest(".menu") &&
        !e.target.closest(".drawer-panel") &&
        !e.target.closest(".lang") &&
        !e.target.closest(".orbital-nav")
      ) {
        handleCloseAll();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <div className="shell">
      <Header lang={lang} onToggleLang={handleToggleLang} t={t} />

      <main>
        <Hero t={t} />
        <OrbitalNavigation
          activePanel={activePanel}
          onTogglePanel={handleTogglePanel}
          t={t}
        />

        <ProjectsPanel
          isOpen={activePanel === "projects"}
          onClose={handleCloseAll}
          t={t}
          lang={lang}
          onOpenProject={setSelectedProject}
        />
        <StackPanel
          isOpen={activePanel === "stack"}
          onClose={handleCloseAll}
          t={t}
        />
        <AboutPanel
          isOpen={activePanel === "about"}
          onClose={handleCloseAll}
          t={t}
        />
        <ContactPanel
          isOpen={activePanel === "contact"}
          onClose={handleCloseAll}
          t={t}
        />
        <ProjectModal
          project={selectedProject}
          lang={lang}
          onClose={handleCloseProject}
        />
      </main>

      <Footer />
    </div>
  );
}
