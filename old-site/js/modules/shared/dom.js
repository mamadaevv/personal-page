export function syncAriaRadioGroup(nodes, attrName, currentId) {
  nodes.forEach((node) => {
    const id = node.getAttribute(attrName);
    node.setAttribute("aria-checked", id === currentId ? "true" : "false");
  });
}
