export function loginWithNetwork({ phone }: { phone: string }) {
  window.location.href = `/authz/nv/start?phone=${encodeURIComponent(phone)}`;
}
