import LinkType from "types/link";
import ListItemLink from "components/reuseable/links/ListItemLink";

export default function renderLinks(links: LinkType[], keyPrefix: string = "") {
  return links.map((item, index) => (
    <ListItemLink 
      key={`${keyPrefix}-${item.id}-${index}`} 
      href={item.url || "#"} 
      title={item.title} 
      linkClassName="dropdown-item" 
    />
  ));
}
