import { encode } from '@darthmaim/barcode';
import type { FC } from 'react';

interface BarcodeProps {
  value: string;
  height?: number | 'auto';
  width?: number;
  flat?: boolean;
}

function renderBars(data: string, left: number, height: number) {
  const bars = [];
  const runs = /1+/g;
  let run: RegExpExecArray | null;
  while ((run = runs.exec(data)) !== null) {
    bars.push(<rect key={run.index} x={left + run.index} y={0} width={run[0].length} height={height}/>);
  }
  return bars;
}

export const Barcode: FC<BarcodeProps> = ({ value, height = 70, width, flat = false }) => {
  const encoded = encode(value);

  let left = 0;

  return (
    <svg viewBox={`0 0 ${encoded.width} 70`} height={height} width={width} textAnchor="middle" dominantBaseline="bottom" fontSize={11} fontFamily="monospace" shapeRendering="crispedges">
      {encoded.groups.map((group, index) => {
        const groupElement = (group.type !== 'quietZone' || group.text) && (
          <g key={index}>
            {group.type !== 'quietZone' && renderBars(group.data, left, group.type === 'marker' && !flat ? 66 : 60)}
            {group.text && (
              <text x={left + group.width / 2} y={69}>{group.text}</text>
            )}
          </g>
        );

        left += group.width;

        return groupElement;
      })}
    </svg>
  );
};
