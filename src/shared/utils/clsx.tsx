export const clsx = (...classes: (string | undefined)[]) => {
  return classes.filter(Boolean).join(' ')
}
