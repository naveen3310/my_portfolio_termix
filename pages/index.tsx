// pages/index.tsx — wires controller to all views
import Head from 'next/head';
import { usePortfolioController } from '@/controllers/usePortfolioController';
import { PROFILE } from '@/data/profile';

import Sidebar        from '@/views/components/Sidebar';
import Topbar         from '@/views/components/Topbar';
import Terminal       from '@/views/components/Terminal';
import ToastContainer from '@/views/components/ToastContainer';

import HeroSection       from '@/views/sections/HeroSection';
import AboutSection      from '@/views/sections/AboutSection';
import SkillsSection     from '@/views/sections/SkillsSection';
import ProjectsSection   from '@/views/sections/ProjectsSection';
import ExperienceSection from '@/views/sections/ExperienceSection';
import ContactSection    from '@/views/sections/ContactSection';
import FooterSection     from '@/views/sections/FooterSection';

export default function IndexPage() {
  const ctrl = usePortfolioController();

  return (
    <>
      <Head>
        <title>{PROFILE.siteTitle}</title>
        <meta name="description" content={PROFILE.siteDescription} />
        <meta name="viewport"    content="width=device-width, initial-scale=1" />
        <meta property="og:title"       content={PROFILE.siteTitle} />
        <meta property="og:description" content={PROFILE.siteDescription} />
      </Head>

      <Sidebar activeSection={ctrl.activeSection} status={ctrl.status} onNavigate={ctrl.handleScrollTo} />

      <div id="main">
        <Topbar activeSection={ctrl.activeSection} isAdmin={ctrl.isAdmin} />

        <HeroSection onViewWork={() => ctrl.handleScrollTo('projects')} onHireMe={() => ctrl.handleScrollTo('contact')} />
        <AboutSection      status={ctrl.status} />
        <SkillsSection />
        <ProjectsSection   repos={ctrl.repos} />
        <ExperienceSection />
        <ContactSection
          contactName={ctrl.contactName}    contactEmail={ctrl.contactEmail}    contactMessage={ctrl.contactMessage}
          onNameChange={ctrl.setContactName} onEmailChange={ctrl.setContactEmail} onMessageChange={ctrl.setContactMessage}
        />
        <FooterSection visitorCount={ctrl.visitorCount} />
      </div>

      <Terminal
        isOpen={ctrl.cliOpen} isAdmin={ctrl.isAdmin}
        cliOutput={ctrl.cliOutput} cliInput={ctrl.cliInput}
        cliOutputRef={ctrl.cliOutputRef} cliInputRef={ctrl.cliInputRef}
        onToggle={() => ctrl.setCliOpen(!ctrl.cliOpen)}
        onInputChange={ctrl.setCliInput} onKeyDown={ctrl.handleCliKeyDown}
        onSectionLinkClick={ctrl.processCommand}
      />
      <ToastContainer toasts={ctrl.toasts} onRemove={ctrl.removeToast} />
    </>
  );
}
