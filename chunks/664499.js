e.d(t, { D: () => l });
var i = e(477900),
    a = e(582128),
    n = e(62617);
let d =
    "https://cdn.discordapp.com/assets/content/0fd43f7e4e4408e8dcd461685e82ba9be4aef3381402dd1b8dc3fcf20e42d8bb.png";
var c = e(785296);
let r = `${d} 1x, https://cdn.discordapp.com/assets/content/888ae448a91481e664a9b5edb253618c7349921eba00b0aae5362ecfd14775a3.png 2x, ${c.A} 3x`;
function l(s) {
    let { alt: t, ariaLabel: e, ariaHidden: c, role: l, width: o, height: h, className: x, style: m } = s,
        p = a.useMemo(
            () => (0, n.H)({ width: o, height: h, intrinsicWidth: 288, intrinsicHeight: 192, style: m }),
            [o, h, m],
        );
    return (0, i.jsx)("img", {
        style: p,
        src: d,
        srcSet: r,
        className: (0, n.Z)(x),
        alt: t,
        "aria-label": e,
        "aria-hidden": c,
        role: l ?? "img",
    });
}
l.asset = { kind: "illustration", width: 288, height: 192 };
