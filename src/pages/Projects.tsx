import { useLanguage } from '../context/LanguageContext';
import { PageLink } from '../components/PageLink';
import { CtaBand, PageHero } from '../components/Blocks';
import { Container, Reveal, StarGlyph } from '../components/ui';
import { useProjects } from '../lib/projects';
import { DEMO_IDS, ProjectDemo } from '../components/demo/ProjectDemo';

export const Projects = () => {
  const { t } = useLanguage();
  const projects = useProjects();

  return (
    <>
      <PageHero
        n="03"
        crumb={t('bc.projects')}
        label={t('prj.label')}
        title={t('prj.title')}
        sub={t('prj.sub')}
        aside={
          <ol className="border-t border-navy/15">
            {projects.map((p) => (
              <li key={p.id} className="border-b border-navy/15">
                <PageLink to="projects" section={p.id} className="group flex items-baseline gap-3 py-2.5 text-[0.9rem] text-ink-soft hover:text-navy">
                  <span className="eyebrow text-gold">{p.num}</span>
                  <span className="u-grow">{p.tag}</span>
                </PageLink>
              </li>
            ))}
          </ol>
        }
      />

      <section className="pb-24 lg:pb-36">
        <Container>
          <ol className="border-b border-navy/15">
            {projects.map((p) => (
              <li key={p.id} id={p.id} className="scroll-mt-28 border-t border-navy/15">
                <article className="grid grid-cols-1 gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
                  <Reveal className="lg:col-span-4">
                    <p className="eyebrow flex items-center gap-3 text-gold">
                      <span>{p.num}</span>
                      <span aria-hidden className="h-px w-8 bg-navy/30" />
                      <span className="text-ink-soft">{p.tag}</span>
                    </p>
                    <h2 className="display mt-5 text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] text-navy">{p.title}</h2>
                    {p.product && <p className="mt-4 font-display text-lg italic text-oxblood">Téchnéos · {p.product}</p>}
                    <ul className="mt-8 space-y-2.5">
                      {p.facts.map((f) => (
                        <li key={f} className="flex items-center gap-3 text-[0.95rem] text-ink">
                          <StarGlyph className="h-3 w-3 shrink-0 text-gold" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </Reveal>

                  <Reveal delay={120} className="lg:col-span-7 lg:col-start-6">
                    <dl className="border-t border-navy/20">
                      {[
                        { k: t('prj.problem'), v: p.problem },
                        { k: t('prj.solution'), v: p.solution },
                        { k: t('prj.result'), v: p.result, strong: true },
                      ].map((row) => (
                        <div key={row.k} className="grid gap-2 border-b border-navy/15 py-6 sm:grid-cols-[8rem_1fr] sm:gap-6">
                          <dt className="eyebrow pt-1 text-ink-soft">{row.k}</dt>
                          <dd className={`text-[1.05rem] leading-relaxed ${row.strong ? 'text-navy' : 'text-ink'}`}>{row.v}</dd>
                        </div>
                      ))}
                    </dl>
                  </Reveal>

                  {(DEMO_IDS as readonly string[]).includes(p.id) && (
                    <Reveal className="lg:col-span-10 lg:col-start-2 lg:mt-4">
                      <ProjectDemo id={p.id} />
                    </Reveal>
                  )}
                </article>
              </li>
            ))}
          </ol>

          <Reveal>
            <p className="mt-10 max-w-3xl text-[0.85rem] leading-relaxed text-ink-soft">{t('prj.note')}</p>
          </Reveal>
        </Container>
      </section>

      <CtaBand
        label={t('prj.cta_label')}
        title={t('prj.cta_title')}
        sub={t('prj.cta_sub')}
        primary={{ to: 'contact', label: t('prj.cta_btn') }}
        secondary={{ to: 'services', label: t('nav.services') }}
      />
    </>
  );
};
