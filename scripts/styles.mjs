import { cpSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'

// Add static imports only to browser modules. Node and declaration files remain CSS-free.
const groups = {
   'grouped-menu': 'GroupedMenu',
   buttons: 'GroupedMenu Button Dialog PlaybackControls Surfaces',
   navigation: 'Navigation',
   inputs: 'Inputs',
   surfaces: 'Surfaces',
   forms: 'Avatar ChoiceFields DetailList FormFields InfoCard InlineNotice SearchField TagEditor',
   collection: 'EmptyState FavoriteButton SearchField',
   settings: 'FluentToggle SliderSettingCard SwitchRow WindowPositionDock',
   sliders: 'PillSlider PillTrack SegmentedPillChooser SliderSettingCard TimelinePill',
   'segmented-pill': 'SegmentedPillChooser',
   'card-chooser': 'CollapsibleCardChooser',
   'multi-select-tiles': 'MultiSelectTiles',
   feedback: 'Toast Tooltip',
   dialog: 'Dialog',
   disclosure: 'Disclosure',
   dropdown: 'DropdownMenu',
   grid: 'ResponsiveGrid',
}

cpSync('src/styles', 'dist/styles', { recursive: true })
writeFileSync('dist/styles.css', '@import "./styles/styles.css";\n')
const common = ['base', 'tokens', 'motion']
for (const file of readdirSync('src/components/ui').filter((name) => name.endsWith('.tsx'))) {
   const name = file.slice(0, -4)
   const styles = Object.entries(groups)
      .filter(([, names]) => names.split(' ').includes(name))
      .map(([group]) => 'components/' + group)
   if (name === 'FluentIcon' || name === 'Icons') styles.push('icons')
   if (!styles.length) throw new Error('Assign styles for ' + name)
   const path = 'dist/components/ui/' + name + '.js'
   const imports = [...common, ...styles].map((style) => "import '../../styles/" + style + ".css'").join('\n')
   writeFileSync(path, imports + '\n' + readFileSync(path, 'utf8'))
}
