// Cloud sync status strip: shows whether this device is syncing progress, with a link to sign in.
if (typeof dv !== "undefined") {
  const S = window.OCSync, box = dv.container.createDiv({ cls: "sn" });
  const paint = () => {
    if (!S) { box.innerHTML = `<span class="sn-dot"></span><span class="sn-t"><b>Sync across devices</b> works on the AstroPhys website and app.</span>`; return; }
    const on = !!S.user, bad = S.state === "err";
    box.className = "sn " + (on ? (bad ? "is-err" : "is-on") : "is-off");
    box.innerHTML = on
      ? `<span class="sn-dot"></span><span class="sn-t"><b>${bad ? "Sync problem" : "Progress syncs across your devices"}</b><small>${S.msg ? S.msg + " · " : ""}${S.user.email || "signed in"}</small></span><a class="sn-b" href="#!settings">Settings</a>`
      : `<span class="sn-dot"></span><span class="sn-t"><b>Progress is only on this device</b><small>Sign in once on each device (laptop, phone, desktop app) and everything follows you. Same account as OrgChem and Crystal Forge.</small></span><a class="sn-b is-main" href="#!settings">Sign in to sync</a>`;
  };
  paint();
  if (S) { (S.connect() || Promise.resolve()).then(paint, paint); }
  if (window.OCStore && dv.component) dv.component.register(window.OCStore.on(ev => { if (ev.type === "sync") paint(); }));
}
