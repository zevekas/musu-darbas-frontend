/**
 * Full-page loading state. Only a marker: while it is rendered, index.html
 * shows the #splash spinner.
 */
export function PageLoader() {
  return <div data-page-loading role="status" aria-busy="true" />
}
