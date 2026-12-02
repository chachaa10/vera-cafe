import { orderingGuide } from '../data/site.js';

export default function OrderingGuide() {
  return (
    <section className="order-guide" aria-labelledby="order-guide-title">
      <div className="order-guide__head">
        <p className="kicker">{orderingGuide.title}</p>
        <h3 id="order-guide-title">{orderingGuide.intro}</h3>
      </div>

      <div className="order-guide__grid">
        {orderingGuide.prompts.map((prompt) => (
          <article className="order-guide__card" key={prompt.quote}>
            <p className="order-guide__quote">{prompt.quote}</p>
            <h4>{prompt.label}</h4>
            <p className="order-guide__description">{prompt.description}</p>
            <div className="order-guide__columns">
              {prompt.columns.map((column) => (
                <div key={column.heading}>
                  <h5>{column.heading}</h5>
                  <ul>
                    {column.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
