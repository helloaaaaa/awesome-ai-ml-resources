import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'AI/ML Roadmap',
    emoji: '🗺️',
    description: (
      <>
        A comprehensive roadmap to learn Machine Learning and Artificial Intelligence 
        from fundamentals to advanced topics.
      </>
    ),
  },
  {
    title: 'Curated Resources',
    emoji: '📚',
    description: (
      <>
        Hand-picked courses, books, projects, and tools to accelerate your AI/ML learning journey.
      </>
    ),
  },
  {
    title: 'Interview Prep',
    emoji: '💼',
    description: (
      <>
        Prepare for AI/ML job interviews with curated resources and practice problems.
      </>
    ),
  },
];

function Feature({emoji, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <div className={styles.featureEmoji}>{emoji}</div>
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
