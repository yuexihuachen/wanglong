import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: '前端工程',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        技术选型、统一规范、测试、部署、监控、性能优化、重构，构建可持续的工程体系。
      </>
    ),
  },
  {
    title: '后端工程',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        探索需求、建立架构、深入设计。先明确功能与非功能需求及范围，再搭建架构，最后针对高可用、一致性等特性细化。
      </>
    ),
  },
  {
    title: '阅读与笔记',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        持续记录阅读、整理方法与个人知识库，看重可回看的理解，而不是收集量。
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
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
