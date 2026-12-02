import { useMemo, useState } from 'react';
import OrderingGuide from './OrderingGuide.jsx';
import useReveal from '../hooks/useReveal.js';
import { menuCategories } from '../data/site.js';

const countItems = (section) =>
  section.groups.reduce((total, group) => total + group.items.length, 0);

const itemSearchText = (item) =>
  [item.name, item.note, item.description].filter(Boolean).join(' ').toLowerCase();

const filterCategory = (source, term) => {
  const query = term.trim().toLowerCase();
  if (!query) return source;

  const sections = source.sections.reduce((matches, section) => {
    const sectionText = [
      section.name,
      ...(section.sizes || []),
      ...(Array.isArray(section.blurb)
        ? section.blurb
        : section.blurb
          ? [section.blurb]
          : []),
    ]
      .join(' ')
      .toLowerCase();
    const sectionMatches = sectionText.includes(query);

    const groups = section.groups
      .map((group) => {
        if (sectionMatches || group.heading?.toLowerCase().includes(query)) return group;
        return { ...group, items: group.items.filter((item) => itemSearchText(item).includes(query)) };
      })
      .filter((group) => group.items.length > 0);

    if (groups.length > 0) matches.push({ ...section, groups });
    return matches;
  }, []);

  return { ...source, sections };
};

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
  const [query, setQuery] = useState('');
  const category = menuCategories[activeCategory];
  const visibleCategory = useMemo(() => filterCategory(category, query), [category, query]);
  const hasMatches = visibleCategory.sections.length > 0;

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
        </div>

        <OrderingGuide />

        <div className="menu-controls">
          <span className="menu-controls__spacer" aria-hidden="true" />

          <div className="menu-tabs-wrap">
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

          <label className="menu-search">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search menu"
              aria-label="Search menu"
            />
          </label>
        </div>

        <div
          className="menu-panel"
          id={`menu-panel-${activeCategory}`}
          role="tabpanel"
          aria-labelledby={`menu-tab-${activeCategory}`}
        >
          {!hasMatches && (
            <p className="menu-empty">No items match "{query.trim()}".</p>
          )}

          {visibleCategory.sections.map((section, sectionIndex) => {
            const key = `${activeCategory}-${sectionIndex}`;
            const isOpen = query.trim() ? true : Boolean(openSections[key]);
            const triggerId = `menu-trigger-${key}`;
            const panelId = `menu-collapse-${key}`;
            const sectionSizes = section.sizes || [];
            const blurbLines = section.blurb
              ? Array.isArray(section.blurb)
                ? section.blurb
                : [section.blurb]
              : [];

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
                      {blurbLines.length > 0 && (
                        <div className="menu-blurb">
                          {blurbLines.map((line, lineIndex) => (
                            <p key={line} className={lineIndex === 0 ? 'menu-blurb__lead' : undefined}>
                              {line}
                            </p>
                          ))}
                        </div>
                      )}

                      {sectionSizes.length > 0 && (
                        <p className="menu-sizes">
                          {sectionSizes.map((line) => (
                            <span key={line}>{line}</span>
                          ))}
                        </p>
                      )}

                      {section.groups.map((group, groupIndex) => (
                        <div className="menu-group" key={group.heading || `group-${groupIndex}`}>
                          {group.heading && <h4>{group.heading}</h4>}
                          {group.sizes?.length > 0 && (
                            <p className="menu-sizes menu-sizes--group">
                              {group.sizes.map((line) => (
                                <span key={line}>{line}</span>
                              ))}
                            </p>
                          )}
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
