var i = n(214958),
    r = n.n(i);
let a = new Set(["iPad", "Kindle", "Kindle Fire", "Nook", "PlayBook"]),
    s = new Set(["Android", "iOS", "Windows Phone"]),
    l =
        window?.navigator?.platform === "MacIntel" &&
        void 0 !== window?.navigator?.standalone &&
        window?.navigator?.maxTouchPoints > 1,
    o = a.has(r().product ?? "") || l,
    d = !o && s.has(r()?.os?.family ?? ""),
    u = r()?.os?.family === "iOS",
    c = r()?.os?.family === "Android";
n.d(t, {}, { Ct: c, Fr: d, KY: u, v1: o });
