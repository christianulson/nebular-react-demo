import { Icon, Menu, MenuItem } from '@nebular-react/core';
import React from 'react';
import { Link } from 'react-router-dom';
import { pageMenuItems, type PageMenuItem } from './page-menu.items';

function renderMenuItems(items: PageMenuItem[]): React.ReactNode {
  return items.map((item) => {
    const icon = item.icon ? <Icon icon={item.icon} /> : undefined;

    if (item.children?.length) {
      return (
        <MenuItem key={item.id} id={item.id} title={item.title} icon={icon} group={item.group}>
          {renderMenuItems(item.children)}
        </MenuItem>
      );
    }

    if (item.to) {
      return (
        <MenuItem
          key={item.id}
          id={item.id}
          title={item.title}
          icon={icon}
          component={Link}
          to={item.to}
        />
      );
    }

    return <MenuItem key={item.id} id={item.id} title={item.title} icon={icon} href={item.href} />;
  });
}

export function PageMenu() {
  return <Menu multiple>{renderMenuItems(pageMenuItems)}</Menu>;
}
