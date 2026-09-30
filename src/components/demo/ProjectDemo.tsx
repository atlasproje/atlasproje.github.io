import { DemoPlayer } from './DemoPlayer';
import { useDemandSlides } from './demand';
import { useExperimentSlides } from './experiment';
import { useInvoiceSlides } from './invoice';
import { useQualitySlides } from './quality';
import { useL } from './kit';

/** Which projects have a demo, and the name shown in the fake browser bar. */
export const DEMO_IDS = ['demand-planning', 'quality-assistant', 'invoice-approval', 'experiment-design'] as const;

export function ProjectDemo({ id }: { id: string }) {
  const demand = useDemandSlides();
  const quality = useQualitySlides();
  const invoice = useInvoiceSlides();
  const experiment = useExperimentSlides();
  const L = useL();
  switch (id) {
    case 'demand-planning':
      return <DemoPlayer name="Insight Seer" slides={demand} />;
    case 'quality-assistant':
      return <DemoPlayer name="Metis" slides={quality} />;
    case 'invoice-approval':
      return <DemoPlayer name="AI Finance Assistant" slides={invoice} />;
    case 'experiment-design':
      return <DemoPlayer name={L('Deney Tasarımı', 'Experiment Design')} slides={experiment} />;
    default:
      return null;
  }
}
