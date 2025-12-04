// GLOBAL CUSTOM COMPONENTS
import { useTranslations } from "next-intl";
import ListItemLink from "components/reuseable/links/ListItemLink";
import DropdownToggleLink from "components/reuseable/links/DropdownToggleLink";
// LOCAL CUSTOM COMPONENTS
import renderLinks from "./render-links";
// CUSTOM DATA
import { pages } from "data/navigation";

export default function PagesNavItem() {
  const t = useTranslations();

  return (
    <li className="nav-item dropdown">
      <DropdownToggleLink title="Pages" className="nav-link dropdown-toggle" />

      <ul className="dropdown-menu">
        {pages.map((item) => {
          // If item has children, render as dropdown submenu
          if (item.children && item.children.length > 0) {
            return (
              <li className="dropdown dropdown-submenu dropend" key={item.id}>
                <DropdownToggleLink title={t(item.title)} className="dropdown-item dropdown-toggle" />
                <ul className="dropdown-menu">
                  {item.children.map((child) => (
                    <ListItemLink
                      key={child.id}
                      href={child.url || "#"}
                      title={t(child.title)}
                      linkClassName="dropdown-item"
                    />
                  ))}
                </ul>
              </li>
            );
          }
          
          // If item has no children, render as direct link
          return (
            <ListItemLink
              key={item.id}
              href={item.url || "#"}
              title={t(item.title)}
              linkClassName="dropdown-item"
            />
          );
        })}
      </ul>
    </li>
  );
}
