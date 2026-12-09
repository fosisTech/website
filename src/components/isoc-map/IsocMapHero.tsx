import { IsocMap } from "@/components/isoc-map/IsocMap";
import type { MapCity } from "@/components/isoc-map/world";
import data from "@/content/isoc-map.json";
import { findIsoc, REGIONS } from "@/lib/isocs";

/** North to south, the order the camera visits them. */
const ROUTE = ["scotland", "ireland", "north", "midlands", "wales", "south", "london"];
const REGION_ROUTE = ROUTE.map((key) => REGIONS.find((region) => region.key === key)!);

const CITIES: MapCity[] = data.cities.map((city) => {
  const isocs = city.isocs.map((slug) => findIsoc(slug)!);
  return {
    name: city.name,
    x: city.x,
    z: city.z,
    mask: isocs.reduce((mask, isoc) => mask | (1 << REGION_ROUTE.findIndex((region) => region.group === isoc.group)), 0),
    isocs: isocs.map(({ slug, name }) => ({ slug, name })),
  };
});

/** Scroll-driven map of every ISoc. Builds the city list on the server from the directory. */
export function IsocMapHero() {
  return <IsocMap cities={CITIES} regions={REGION_ROUTE} />;
}
