(() => {
  const projectDetails = {
    dashboard: {
      kicker: '01 / DATA ANALYTICS · JAN 2025 — FEB 2025',
      title: 'KPI & Measurement Trend Dashboard',
      subtitle: 'A data visualization project focused on production performance, measurement trends and cost visibility.',
      challenge: 'Production and measurement information needs to be reviewed across current and historical records. Finding abnormal patterns and understanding performance trends can be difficult when information is not structured for quick review.',
      analysis: 'The project focused on organizing production data into streamlined data models and making trend changes and abnormalities easier to identify through visual analysis.',
      solution: 'Developed streamlined data models and interactive dashboards to analyze current and historical production data, visualize KPI and measurement-value trends, and provide a cost view for review.',
      impact: 'Created a consolidated visual way to review trends, spot unusual patterns and support data-driven decisions for continuous process improvement. No quantified savings or percentage improvement is claimed.',
      tags: ['Power BI', 'Data Modeling', 'KPI Monitoring', 'Trend Analysis', 'Cost Dashboard'],
      note: 'Dashboard graphic is an illustrative portfolio visual; actual source data and confidential production values are not displayed.'
    },
    conveyor: {
      kicker: '02 / DOWNTIME REDUCTION · APR 2024',
      title: 'Machine & Conveyor Error Reduction',
      subtitle: 'A process-response concept based on the sequence between conveyor sensor activation and a machine interlock error.',
      challenge: 'A material shift on the conveyor could trigger the minor sensor, stop the conveyor and subsequently cause a machine interlock error.',
      analysis: 'The observed sequence included an approximately two-minute gap between the conveyor error and the machine error. This created a short window in which the conveyor issue could be addressed before the downstream machine error occurred.',
      solution: 'Identify the conveyor error as the first signal and prioritize resolving the material-shift / conveyor issue within the available two-minute window to prevent the machine interlock error.',
      impact: 'The approach uses early response to the initial conveyor fault to help avoid a subsequent machine error and associated downtime. The resume does not specify a measured downtime reduction, so no numerical result is claimed.',
      tags: ['Root-Cause Thinking', 'Sensor Monitoring', 'Interlock Prevention', 'Downtime Reduction'],
      note: 'Process illustration is schematic and not a representation of a specific machine layout.'
    },
    jig: {
      kicker: '03 / SAFETY & FIXTURE CONCEPT · AUG 2022',
      title: 'Short-Circuit Prevention Sliding Jig',
      subtitle: 'A sliding cover concept for safer visual inspection of cells arranged in a 30-cell tray.',
      challenge: 'The tray contains 30 cells arranged in three columns. During inspection, the operator picks each cell, checks it under a microscope for visual defects and returns it to its original position. Handling multiple exposed cells creates a risk of accidental contact.',
      analysis: 'The inspection method required access to the row being checked while keeping the other rows protected from unintended contact during handling.',
      solution: 'Designed a sliding jig for the inspection tray. It exposes only the row under inspection while covering the remaining rows, allowing the operator to focus on one row at a time.',
      impact: 'The design reduces the risk of accidental cell-to-cell contact during inspection, helping prevent short circuits and improve inspection safety. No quantified reduction is claimed.',
      tags: ['Fixture Design', 'Visual Inspection', 'Risk Prevention', 'Cell Safety', 'Sliding Jig'],
      note: 'The tray graphic is a simplified concept illustration, not a manufacturing drawing or dimensioned design.'
    }
  };

  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  menuToggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));

  const tabs = document.querySelectorAll('.skill-tab');
  const panes = document.querySelectorAll('.skill-pane');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    const key = tab.dataset.skill;
    tabs.forEach(item => item.classList.toggle('active', item === tab));
    panes.forEach(pane => pane.classList.toggle('active', pane.dataset.pane === key));
  }));

  const modal = document.getElementById('projectModal');
  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('[data-project]').forEach(card => card.addEventListener('click', () => {
    const data = projectDetails[card.dataset.project];
    if (!data) return;
    document.getElementById('modalKicker').textContent = data.kicker;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalSubtitle').textContent = data.subtitle;
    document.getElementById('modalChallenge').textContent = data.challenge;
    document.getElementById('modalAnalysis').textContent = data.analysis;
    document.getElementById('modalSolution').textContent = data.solution;
    document.getElementById('modalImpact').textContent = data.impact;
    document.getElementById('modalDisclaimer').textContent = data.note;
    const tags = document.getElementById('modalTags');
    tags.replaceChildren(...data.tags.map(label => {
      const span = document.createElement('span'); span.textContent = label; return span;
    }));
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.querySelector('.modal-close').focus();
  }));
  modal?.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));
})();
