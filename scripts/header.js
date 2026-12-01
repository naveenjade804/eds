
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

export default async function decorate(block) {
  // Get navigation path from page metadata
  const navMeta = getMetadata('nav');

  // Default navigation path
  const navPath = navMeta
    ? new URL(navMeta, window.location).pathname
    : '/nav';

  // Load navigation fragment
  const fragment = await loadFragment(navPath);

  if (!fragment) return;

  // Add navigation content to header
  block.replaceChildren(...fragment.children);
}
