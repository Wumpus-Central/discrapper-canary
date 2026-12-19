var i = n(477900);
n(582128);
var r = n(646514),
    l = n(462887),
    s = n(778712),
    a = n(369606),
    o = n(194261),
    c = n(736653),
    u = n(459793),
    d = n(927018),
    h = n(700696);
let C = {
        trophy: r.A.unsafe_rawColors.PRIMARY_400.css,
        locked: r.A.unsafe_rawColors.PRIMARY_400.css,
        unlocked: r.A.unsafe_rawColors.GREEN_330.css,
    },
    _ = {
        trophy: r.A.unsafe_rawColors.PRIMARY_400.css,
        locked: r.A.unsafe_rawColors.PRIMARY_400.css,
        unlocked: r.A.unsafe_rawColors.GREEN_330.css,
    };
function A(e) {
    let { achievementId: t, unlocked: n, size: r = s._3.SIZE_40 } = e,
        A = (0, c.Ay)(),
        E = (0, d.vM)(t);
    if (null == E) return null;
    let f = (0, s.Kj)(r),
        { name: g, rarity: T } = E,
        { color: p } = (0, d.ag)(T),
        m = (0, l.M)(A) ? C : _,
        S = (f.size - f.offset - 2 * f.stroke) * 0.8,
        N = f.size - f.stroke,
        I = { width: 0.4 * S, height: 0.4 * S },
        O = { width: I.width + 1, height: I.height + 1, right: f.stroke + 1, bottom: f.stroke + 1, padding: 0 };
    return (0, i.jsxs)("div", {
        className: h.kL,
        style: { width: N, height: N, padding: f.stroke },
        "aria-label": `${g() ?? ""}`,
        children: [
            (0, i.jsx)("div", {
                className: h.r5,
                children: (0, i.jsx)(a.TrophyIcon, { size: "custom", color: n ? p : m.trophy, width: S, height: S }),
            }),
            !n &&
                (0, i.jsx)("div", {
                    className: h.dq,
                    style: O,
                    children: (0, i.jsx)(o.LockIcon, { size: "custom", color: m.locked, ...I }),
                }),
            n &&
                T === d.md.LEGENDARY &&
                (0, i.jsx)("div", { className: h.dq, style: O, children: (0, i.jsx)(u.A, { className: h.ox, ...I }) }),
        ],
    });
}
((A.Sizes = s._3), n.d(t, {}, { A: A }));
