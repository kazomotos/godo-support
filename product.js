// Enhance the screenshot links with an accessible tablist when JavaScript is available.
const gallery = document.querySelector('[data-gallery]');

if (gallery) {
  const tablist = gallery.querySelector('[data-gallery-tabs]');
  const tabs = [...tablist.querySelectorAll('a')];
  const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));

  if (tabs.length && panels.every(panel => gallery.contains(panel))) {
    function activate(index, focus = false) {
      tabs.forEach((tab, position) => {
        const selected = index === position;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[position].hidden = !selected;
      });
      if (focus) tabs[index].focus();
    }

    function revealLink() {
      const index = tabs.findIndex(tab => tab.hash === location.hash);
      if (index >= 0) activate(index);
      return index;
    }

    tablist.setAttribute('role', 'tablist');
    tabs.forEach((tab, index) => {
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panels[index].id);
      panels[index].setAttribute('role', 'tabpanel');
      panels[index].setAttribute('aria-labelledby', tab.id);
      tab.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        activate(index);
      });
    });

    tablist.addEventListener('keydown', event => {
      const index = tabs.indexOf(event.target);
      if (index < 0) return;
      const destinations = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
        ' ': index,
      };
      if (!Object.hasOwn(destinations, event.key)) return;
      event.preventDefault();
      activate(destinations[event.key], true);
    });

    const currentPanel = revealLink();
    if (currentPanel < 0) activate(0);
    window.addEventListener('hashchange', revealLink);
  }
}
