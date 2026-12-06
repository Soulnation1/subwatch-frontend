let currentPath: string | null = null;

export const setCurrentPath = (path: string) => {
  currentPath = path;
};

// Only signed-in screens are worth returning to after re-authenticating.
const RESTORABLE = /^\/(dashboard|add-subscription|edit-subscription)(\/|$)/;

export const getRestorablePath = () =>
  currentPath && RESTORABLE.test(currentPath) ? currentPath : null;
