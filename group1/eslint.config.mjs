import next from 'eslint-config-next/core-web-vitals';
import ts from 'eslint-config-next/typescript';
// These two newer rules flag reading browser-only values (date, address, saved progress) after load, which a static site must do.
const config = [...next, ...ts, { rules: { 'react-hooks/set-state-in-effect': 'warn', 'react-hooks/refs': 'warn', '@next/next/no-img-element': 'off' } }, { ignores: ['out/**', '.next/**'] }];
export default config;
