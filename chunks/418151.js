n.d(t, { n7: () => s, RV: () => a });
var l = n(574211),
    i = n(146587);
let r = [l.Z.DESKTOP, l.Z.MOBILE, l.Z.CONSOLE, l.Z.ROBLOX];
function a(e) {
    if (null == e || 0 === e.length) return [];
    let t = new Set(e);
    return r.filter((e) => t.has(e));
}
function s(e) {
    switch (e) {
        case l.Z.DESKTOP:
            return i.intl.string(i.t.KT6uCJ);
        case l.Z.MOBILE:
            return i.intl.string(i.t["0DvssQ"]);
        case l.Z.CONSOLE:
            return i.intl.string(i.t.RT9Ccb);
        case l.Z.ROBLOX:
            return i.intl.string(i.t.MPURhG);
    }
}
