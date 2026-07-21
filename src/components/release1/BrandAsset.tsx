import Image from 'next/image';

type AssetKind = 'foundry' | 'principia' | 'edition0';

const ASSETS: Record<AssetKind, { src: string; alt: string; width: number; height: number }> = {
  foundry: {
    src: '/assets/identity-v1/foundry-mark-candidate.png',
    alt: 'Candidate Paradox Foundry flask, infinity and gear mark',
    width: 205,
    height: 205,
  },
  principia: {
    src: '/assets/identity-v1/principia-candidate.png',
    alt: 'Candidate Principia Paradoxica split gold and crimson infinity mark',
    width: 138,
    height: 64,
  },
  edition0: {
    src: '/assets/identity-v1/edition0-seal-candidate.png',
    alt: 'Candidate Edition 0 open-book seal',
    width: 900,
    height: 620,
  },
};

interface BrandAssetProps {
  kind: AssetKind;
  compact?: boolean;
}

export default function BrandAsset({ kind, compact = false }: BrandAssetProps) {
  const asset = ASSETS[kind];
  return (
    <figure className={`pf-brand-asset pf-brand-asset--${kind}${compact ? ' pf-brand-asset--compact' : ''}`}>
      <Image src={asset.src} alt={asset.alt} width={asset.width} height={asset.height} priority={compact} unoptimized />
      {!compact ? <figcaption>IMAGINATIVE · CANDIDATE · HOLD · TEMPORARY V1 USE</figcaption> : null}
    </figure>
  );
}
