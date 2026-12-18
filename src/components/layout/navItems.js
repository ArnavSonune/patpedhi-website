import { deposits } from '../../data/deposits';
import { loans } from '../../data/loans';

// The main menu. type 'mega' = big panel with scheme cards, 'drop' = small list.
// Used by Header, MegaMenu, MobileMenu, Footer and the Sitemap page.
export const navItems = [
  { key: 'nav.home', href: '#home' },
  {
    key: 'nav.about', href: '#about', type: 'drop',
    children: [
      { key: 'nav.vision', href: '#about-vision' },
      { key: 'nav.board', href: '#about-board' },
      { key: 'nav.chairman', href: '#about-chairman' },
    ],
  },
  { key: 'nav.deposits', href: '#deposits', type: 'mega', kind: 'deposit', schemes: deposits, allKey: 'nav.allDeposits' },
  { key: 'nav.loans', href: '#loans', type: 'mega', kind: 'loan', schemes: loans, allKey: 'nav.allLoans' },
  { key: 'nav.rates', href: '#rates' },
  {
    key: 'nav.calculators', href: '#calculators', type: 'drop',
    children: [
      { key: 'nav.emi', href: '#calc-emi' },
      { key: 'nav.fd', href: '#calc-fd' },
    ],
  },
  { key: 'nav.branches', href: '#branches' },
  { key: 'nav.gallery', href: '#gallery' },
  { key: 'nav.downloads', href: '#download-forms' },
];
