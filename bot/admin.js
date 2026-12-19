const admins = new Set([process.env.ADMIN_CHAT_ID]);
const banned = new Set();

export const isAdmin = (id) => admins.has(String(id));
export const isBanned = (id) => banned.has(String(id));
export const addAdmin = (id) => admins.add(String(id));
export const removeAdmin = (id) => admins.delete(String(id));
export const banUser = (id) => banned.add(String(id));
export const unbanUser = (id) => banned.delete(String(id));
