import clsx from 'clsx';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Create It',
    image: '/img/testar.jpg',
    description: (
      <>
        
      </>
    ),
  },
  {
    title: 'Test It',
    image: '/img/creait.jpg',
    description: (
      <>
        
      </>
    ),
  },
  {
    title: 'Download It',
    image: '/img/download.jpg',
    description: (
      <>
        
      </>
    ),
  },
];

function Feature({image, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <img src={image} className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <h3>{title}</h3>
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
