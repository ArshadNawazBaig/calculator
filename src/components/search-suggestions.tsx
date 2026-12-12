"use client";
import {useEffect,useRef} from "react";
import {ChevronRight,SearchX} from "lucide-react";
import {ToolIcon} from "@/components/ui/tool-icon";
import {toolCategoryLabels as categoryLabels,type BrowseCategoryId} from "@/lib/site";
import type {ToolListing} from "@/lib/tool-listings";
import styles from "./search.module.css";

type SearchSuggestionsProps={
  inline?:boolean;
  id:string;
  matches:ToolListing[];
  total:number;
  activeIndex:number;
  category?:BrowseCategoryId;
  onActive:(index:number)=>void;
  onSelect:(slug:string)=>void;
  onBrowse:()=>void;
};

export function SearchSuggestions({inline=false,id,matches,total,activeIndex,category,onActive,onSelect,onBrowse}:SearchSuggestionsProps) {
  const listRef=useRef<HTMLUListElement>(null);
  useEffect(()=>{
    const list=listRef.current;
    if(list&&activeIndex<0){list.scrollTop=0;return;}
    const option=list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if(!list||!option)return;
    if(inline){option.scrollIntoView({block:'nearest'});return;}
    const top=option.offsetTop;
    if(top<list.scrollTop)list.scrollTop=top;
    else if(top+option.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=top+option.offsetHeight-list.clientHeight;
  },[activeIndex, matches, inline]);

  return <div className={`${styles.menu}${inline?` ${styles.inlineMenu}`:''}`}>
    <div className={styles.menuHeading}><span id={`${id}-label`}>Suggested calculators</span>{total>0&&<span>{total>matches.length?`${matches.length} of ${total}`:`Results: ${total}`}</span>}</div>
    <ul ref={listRef} id={id} role="listbox" aria-labelledby={`${id}-label`} className={styles.list}>
      {matches.map((tool,index)=><li key={tool.slug} id={`${id}-${index}`} role="option" aria-selected={activeIndex===index} tabIndex={-1} className={styles.option}
        onMouseDown={event=>event.preventDefault()} onPointerMove={event=>{if(event.pointerType==="mouse")onActive(index);}} onClick={()=>onSelect(tool.slug)}>
        <span className={styles.optionIcon}><ToolIcon slug={tool.iconSlug || tool.slug} size={21}/></span>
        <span className={styles.optionCopy}><span className={styles.optionTitle}>{tool.title}</span><span className={styles.optionCategory}>{categoryLabels[tool.category]}<span aria-hidden="true"> · </span>{tool.subcategory}</span></span>
        <ChevronRight className={styles.chevron} size={16} aria-hidden="true"/>
      </li>)}
    </ul>
    {!matches.length&&<div className={styles.empty}><SearchX size={24} aria-hidden="true"/><strong>{category?`No matches in ${categoryLabels[category].toLowerCase()}`:"No calculators found"}</strong><p>Try a shorter name, such as “loan” or “date”.</p></div>}
    <div className={styles.menuFooter}>
      <span className={styles.keyHint}><kbd>↑</kbd><kbd>↓</kbd> to navigate<span>·</span><kbd>↵</kbd> to open</span>
      {total>0?<button type="submit" tabIndex={inline?0:-1}>View all results<ChevronRight size={15} aria-hidden="true"/></button>:<button type="button" tabIndex={inline?0:-1} onClick={onBrowse}>{category?"Search all categories":"Browse all calculators"}<ChevronRight size={15} aria-hidden="true"/></button>}
    </div>
  </div>;
}
