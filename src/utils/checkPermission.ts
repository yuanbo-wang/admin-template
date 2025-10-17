export const checkPermission = (): boolean => {
  const isRoot = localStorage?.getItem("isRoot");
  return isRoot === "true";
};
