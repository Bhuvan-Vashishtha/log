// Tenant isolation using Unix UIDs
// Note: This requires a Unix-like system. On Windows, this won't work as-is.

const { spawn } = require('child_process');
const os = require('os');

const isUnix = os.platform() !== 'win32';

const runAsTenant = (command, args, tenantId, callback) => {
  if (!isUnix) {
    console.warn('Tenant isolation with UIDs is not supported on Windows. Running without isolation.');
    const child = spawn(command, args, { stdio: 'inherit' });
    child.on('close', callback);
    return child;
  }

  // Get UID for tenant (simplified - in real impl, map tenantId to UID)
  const uid = getUidForTenant(tenantId);

  const child = spawn(command, args, {
    stdio: 'inherit',
    uid: uid,
    gid: uid
  });

  child.on('close', callback);
  return child;
};

const getUidForTenant = (tenantId) => {
  // Map tenantId to UID - in practice, use a mapping or database
  const baseUid = 1000; // Start from non-system UID
  return baseUid + parseInt(tenantId, 36); // Simple hash
};

const setTenantContext = (tenantId) => {
  if (!isUnix) return;

  const uid = getUidForTenant(tenantId);
  try {
    process.setuid(uid);
    process.setgid(uid);
  } catch (error) {
    console.error('Failed to set tenant UID:', error);
  }
};

module.exports = { runAsTenant, setTenantContext, isUnix };