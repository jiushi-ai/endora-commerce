// @ts-check

/** Stable sidebar translation key (`sidebar.main.category.<slug>`) with English label. */
function categoryLabel(slug, message) {
  return message;
}

/**
 * Production docs sidebar for Mobii Bidding Platform.
 * Kernel/module reference trees stay in the repo but are not linked here, so the
 * public /doc/ site only shows operator-facing Mobii guides (and their i18n).
 *
 * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  main: [
    {
      type: 'category',
      key: 'mobii-platform',
      label: categoryLabel('mobii-platform', 'Mobii Bidding Platform'),
      link: { type: 'doc', id: 'mobii/overview' },
      items: [
        'mobii/overview',
        'mobii/architecture',
        'mobii/roles-and-surfaces',
        'mobii/capabilities',
        'mobii/bidding-procurement',
        'mobii/operations-and-admin',
      ],
    },
  ],
};

module.exports = sidebars;
