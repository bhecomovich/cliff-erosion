// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const PAPER = '/paper/bluffs';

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
      id: 'bluffs',
      label: 'Reducing Bluff Erosion Risk Along Del Playa Drive',
      className: 'sidebar-paper-title',
    },
    {
      type: 'html',
      value: '<div class="sidebar-contents-label">Contents</div>',
      defaultStyle: true,
    },
    
    {type: 'link', label: 'Introduction', href: `${PAPER}#intro`},
    {type: 'category',
     label: 'The Problem',
     collapsed: false,
     href: `${PAPER}#problem`,
     items: [
       //{type: 'link', label: 'The Problem', href: `${PAPER}#problem`},
       {type: 'link', label: 'Geology of the Isla Vista Bluffs', href: `${PAPER}#geology`},
       {type: 'link', label: 'How Bluff Failure Occurs', href: `${PAPER}#how`},
       {type: 'link', label: 'Why This Winter Matters', href: `${PAPER}#winter`},
       {type: 'link', label: 'Public Safety and Housing Impacts', href: `${PAPER}#safety`}, ], 
    },
    {type: 'link', label: 'UCSB Student Survey', href: `${PAPER}#survey`},
    {type: 'link', label: 'Current Policy and Opportunities for Improvement', href: `${PAPER}#policy`},
    {type: 'category',
     label: 'Proposed Solutions and Policy Recommendations',
     collapsed: true,
     items: [
       {type: 'link', label: 'Proposed Solutions and Policy Recommendations', href: `${PAPER}#solutions`},
       {type: 'link', label: 'Drainage Improvements', href: `${PAPER}#drainage`},
       {type: 'link', label: 'Add a Drainage Review to Bluff Monitoring', href: `${PAPER}#review`},
       {type: 'link', label: 'Help Residents Recognize and Report Hazards', href: `${PAPER}#report`},
       {type: 'link', label: 'Prepare Residents for Temporary Closures and Evacuations', href: `${PAPER}#prepare`},
       {type: 'link', label: 'Evaluate Coastal Armoring Where Appropriate', href: `${PAPER}#armoring`},
       {type: 'link', label: 'Plan for Structural Cutbacks and Managed Retreat', href: `${PAPER}#retreat`}, ],
    },
    {type: 'link', label: 'Implementation Roadmap', href: `${PAPER}#roadmap`},
    {type: 'link', label: 'Conclusion', href: `${PAPER}#conclusion`},
    {type: 'link', label: 'References', href: `${PAPER}#references`,
      className: 'sidebar-contents-minor',
    },
  ],
};

export default sidebars;
