"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ListingNote } from "@/components/drinks/listing-note";
import { DrinkCard } from "@/components/drinks/drink-card";
import { drinkProfiles, emptyFilters, filterDrinks, parseFilters, serializeFilters, type FilterState } from "@/lib/drinks/filter";
import { coffeeBases, type Drink } from "@/lib/drinks";
// Unfiltered home listing: coffee is owned here; Energy and Fizz show a short preview and link to their own pages.
const homeGroups = [
  { id: "coffee", title: "Secret menu coffee", intro: "Lattes, breves and mochas, with fan combinations first.", bases: ["Latte", "Breve", "Mocha"] },
  { id: "energy", title: "Fruity picks with 7 Energy", intro: "A few to start with.", bases: ["7 Energy"], href: "/energy-drinks", link: "See all 7 Brew energy drinks" },
  { id: "fizz", title: "Soda picks with 7 Fizz", intro: "Fruit flavors over soda.", bases: ["7 Fizz"], href: "/fizz-drinks", link: "See all 7 Brew Fizz drinks" },
] as const;
const PREVIEW_COUNT = 3;
type Group = "bases" | "profiles" | "flavors" | "formats";
export function DrinkBrowser({ drinks }: { drinks: readonly Drink[] }) {
  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  useEffect(() => { const read = () => setFilters(parseFilters(new URLSearchParams(window.location.search))); read(); window.addEventListener("popstate", read); return () => window.removeEventListener("popstate", read); }, []);
  function change(next: FilterState, replace = false) { setFilters(next); const query = serializeFilters(next); const url = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`; if (replace) window.history.replaceState(null, "", url); else window.history.pushState(null, "", url); }
  function toggle(group: Group, value: string) { const current=filters[group]; change({ ...filters, [group]: current.includes(value) ? current.filter(item => item !== value) : [...current,value] }); }
  const groups: {key: Group; title: string; options: string[]}[] = [
    {key:"bases",title:"Base",options:[...new Set(drinks.flatMap(d=>d.bases))]},
    {key:"profiles",title:"Flavor profile",options:[...new Set(drinks.flatMap(drinkProfiles))]},
    {key:"flavors",title:"Specific flavor",options:[...new Set(drinks.flatMap(d=>d.flavors))].sort()},
    {key:"formats",title:"Serving style",options:[...new Set(drinks.flatMap(d=>d.variants.flatMap(v=>v.formats)))]},
  ];
  const results=filterDrinks(drinks,filters);
  const active=filters.query.trim() || filters.sugarFree || groups.some(g=>filters[g.key].length);
  const coffeePicked=coffeeBases.every(base=>filters.bases.includes(base));
  const search=<><label className="search-label" htmlFor="drink-search">Search drinks</label><input id="drink-search" className="drink-search" type="search" placeholder="Search by drink or flavor" value={filters.query} onChange={e=>change({...filters,query:e.target.value}, true)} /></>;
  return <>
    <section className="hero"><div className="page-width hero-inner"><p className="eyebrow"><span aria-hidden="true" /> Unofficial fan guide</p><h1>7 Brew Secret Menu<span className="title-period">.</span></h1><p className="hero-description">Find fan combinations by flavor or base, then copy exactly what to say at the drive-thru.</p><div className="hero-search">{search}</div><div className="hero-actions"><div className="quick-picks" role="group" aria-label="Quick picks"><button type="button" aria-pressed={coffeePicked} onClick={()=>change(coffeePicked?emptyFilters:{...emptyFilters,bases:[...coffeeBases]})}>Coffee</button><button type="button" aria-pressed={filters.profiles.includes("Fruity")} onClick={()=>change(filters.profiles.includes("Fruity")?emptyFilters:{...emptyFilters,profiles:["Fruity"]})}>Fruity</button><button type="button" aria-pressed={filters.sugarFree} onClick={()=>change(filters.sugarFree?emptyFilters:{...emptyFilters,sugarFree:true})}>Sugar-Free Options</button></div></div></div></section>
    <div className="page-width drink-browser">
      <details className="filter-disclosure"><summary>Filters</summary><div className="drink-controls"><div className="filter-groups">{groups.map(group=><fieldset className="base-filters" key={group.key}><legend>{group.title}</legend><div className="filter-options">{group.options.map(option=><button type="button" key={option} className="filter-button" aria-pressed={filters[group.key].includes(option)} onClick={()=>toggle(group.key,option)}>{option}</button>)}</div></fieldset>)}</div><label className="sugar-filter"><input type="checkbox" checked={filters.sugarFree} onChange={e=>change({...filters,sugarFree:e.target.checked})}/><span>Documented sugar-free option</span></label><p className="filter-explanation">Guide-named sugar-free options may still contain sugar from milk, bases, or toppings. Confirm ingredients and availability with your stand.</p></div></details>
      <div className="results-heading"><p className="result-count" role="status" aria-live="polite">{active ? `${results.length} ${results.length===1?"drink":"drinks"} found` : `${drinks.length} drinks in this guide`}</p>{active && <button className="clear-filters" type="button" onClick={()=>change(emptyFilters)}>Clear all</button>}</div>
      <ListingNote />
      {active && <h2 className="sr-only">Matching drinks</h2>}
      {active && <p className="active-filters">Active: {[filters.query.trim() && `Search: ${filters.query.trim()}`,...filters.bases,...filters.profiles,...filters.flavors,...filters.formats,filters.sugarFree && "Sugar-free option"].filter(Boolean).join(" · ")}</p>}
      {!active ? homeGroups.map(group=>{const matches=drinks.filter(d=>d.bases.some(base=>(group.bases as readonly string[]).includes(base))); const shown="href" in group ? matches.slice(0,PREVIEW_COUNT) : matches; return <section key={group.id} id={group.id} className="catalog-group"><h2>{group.title}</h2><p className="section-note">{group.intro}</p><div className="drink-grid">{shown.map(drink=><DrinkCard key={drink.slug} drink={drink}/>)}</div>{"href" in group && <Link className="group-link" href={group.href}>{group.link} ({matches.length}) →</Link>}</section>;}) : results.length ? <div className="drink-grid">{results.map(drink=><DrinkCard key={drink.slug} drink={drink} sugarFree={filters.sugarFree} formats={filters.formats}/>)}</div> : <div className="empty-results"><p>No drinks match those filters. Try another flavor or base.</p><button type="button" onClick={()=>change(emptyFilters)}>Clear all</button></div>}
    </div>
  </>;
}
