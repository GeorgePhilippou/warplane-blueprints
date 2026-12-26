/* Typical paint for each aircraft, without markings. Approximate screen colours, not matched to paint chips.
   a, b: upper colours; kind 0 plain, 1 soft-edged camouflage, 2 straight-edged; under: lower colour;
   cut: how far round the body the lower colour comes (-1 none, 0 half way, 1 all); size: spacing of the pattern in cm; hub: propeller hub */
const PAINT = (() => {
  const early = { a: '#7a6446', b: '#465140', under: '#b7c4a6', kind: 1, cut: -.42, size: 1, hub: '#25272a' };
  const later = { a: '#6f7a80', b: '#465140', under: '#a3abb0', kind: 1, cut: -.42, size: 1, hub: '#b7c4a6' };
  return {
    spitfire: early, hurricane: early, spitfire5: later, spitfire9: later,
    mosquito: { ...later, size: 1.3, hub: '#6f7a80' },
    lancaster: { ...early, under: '#2b2d30', cut: .5, size: 1.9 },
    bf109: { a: '#7f8468', b: '#4d5a45', under: '#a5bccb', kind: 2, cut: .5, size: 1, hub: '#4d5a45' },
    fw190: { a: '#7b7c84', b: '#555c57', under: '#a9b8c2', kind: 2, cut: .5, size: 1, hub: '#41454a' },
    mustang: { a: '#bfc5ca', b: '#bfc5ca', under: '#bfc5ca', kind: 0, cut: -1, metal: 1, glare: [40, 300, '#565c43'], hub: '#8d9499' },
    superhornet: { a: '#8b969e', b: '#8b969e', under: '#a9b3b9', kind: 0, cut: -.1 },
    tomcat: { a: '#b9bfbf', b: '#b9bfbf', under: '#f0f1ec', kind: 0, cut: -.25 },
    darkstar: { a: '#3c4046', b: '#3c4046', under: '#33363b', kind: 0, cut: -.3 }
  };
})();
