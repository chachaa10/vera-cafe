import { useState } from 'react';
import useReveal from '../hooks/useReveal.js';
import { menuCategories } from '../data/site.js';

const countItems = (section) =>
  section.groups.reduce((total, group) => total + group.items.length, 0);

const initialOpenState = () => {
  const state = {};
  menuCategories.forEach((category, categoryIndex) => {
    category.sections.forEach((_, sectionIndex) => {
      state[`${categoryIndex}-${sectionIndex}`] = sectionIndex === 0;
    });
  });
  return state;
};

export default function FullMenu() {
  const revealRef = useReveal();
  const [activeCategory, setActiveCategory] = useState(0);
  const [openSections, setOpenSections] = useState(initialOpenState);
  const category = menuCategories[activeCategory];

  const handleTabKeyDown = (event, index) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const next = (index + direction + menuCategories.length) % menuCategories.length;
    setActiveCategory(next);
    document.getElementById(`menu-tab-${next}`)?.focus();
  };

  return (
    <section className="section menu-section reveal" id="menu" ref={revealRef} aria-labelledby="menu-title">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="kicker">
              <span aria-hidden="true">✦</span>
              The whole menu
            </p>
            <h2 id="menu-title">Full menu</h2>
          </div>
          <div className="menu-tabs" role="tablist" aria-label="Menu categories">
            {menuCategories.map((item, index) => (
              <button
                key={item.name}
                id={`menu-tab-${index}`}
                className={`menu-tab${activeCategory === index ? ' is-active' : ''}`}
                type="button"
                role="tab"
                aria-selected={activeCategory === index}
                aria-controls={`menu-panel-${index}`}
                tabIndex={activeCategory === index ? 0 : -1}
                onClick={() => setActiveCategory(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div
          className="menu-panel"
          id={`menu-panel-${activeCategory}`}
          role="tabpanel"
          aria-labelledby={`menu-tab-${activeCategory}`}
        >
          {category.sections.map((section, sectionIndex) => {
            const key = `${activeCategory}-${sectionIndex}`;
            const isOpen = Boolean(openSections[key]);
            const triggerId = `menu-trigger-${key}`;
            const panelId = `menu-collapse-${key}`;

            return (
              <div className={`accordion${isOpen ? ' is-open' : ''}`} key={`${section.name}-${sectionIndex}`}>
                <h3 className="accordion__heading">
                  <button
                    className="accordion__trigger"
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenSections((current) => ({ ...current, [key]: !current[key] }))
                    }
                  >
                    <span className="accordion__label">
                      <span className="accordion__name">{section.name}</span>
                      <span className="accordion__count">{countItems(section)} items</span>
                    </span>
                    <span className="accordion__chevron" aria-hidden="true">
                      +
                    </span>
                  </button>
                </h3>

                <div
                  className="accordion__panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                >
                  <div className="accordion__inner">
                    <div className="accordion__content">
                      {section.sizes.length > 0 && (
                        <p className="menu-sizes">
                          {section.sizes.map((line) => (
                            <span key={line}>{line}</span>
                          ))}
                        </p>
                      )}

                      {section.groups.map((group, groupIndex) => (
                        <div className="menu-group" key={group.heading || `group-${groupIndex}`}>
                          {group.heading && <h4>{group.heading}</h4>}
                          <div className="menu-items">
                            {group.items.map((item, itemIndex) => (
                              <div
                                className="menu-item"
                                key={`${item.name}-${itemIndex}`}
                              >
                                <div className="menu-item__body">
                                  <p className="menu-item__name">{item.name}</p>
                                  {item.note && <span className="menu-item__note">{item.note}</span>}
                                  {item.description && (
                                    <p className="menu-item__description">{item.description}</p>
                                  )}
                                </div>
                                {item.price && <span className="menu-item__price">{item.price}</span>}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
