import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageLink } from './PageLink';
import { useProjects } from '../lib/projects';
import { Container, Eyebrow, Reveal, Rich } from './ui';
import { ProjectDemo } from './demo/ProjectDemo';

/** Home page: three selected projects, linking to the full Projects page. */
export const ProjectsTeaser = () => {
  const { t } = useLanguage();
  const projects = useProjects().slice(0, 3);

  return (
    <section className="border-t border-navy/15 bg-sand-light/70 py-24 lg:py-32">
      <Container>
        <div className="mb-14 grid gap-8 lg:mb-16 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow n="03">{t('prj.label')}</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2.6rem,5.6vw,4.8rem)] text-navy">
              <Rich html={t('prj.teaser_title')} />
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            <p className="lede">{t('prj.teaser_sub')}</p>
          </Reveal>
        </div>

        <Reveal className="mx-auto mb-16 max-w-5xl lg:mb-20">
          <ProjectDemo id="quality-assistant" />
        </Reveal>

        <div className="grid gap-px border border-navy/15 bg-navy/15 lg:grid-cols-3">
          {projects.map((p, idx) => (
            <Reveal key={p.id} delay={idx * 100} className="bg-paper">
              <PageLink to="projects" section={p.id} className="group flex h-full flex-col p-8 lg:p-10">
                <p className="eyebrow text-gold">
                  {p.num} · <span className="text-ink-soft">{p.tag}</span>
                </p>
                <h3 className="display mt-5 text-[1.9rem] leading-[1.08] text-navy">{p.title}</h3>
                <p className="mt-5 flex-1 text-[0.97rem] leading-relaxed text-ink-soft">{p.result}</p>
                <span className="mt-8 flex h-11 w-11 items-center justify-center rounded-full border border-navy/25 text-navy transition-all duration-500 group-hover:border-oxblood group-hover:bg-oxblood group-hover:text-paper">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
                </span>
              </PageLink>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex justify-end">
          <PageLink to="projects" className="u-link text-[0.95rem] font-medium text-navy">
            {t('prj.view_all')} →
          </PageLink>
        </Reveal>
      </Container>
    </section>
  );
};
