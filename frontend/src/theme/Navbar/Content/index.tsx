import React, {type ReactNode} from 'react';
import {useThemeConfig} from '@docusaurus/theme-common';
import {splitNavbarItems, useNavbarMobileSidebar} from '@docusaurus/theme-common/internal';
import NavbarItem, {type Props as NavbarItemConfig} from '@theme/NavbarItem';
import NavbarColorModeToggle from '@theme/Navbar/ColorModeToggle';
import NavbarMobileSidebarToggle from '@theme/Navbar/MobileSidebar/Toggle';
import NavbarLogo from '@theme/Navbar/Logo';

/** The sections are Zinc's segmented tabs; search, language, GitHub and mode are its secondary controls. */
export default function NavbarContent(): ReactNode {
  const mobileSidebar = useNavbarMobileSidebar();
  const [sections, tools] = splitNavbarItems(useThemeConfig().navbar.items as NavbarItemConfig[]);
  return (
    <div className="navbar__inner">
      <div className="navbar__items">
        {!mobileSidebar.disabled && <NavbarMobileSidebarToggle />}
        <NavbarLogo />
        <div className="zn-tabs-list tb-sections">
          {sections.map((item, i) => (
            <NavbarItem key={i} {...item} />
          ))}
        </div>
      </div>
      <div className="navbar__items navbar__items--right">
        {tools.map((item, i) => (
          <NavbarItem key={i} {...item} />
        ))}
        <NavbarColorModeToggle className="tb-mode" />
      </div>
    </div>
  );
}
