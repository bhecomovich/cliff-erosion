// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const PAPER = '/paper/zombie';

/**
 * Manually built so the left rail doubles as the paper's own table of
 * contents (a "default template" left sidebar), instead of a doc-nav
 * sidebar on the left plus a separate on-page TOC on the right.
 *
 * Each link's #anchor must match the {#anchor} at the end of a heading
 * in whitepaper.md. If you rename a heading's anchor, change it here too.
 */

const sidebars = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'zombie',
      label: 'Reducing Bluff Erosion Risk Along Del Playa Drive',
      className: 'sidebar-paper-title',
    },
    {
      type: 'html',
      value: '<div class="sidebar-contents-label">Contents</div>',
      defaultStyle: true,
    },
    {type: 'link', label: '1. Introduction', href: `${PAPER}#executive`},
    {
      type: 'link',
      label: '2. The Problem',
      href: `${PAPER}#twoquotes`,
    },
    {type: 'link', label: '3. UCSB Student Survey', href: `${PAPER}#foursteps`},
    {type: 'link', label: '4. Current Policy and Opportunities for Improvement', href: `${PAPER}#costs`},
    {type: 'link', label: '5. Proposed Solutions and Policy Recommendations', href: `${PAPER}#survey`},
    {type: 'link', label: '6. Conclusion', href: `${PAPER}#calltoaction`},
    {
      type: 'link',
      label: 'Appendix A',
      href: `${PAPER}#appendix-a`,
      className: 'sidebar-contents-minor',
    },
    {
      type: 'link',
      label: 'References',
      href: `${PAPER}#references`,
      className: 'sidebar-contents-minor',
    },
  ],
};

export default sidebars;
