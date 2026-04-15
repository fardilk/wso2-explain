import { useMDXComponents as getDocsMDXComponents } from 'nextra-theme-docs'

const defaultComponents = getDocsMDXComponents()

export function useMDXComponents(components) {
  return {
    ...defaultComponents,
    ...components,
  }
}
