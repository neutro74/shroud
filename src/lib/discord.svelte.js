// Discord in the Apps Shard: the real Discord web app through the proxy. Once opened it stays loaded (calls and
// messages carry on) while you're elsewhere; its unread count comes from its tab title.
export const discord = $state({ opened: false, unread: 0, mention: false, ready: false, reload: 0 });
