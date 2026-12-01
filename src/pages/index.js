
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';
import Admonition from '@theme/Admonition';
 
const PAPER_URL = '/paper/zombie';
 
const takeaways = [
  '<strong>Del Playa’s bluffs face erosion risks.</strong> Waves and rainwater weaken the bluff, and El Niño conditions increase the severity of the problem.',
  '**Immediate action should focus on drainage and public safety.** Improving drainage, implementing drainage reviews, educating residents, and creating plans can reduce risk.',
  'Long-term solutions require property-specific planning. Coastal armoring may help some properties but has drawbacks, while cutbacks and managed retreat may become necessary.',
];
 
export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description={siteConfig.tagline}>
      <main className={styles.page}>
        <Link to={PAPER_URL} className={styles.titleLink}>
          <h1 className={styles.title}>
            Reducing Bluff Erosion Risk Along Del Playa Drive
          </h1>
        </Link>
 
        <div className="byline">
          <span><strong>Arul Goel</strong><br/>UC Santa Barbara</span>
          <span><strong>Brian Hecomovich</strong><br/>UC Santa Barbara</span>
          <span><strong>Kayla Spalding</strong><br/>UC Santa Barbara</span>
          <span><strong>Maxwell Wilde</strong><br/>UC Santa Barbara</span>
        </div><br />
        <Admonition type="note" title="Key Takeaways">
          <ul>
            {takeaways.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Admonition>
 
        <Link to={PAPER_URL} className={styles.readMore}>
          Read the full working paper →
        </Link>
      </main>
    </Layout>
  );
}
