t(582128);
var n = t(855986);
(t(47167), t(808728), t(994500), t(351906), t(287809), t(562153), t(644968));
var a = t(260498),
    r = t(246338);
function i(e) {
    return Array.isArray(e) ? e : "string" == typeof e && "" !== e ? [e] : [];
}
t.d(
    l,
    {},
    {
        Sj: function (e, l, t) {
            let n = i(l);
            return 0 === n.length
                ? [...e]
                : [...n.map((l) => e.find((e) => e.id === l) ?? t(l)), ...e.filter((e) => !n.includes(e.id))];
        },
        TN: i,
        Tj: function (e, l) {
            return (0, n.bG)([a.Ay], () => (0, r.Ux)(a.Ay.getProject(e), l), [l, e]);
        },
        U5: function (e, l) {
            return l.length < 25 ? [...e] : e.map((e) => (l.includes(e.id) ? e : { ...e, disabled: !0 }));
        },
    },
);
