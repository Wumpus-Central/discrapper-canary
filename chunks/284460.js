t.d(n, { hO: () => x });
var l = t(435558),
    i = t.n(l),
    a = t(826059),
    r = t(478676),
    s = t.n(r),
    o = t(182490);
let d = {
    ...s().defaultRules.image,
    order: s().defaultRules.link.order - 0.5,
    requiredFirstCharacters: ["!"],
    parse: (e) => ({ type: o.D.TEXT, content: e[0] }),
};
var c = t(862316),
    u = t(605275);
let m = (0, t(551965).A)([
        i().pick(u.Ay.RULES, ["text", "link"]),
        { image: d },
        (0, c.Ay)({ enableBuildOverrides: !1, mustConfirmExternalLink: !0, enableEmojiClick: !1, emojiFocusable: !1 }),
    ]),
    g = a.aV(m);
function x(e, n) {
    return g(e, !0, { allowLinks: !0, ...n });
}
a.X(m);
