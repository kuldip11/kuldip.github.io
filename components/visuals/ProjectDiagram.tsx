import { useId } from 'react';

import { DiagramMotion } from '@/components/motion/DiagramMotion';
import { visualCopy, type DiagramKind } from '@/content/visuals';

import type { ReactNode } from 'react';

type Node = { x: number; y: number; width: number; height: number; label: string; detail?: string; accent?: boolean };
type Diagram = {
  width: number;
  height: number;
  nodes: Node[];
  paths: string[];
  labels: { x: number; y: number; text: string }[];
};

const connect = (a: Node, b: Node) => {
  const x1 = a.x + a.width / 2,
    y1 = a.y + a.height,
    x2 = b.x + b.width / 2,
    y2 = b.y;
  return `M${x1} ${y1} V${(y1 + y2) / 2} H${x2} V${y2}`;
};

const layout = (kind: DiagramKind, compact: boolean): Diagram => {
  const width = compact ? 360 : 720;
  const gap = compact ? 10 : 14;
  const inset = compact ? 14 : 30;
  const nodes: Node[] = [],
    paths: string[] = [],
    labels: Diagram['labels'] = [];
  const row = (items: readonly string[], y: number, height = 42) => {
    const columns = 3,
      cell = (width - inset * 2 - gap * (columns - 1)) / columns;
    return items.map((label, index) => ({
      x: inset + (index % columns) * (cell + gap),
      y: y + Math.floor(index / columns) * (height + gap),
      width: cell,
      height,
      label,
    }));
  };
  const wide = (label: string, y: number, height = 48, detail?: string): Node => ({
    x: inset,
    y,
    width: width - inset * 2,
    height,
    label,
    detail,
    accent: true,
  });
  if (kind === 'kotak') {
    const c = visualCopy.diagrams.kotak;
    const shell = wide(c.shell, 16);
    const journeys = row(c.modules, 94);
    const shared = wide(c.shared, compact ? 226 : 232);
    const services = c.services.map((label, i) => ({
      x: inset + i * ((width - inset * 2 + gap) / 2),
      y: compact ? 307 : 314,
      width: (width - inset * 2 - gap) / 2,
      height: 42,
      label,
    }));
    nodes.push(shell, ...journeys, shared, ...services);
    journeys.forEach((node) => {
      paths.push(connect(shell, node), connect(node, shared));
    });
    services.forEach((node) => paths.push(connect(shared, node)));
    return { width, height: compact ? 366 : 374, nodes, paths, labels };
  }
  if (kind === 'assivo') {
    const c = visualCopy.diagrams.assivo;
    const tiles = Array.from({ length: 6 }, (_, i) => ({
      x: inset + i * ((width - inset * 2 + 6) / 6),
      y: 32,
      width: (width - inset * 2 - 30) / 6,
      height: 26,
      label: '',
    }));
    labels.push({ x: width / 2, y: 18, text: c.modules });
    const components = wide(c.components, 85, 42);
    const cache = wide(c.cache, 164, compact ? 106 : 96);
    const api = wide(c.api, compact ? 309 : 300, 42);
    nodes.push(...tiles, components, cache, api);
    tiles.forEach((node) => paths.push(connect(node, components)));
    paths.push(connect(components, cache), connect(cache, api));
    c.operations.forEach((text, i) => labels.push({ x: width / 2, y: 210 + i * 18, text }));
    return { width, height: compact ? 368 : 360, nodes, paths, labels };
  }
  if (kind === 'servora') {
    const c = visualCopy.diagrams.servora;
    const apps = row(c.apps, 18, 42);
    const shared = wide(c.shared, 158, 44);
    const packages = row(c.packages, 242, 36);
    nodes.push(...apps, shared, ...packages);
    apps.forEach((node) => paths.push(connect(node, shared)));
    packages.forEach((node) => paths.push(connect(shared, node)));
    labels.push({ x: width / 2, y: 365, text: c.facts });
    return { width, height: 386, nodes, paths, labels };
  }
  const c = visualCopy.diagrams.concierge;
  c.steps.forEach((label, index) => nodes.push(wide(label, 16 + index * 92, 62, c.details[index])));
  nodes.slice(1).forEach((node, i) => paths.push(connect(nodes[i], node)));
  labels.push({ x: width / 2, y: 382, text: c.note });
  return { width, height: 405, nodes, paths, labels };
};

export const ProjectDiagram = ({ kind, compact = false }: { kind: DiagramKind; compact?: boolean }) => {
  const id = useId();
  const copy = visualCopy.diagrams[kind];
  const graph = layout(kind, compact);
  const stage = (y: number) => Math.round((y / graph.height) * 5);
  const pathStage = (path: string) => stage(Number(path.match(/^M[\d.]+ ([\d.]+)/)?.[1] ?? 0));
  return (
    <figure className={`project-diagram ${compact ? 'diagram-compact' : 'diagram-full'}`}>
      <div
        className="diagram-scroll"
        tabIndex={compact ? undefined : 0}
        role={compact ? undefined : 'region'}
        aria-label={compact ? undefined : copy.label}
      >
        <DiagramMotion>
          <svg
            className="diagram-svg"
            viewBox={`0 0 ${graph.width} ${graph.height}`}
            role="img"
            aria-labelledby={`${id}-title ${id}-desc`}
          >
            <title id={`${id}-title`}>{copy.label}</title>
            <desc id={`${id}-desc`}>{copy.description}</desc>
            <g className="diagram-connectors" fill="none">
              {graph.paths.map((path, index) => (
                <path
                  key={index}
                  d={path}
                  data-stage={pathStage(path)}
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset="0"
                />
              ))}
            </g>
            <g className="diagram-signals" fill="none" aria-hidden="true">
              {graph.paths.map((path, index) => (
                <path key={index} d={path} data-stage={pathStage(path)} pathLength="1" strokeDasharray="0.12 0.88" />
              ))}
            </g>
            {graph.nodes.map((node, index) => (
              <g
                className={node.accent ? 'diagram-node diagram-node-accent' : 'diagram-node'}
                key={`${index}-${node.label}`}
                data-stage={stage(node.y)}
              >
                <rect x={node.x} y={node.y} width={node.width} height={node.height} rx="9" />
                {node.label ? (
                  <text
                    x={node.x + node.width / 2}
                    y={node.y + (node.detail || node.height > 80 ? 24 : node.height / 2 + 5)}
                    textAnchor="middle"
                  >
                    {compact && node.label === 'Kitchen Display' ? (
                      <>
                        <tspan x={node.x + node.width / 2} dy="-8">
                          Kitchen
                        </tspan>{' '}
                        <tspan x={node.x + node.width / 2} dy="16">
                          Display
                        </tspan>
                      </>
                    ) : (
                      node.label
                    )}
                  </text>
                ) : null}
                {node.detail ? (
                  <text className="diagram-detail" x={node.x + node.width / 2} y={node.y + 50} textAnchor="middle">
                    {node.detail}
                  </text>
                ) : null}
              </g>
            ))}
            <g className="diagram-annotations">
              {graph.labels.map((label, index) => (
                <text key={index} x={label.x} y={label.y} textAnchor="middle">
                  {label.text}
                </text>
              ))}
            </g>
          </svg>
        </DiagramMotion>
      </div>
      {!compact ? (
        <figcaption>
          {copy.caption}
          <span className="diagram-scroll-hint">{visualCopy.diagramHint}</span>
        </figcaption>
      ) : null}
    </figure>
  );
};

export const AbstractInterface = ({ kind }: { kind: 'map' | 'ledger' }) => {
  const id = useId();
  const blocks: ReactNode[] =
    kind === 'map'
      ? [
          <path
            key="grid"
            d="M100 0V240M160 0V240M220 0V240M280 0V240M60 60H360M60 120H360M60 180H360M90 220 150 150 210 170 305 55"
          />,
          ...[
            [145, 100],
            [230, 165],
            [280, 65],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="14" />
              <circle className="abstract-pin" cx={x} cy={y} r="4" />
            </g>
          )),
        ]
      : [
          <path key="rows" d="M94 80H330M94 120H330M94 160H330M94 200H330M230 65V215" />,
          ...[88, 128, 168].map((y, i) => (
            <g key={i}>
              <rect x="110" y={y} width="72" height="8" rx="4" />
              <rect x="250" y={y} width="54" height="8" rx="4" />
            </g>
          )),
        ];
  return (
    <div className="abstract-interface">
      <svg viewBox="0 0 360 240" role="img" aria-labelledby={id}>
        <title id={id}>{kind === 'map' ? visualCopy.abstract.map : visualCopy.abstract.ledger}</title>
        <rect className="abstract-window" x="10" y="12" width="340" height="216" rx="12" />
        <path d="M10 46H350M76 46V228" />
        <g className="abstract-content">{blocks}</g>
        <path className="abstract-sidebar" d="M28 70H58M28 92H52M28 114H58M28 136H48" />
      </svg>
      <p>{kind === 'map' ? visualCopy.abstract.mapCaption : visualCopy.abstract.ledgerCaption}</p>
    </div>
  );
};
