n.d(t, { hO: () => f });
var i = n(435558),
    l = n.n(i),
    r = n(826059),
    a = n(478676),
    s = n.n(a),
    o = n(182490);
let d = {
    ...s().defaultRules.image,
    order: s().defaultRules.link.order - 0.5,
    requiredFirstCharacters: ["!"],
    parse: (e) => ({ type: o.D.TEXT, content: e[0] }),
};
var c = n(862316),
    u = n(605275);
let g = (0, n(551965).A)([
        l().pick(u.Ay.RULES, ["text", "link"]),
        { image: d },
        (0, c.Ay)({ enableBuildOverrides: !1, mustConfirmExternalLink: !0, enableEmojiClick: !1, emojiFocusable: !1 }),
    ]),
    m = r.aV(g);
function f(e, t) {
    return m(e, !0, { allowLinks: !0, ...t });
}
r.X(g);
