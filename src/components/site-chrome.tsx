"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";

const api = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";
type Account = { name: string; role: "user" | "seller" | "admin"; image?: string };

export function SiteHeader() {
  const [account, setAccount] = useState<Account | null>(null);
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  useEffect(() => {
    let active = true;
    fetch(`${api}/profile`, { credentials: "include" })
      .then((response) => response.ok ? response.json() : null)
      .then((value: Account | null) => { if (active) setAccount(value); })
      .catch(() => { if (active) setAccount(null); });
    return () => { active = false; };
  }, []);
  const dashboard = account ? `/dashboard/${account.role}` : "/login";
  const links = <>
    <Link href="/browse" onClick={() => setOpen(false)}>Browse Listings</Link>
    <Link href="/categories" onClick={() => setOpen(false)}>Categories</Link>
    <Link href="/about" onClick={() => setOpen(false)}>About Us</Link>
    <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
  </>;
  return <header className={`nav wrap${open ? " nav-open" : ""}`}>
    <Link href="/" className="brand"><span className="brand-mark">b.</span>bechedaw<span className="brand-dot">.</span></Link>
    <nav className="nav-links">{links}</nav>
    <div className="nav-actions">
      <Link className="nav-sell" href={account?.role === "seller" ? "/dashboard/seller/listings/create" : "/become-seller"}>Start selling <ArrowUpRight size={15}/></Link>
      {account ? <div className="nav-account-wrap"><button className="nav-login nav-account" type="button" aria-expanded={accountOpen} onClick={() => setAccountOpen(!accountOpen)}>
        <span className="nav-avatar" style={account.image ? { backgroundImage: `url("${account.image}")`, color: "transparent" } : undefined}>{account.name.slice(0,1).toUpperCase()}</span>
        <span>{account.name.split(" ")[0]}</span>
      </button>{accountOpen&&<div className="nav-profile-menu"><Link href={dashboard} onClick={()=>setAccountOpen(false)}>Dashboard</Link>{account.role==="seller"&&<Link href="/dashboard/seller/listings" onClick={()=>setAccountOpen(false)}>My listings</Link>}<Link href={account.role==="seller"?"/dashboard/seller/purchases":`/dashboard/${account.role}/orders`} onClick={()=>setAccountOpen(false)}>My orders</Link><Link href={`/dashboard/${account.role}/profile`} onClick={()=>setAccountOpen(false)}>Profile settings</Link><button type="button" onClick={async()=>{await fetch(`${api}/auth/sign-out`,{method:"POST",credentials:"include"}).catch(()=>undefined);setAccount(null);setAccountOpen(false)}}>Log out</button></div>}</div> : <><Link className="nav-login" href="/login">Log in</Link><Link className="nav-login" href="/register">Register</Link></>}
    </div>
    <button className="mobile-menu" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    {open && <nav className="mobile-nav">{links}<Link href={dashboard} onClick={() => setOpen(false)}>{account ? "Dashboard" : "Log in / Register"}</Link>{account&&<><Link href={account.role==="seller"?"/dashboard/seller/purchases":`/dashboard/${account.role}/orders`} onClick={()=>setOpen(false)}>My orders</Link><Link href={`/dashboard/${account.role}/profile`} onClick={()=>setOpen(false)}>Profile settings</Link>{account.role==="seller"&&<Link href="/dashboard/seller/listings" onClick={()=>setOpen(false)}>My listings</Link>}<button type="button" onClick={async()=>{await fetch(`${api}/auth/sign-out`,{method:"POST",credentials:"include"}).catch(()=>undefined);setAccount(null);setOpen(false)}}>Log out</button></>}<Link href="/become-seller" onClick={() => setOpen(false)}>Start selling</Link></nav>}
  </header>;
}

export function SiteFooter() {
  const [subscribed, setSubscribed] = useState(false);
  return <footer className="footer"><div className="wrap">
    <div className="footer-main">
      <div className="footer-brand"><Link href="/" className="brand"><span className="brand-mark">b.</span>bechedaw<span className="brand-dot">.</span></Link><p>A little more life in every thing.<br/>Made with care in Bangladesh.</p><a href="mailto:hello@bechedaw.com">hello@bechedaw.com</a></div>
      <div className="footer-column"><b>Find your thing</b><Link href="/browse">Browse listings</Link><Link href="/categories">Categories</Link><Link href="/become-seller">Become a seller</Link></div>
      <div className="footer-column"><b>Get to know us</b><Link href="/about">About us</Link><Link href="/contact">Contact</Link><Link href="/terms">Terms</Link><a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">X ↗</a></div>
      <form className="footer-newsletter" onSubmit={(event) => { event.preventDefault(); setSubscribed(true); }}><label htmlFor="newsletter-email">Good finds, in your inbox</label><div><input id="newsletter-email" type="email" required placeholder="Your email address"/><button aria-label="Subscribe"><ArrowRight size={15}/></button></div><small role="status">{subscribed ? "Thanks, you’re on the list." : "A quiet note when something good comes along."}</small></form>
    </div>
    <div className="footer-bottom"><span>© 2026 Bechedaw. A community marketplace.</span><span>Thoughtfully made in Bangladesh <span className="bd-flag">●</span></span></div>
  </div></footer>;
}
