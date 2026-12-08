(() => {
  const toc = document.querySelector('.post-toc');
  const content = document.querySelector('.post-content');
  if (!toc || !content) return;

  const headings = content.querySelectorAll('h2, h3, h4, h5, h6');
  if (!headings.length) return;

  const root = document.createElement('ul');
  const parents = [];

  headings.forEach((heading, index) => {
    if (!heading.id) {
      const base = `section-${index + 1}`;
      let id = base;
      let suffix = 1;
      while (document.getElementById(id)) id = `${base}-${suffix++}`;
      heading.id = id;
    }

    const level = Number(heading.tagName.slice(1));
    while (parents.length && parents[parents.length - 1].level >= level) {
      parents.pop();
    }

    let list = root;
    if (parents.length) {
      const parent = parents[parents.length - 1];
      if (!parent.children) {
        parent.children = document.createElement('ul');
        parent.item.appendChild(parent.children);
      }
      list = parent.children;
    }

    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = `#${encodeURIComponent(heading.id)}`;
    link.textContent = heading.textContent;
    item.appendChild(link);
    list.appendChild(item);
    parents.push({ level, item });
  });

  toc.querySelector('nav').appendChild(root);
  toc.hidden = false;
})();
