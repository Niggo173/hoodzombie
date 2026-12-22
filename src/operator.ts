export interface PublicOperator {
  ownerName: string;
  postalAddress: string;
  publicEmail: string;
}

/** Build-time input only. Never import this module into browser scripts. */
export function readOperator(env: Record<string, unknown>, required = false): PublicOperator | null {
  const keys = ['HOODZOMBIE_OPERATOR_NAME', 'HOODZOMBIE_OPERATOR_ADDRESS', 'HOODZOMBIE_OPERATOR_EMAIL'] as const;
  const values = keys.map(key => typeof env[key] === 'string' ? (env[key] as string).trim() : '');
  if (!values.some(Boolean) && !required) return null;
  if (values.some(value => !value || value.length > 500 || /[<>\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(value))) {
    throw new Error('Complete, approved operator build values are required; values are never logged.');
  }
  const [ownerName, postalAddress, publicEmail] = values;
  if (/[\r\n]/.test(ownerName) || /[\r\n]/.test(publicEmail) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(publicEmail)) {
    throw new Error('Invalid operator build input; values are never logged.');
  }
  return { ownerName, postalAddress, publicEmail };
}
