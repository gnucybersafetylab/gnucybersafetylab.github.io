# RoboRacer Korea homepage refresh

Approved by user on 2026-12-11: a brighter, more refined homepage, simplified navigation and clearer Korea logo, racing-oriented imagery, updated copy and a horizontal domestic-race timeline in the middle. Preserve right-hand translucent Upcoming Races overlay, nearest event first. Show screenshots before committing/pushing.

## Approach
Selected: light editorial page with charcoal racing hero and orange identity. Alternatives discussed: fully dark racing theme or minor cleanup of existing design. Keep Jekyll/Bootstrap and existing public URLs. A static hero replaces rotating slogans; concise pathways replace repeated introduction/anonymous testimonials and obsolete share widgets. Retain template attribution.

## Page structure
Global white navigation with existing RoboRacer wordmark + explicit KOREA label. Menu: races, build/learn, research, community, about; preserve all existing destinations in submenus. Hero: new image of several small autonomous cars competing, short Korean headline and two next-event links in right overlay. Quick resource paths, concise mission, horizontal domestic history 2022–2026, build/learn/research links, actual existing race videos, partnership call-to-action, cleaned footer links.

## Timeline
Five year nodes with a visible horizontal connecting line; seven domestic events, chronological 2022 through 2026. Multiple events in 2025 and 2026 remain distinct. Localized dates/cities and original event or record links; no invented results, attendance metrics or testimonials. Scrollable horizontally on narrow screens, keyboard-focusable with optional prev/next controls. Planned 2027 events stay in Upcoming, not historical timeline.

2022 Jeju Dec12–13; 2023 Yeosu Oct17–19; 2024 Jeju Oct29–31 (competition dates per orientation PDF, distinct from conference dates); 2025 Incheon Nov4–6 per ICCAS competition schedule; 2025 Changwon Nov30–Dec1; 2026 Busan PNU Jan25–27 per event site; 2026 Busan IFAC Aug24–27. IFAC event uses neutral title because international numbering differs from Korea listing. Record source URLs in YAML.

## Scope and verification
New homepage CSS/JS scoped to .rr-home. Shared navigation stylesheet isolated from legacy header selectors. Source edits only, leave dirty _site and BOM files alone. Build to /tmp. Check event order, dates, sources, keyboard/mobile menu, timeline scrolling, responsive overflow and local links; fresh review then screenshots before commits. Hero is generated promotional art; actual videos clearly sourced to existing Record page. Existing separate PNU/ICRA sites unaffected.

## Added source-backed press section
User requested newspaper and online coverage during implementation. Add six curated external items in _data/press.yml, displayed by publication date on /news/ and three explicitly featured items on home. Sources: Yonhap, Asia Economy, Pusan National University official press/department notice, IFAC October 2026 newsletter. Show publisher, date and category; editorial paraphrase summaries only, no copied article photos/full text. Preserve month-only precision for newsletter issue. IFAC 2026 explicitly included in timeline and press.
