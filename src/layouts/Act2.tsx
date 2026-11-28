import { Asset } from '../components/Asset';
import { Eyebrow, rise } from '../components/Bits';
import { ArrowRight, Check, CityIcon, ReadIcon, TrustIcon } from '../components/Icons';
import type { AssumptionsSlide, NeedsSlide, SolvingSlide } from '../types';
import type { LayoutProps } from './shared';

const ICONS = { read: ReadIcon, trust: TrustIcon, city: CityIcon };

export function Solving({ slide }: LayoutProps<SolvingSlide>) {
  return (
    <div className="solving">
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <h1 className="headline rise" style={rise(1)}>
        {slide.headline}
      </h1>
      <ol className="solving__rows">
        {slide.rows.map((r, i) => {
          const Icon = ICONS[r.icon];
          return (
            <li className="solving__row rise" style={rise(2 + i)} key={r.problem}>
              <span className="solving__icon">
                <Icon size={56} />
              </span>
              <span className="solving__problem">{r.problem}</span>
              <ArrowRight className="solving__arrow" size={56} />
              <span className="solving__answer">{r.answer}</span>
            </li>
          );
        })}
      </ol>
      <p className="aside rise" style={rise(5)}>
        {slide.support}
      </p>
    </div>
  );
}

export function Assumptions({ slide }: LayoutProps<AssumptionsSlide>) {
  return (
    <div className="assumptions">
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <h1 className="headline rise" style={rise(1)}>
        {slide.headline}
      </h1>
      <div className="assumptions__cols">
        <section className="assumptions__col rise" style={rise(2)}>
          <h2 className="col-label col-label--leaf">{slide.supported.label}</h2>
          <ul className="chips">
            {slide.supported.items.map((t) => (
              <li className="chip chip--leaf" key={t}>
                <Check size={30} />
                {t}
              </li>
            ))}
          </ul>
        </section>
        <section className="assumptions__col rise" style={rise(3)}>
          <h2 className="col-label col-label--accent">{slide.toTest.label}</h2>
          <ul className="chips">
            {slide.toTest.items.map((t) => (
              <li className="chip chip--outline" key={t}>
                {t}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export function Needs({ slide }: LayoutProps<NeedsSlide>) {
  return (
    <div className="needs">
      {slide.eyebrow && <Eyebrow>{slide.eyebrow}</Eyebrow>}
      <h1 className="headline rise" style={rise(1)}>
        {slide.headline}
      </h1>
      <div className="needs__grid">
        {slide.cards.map((c, i) => (
          <figure className="card need rise" style={rise(2 + i)} key={c.text}>
            <div className="need__who">
              <Asset src={c.image} alt={c.who} shape="circle" className="need__avatar" />
              <figcaption>{c.who}</figcaption>
            </div>
            <blockquote className="need__text">
              <p>“{c.text}”</p>
            </blockquote>
          </figure>
        ))}
      </div>
    </div>
  );
}
