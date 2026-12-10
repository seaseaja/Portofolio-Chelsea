import { contourPaths } from '../lib/terrain';

// Topographic contour lines used as a section background.
export default function Topo({ seed, className = '' }) {
  const paths = contourPaths({ seed, width: 1600, height: 1000, summits: 5, rings: 10 });
  return <svg className={`topo ${className}`} viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    {paths.map((d, i) => <path key={i} d={d} pathLength="1" />)}
  </svg>;
}
