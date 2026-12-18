export interface Pub {
  title: string; authors: string[]; venue: string; year: number; kind: string;
  doi?: string; url?: string; pdf?: string; note?: string; code?: string;
}
export const publications: Pub[] = [
  {
    title: 'A Behavioral Theory for Distributed Systems with Weak Recovery',
    authors: ['Giovanni Fabbretti', 'Ivan Lanese', 'Jean-Bernard Stefani'], kind: 'Journal', year: 2025,
    venue: 'Logical Methods in Computer Science, Volume 21, Issue 3 (July 2025)',
    doi: '10.46298/lmcs-21(3:1)2025', url: 'https://arxiv.org/abs/2406.12574',
    note: 'Journal version of the 2024 arXiv preprint.',
  },
  {
    title: 'A Theory of Reversible Distributed Systems with Failures and Recovery',
    authors: ['Giovanni Fabbretti'], kind: 'PhD thesis', year: 2024,
    venue: 'Université Grenoble Alpes, Inria. Defended 11 October 2024',
    url: 'https://theses.hal.science/tel-05020404', pdf: '/files/fabbretti-phd-thesis-2024.pdf',
  },
  {
    title: 'Reversibility with Holes (Work in Progress)',
    authors: ['Giovanni Fabbretti', 'Ivan Lanese', 'Jean-Bernard Stefani'], kind: 'Conference', year: 2024,
    venue: 'Reversible Computation (RC 2024), LNCS 14680, pp. 69–74. Springer',
    doi: '10.1007/978-3-031-62076-8_5',
    code: 'https://github.com/gfabbretti8/reversibility-with-holes-lean',
    note: 'Lean 4 formalization of the corresponding thesis chapter available on GitHub.',
  },
  {
    title: 'Generation of a Reversible Semantics for Erlang in Maude',
    authors: ['Giovanni Fabbretti', 'Ivan Lanese', 'Jean-Bernard Stefani'], kind: 'Conference', year: 2022,
    venue: 'Formal Methods and Software Engineering (ICFEM 2022), LNCS 13478, pp. 106–122. Springer',
    doi: '10.1007/978-3-031-17244-1_7',
  },
  {
    title: 'Reversibility in Erlang: Imperative Constructs',
    authors: ['Pietro Lami', 'Ivan Lanese', 'Jean-Bernard Stefani', 'Claudio Sacerdoti Coen', 'Giovanni Fabbretti'],
    kind: 'Conference', year: 2022,
    venue: 'Reversible Computation (RC 2022), LNCS 13354, pp. 187–203. Springer',
    doi: '10.1007/978-3-031-09005-9_13', pdf: '/files/rc2022-imperative-constructs-tr.pdf',
    note: 'PDF is the technical report version.',
  },
  {
    title: 'Causal-Consistent Debugging of Distributed Erlang Programs',
    authors: ['Giovanni Fabbretti', 'Ivan Lanese', 'Jean-Bernard Stefani'], kind: 'Conference', year: 2021,
    venue: 'Reversible Computation (RC 2021), LNCS 12805, pp. 79–95. Springer',
    doi: '10.1007/978-3-030-79837-6_5', pdf: '/files/rc2021-causal-consistent-debugging.pdf',
  },
];
