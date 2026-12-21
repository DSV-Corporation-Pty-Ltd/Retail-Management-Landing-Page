/*
 * A link that leaves this site for the app itself.
 *
 * Every one of them opens in a new tab. Somebody reading about us and pressing
 * "Start free" is in the middle of deciding: taking the page away from them
 * means the comparison they were doing, and the pricing they had scrolled to,
 * are gone. The tab they came from is still there when they come back.
 *
 * It exists as a component rather than a target= on seventeen anchors so the
 * eighteenth cannot be written without it. rel is not optional: a new tab
 * opened with target alone can reach back at this page through window.opener.
 */
export default function AppLink({ href, children, ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  )
}
