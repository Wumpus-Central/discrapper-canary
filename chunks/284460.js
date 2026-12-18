n.d(t, { hO: () => g });
var l = n(435558),
    i = n.n(l),
    a = n(826059),
    r = n(478676),
    s = n.n(r),
    o = n(182490);
let d = {
    ...s().defaultRules.image,
    order: s().defaultRules.link.order - 0.5,
    requiredFirstCharacters: ["!"],
    parse: (e) => ({ type: o.D.TEXT, content: e[0] }),
};
var u = n(862316),
    c = n(605275);
let m = (0, n(551965).A)([
        i().pick(c.Ay.RULES, ["text", "link"]),
        { image: d },
        (0, u.Ay)({ enableBuildOverrides: !1, mustConfirmExternalLink: !0, enableEmojiClick: !1, emojiFocusable: !1 }),
    ]),
    x = a.aV(m);
function g(e, t) {
    return x(e, !0, { allowLinks: !0, ...t });
}
a.X(m);
