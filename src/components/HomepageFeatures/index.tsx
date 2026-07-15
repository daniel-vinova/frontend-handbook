import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: JSX.Element;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Material UI',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Hướng dẫn sử dụng thư viện component MUI — Button, theme, layout và
        customization.{' '}
        <Link to="/blog/how-to-use-material-ui-library">Đọc ngay →</Link>
      </>
    ),
  },
  {
    title: 'React Patterns',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Cách tổ chức business logic và các JSX patterns thường gặp trong dự án
        React.{' '}
        <Link to="/blog/jsx-patterns">Xem patterns →</Link>
      </>
    ),
  },
  {
    title: 'Dễ mở rộng',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Thêm bài blog mới trong thư mục <code>blog/</code> — site tự động build
        và deploy. Xem hướng dẫn trong{' '}
        <Link to="/docs/intro">Getting Started</Link>.
      </>
    ),
  },
];

function Feature({title, Svg, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): JSX.Element {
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
