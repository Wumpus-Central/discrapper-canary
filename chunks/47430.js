a.d(n, { default: () => m });
var e = a(477900);
a(582128);
var r = a(939249),
    s = a(805251),
    i = a(688810),
    o = a(87719),
    c = a(968969),
    d = a(214754),
    l = a(682901);
a(652215);
var p = a(792996),
    f = a(6287),
    b = a(777133);
function u(t, n) {
    return (0, e.jsx)("span", { className: b.Ad, children: (0, e.jsx)(s.E, { type: "new", variant: "primary" }) }, n);
}
function m(t) {
    let { guildCount: n, onClose: a, analyticsLocations: s, ...b } = t,
        m = c.oj.useConfig({ location: "server_cap_roadblock" }),
        g = function (t, n) {
            return (0, e.jsx)(
                r.D,
                {
                    className: f.C,
                    tag: "span",
                    onClick: () => {
                        (a(), (0, o.e)());
                    },
                    children: t,
                },
                n,
            );
        },
        { analyticsLocations: C } = (0, i.Ay)(s);
    return (0, e.jsx)(i.f5, {
        value: C,
        children: (0, e.jsx)(d.A, {
            artURL: "https://cdn.discordapp.com/assets/content/e79d4cfdd618a7a39abcd4d48afd7b216dab54ca862f39d293270af910e517e7.png",
            brandRefresh: m
                ? {
                      appearance: "server-cap",
                      graphic: {
                          type: "image",
                          src: "https://cdn.discordapp.com/assets/content/cff6dd799331581d37f6b9e2d2ab99b4b7f4be20387bc4b98062a048bea2c948.svg",
                          aspectRatio: "6/4",
                      },
                      subtitle:
                          n < 100
                              ? p.intl.formatToPlainString(p.t["C+Hqzs"], { guildCount: n })
                              : p.intl.string(p.t.m0xavd),
                      secondaryCTA: p.intl.string(p.t.ZnqyZ2),
                      onSecondaryClick: function () {
                          (a(), (0, o.e)());
                      },
                  }
                : void 0,
            onClose: a,
            type: l.e.GUILD_CAP_MODAL_UPSELL,
            title: p.intl.string(p.t["CoNXB+"]),
            body:
                n < 100
                    ? p.intl.format(p.t["5qLH7B"], { guildCount: n, onAndMore: g, newBadgeHook: u })
                    : p.intl.format(p.t.mk9CS6, { onAndMore: g, newBadgeHook: u }),
            context: n < 100 ? p.intl.formatToPlainString(p.t["C+Hqzs"], { guildCount: n }) : p.intl.string(p.t.m0xavd),
            glowUp: p.intl.format(p.t["6Dl5X1"], { onAndMore: g }),
            ...b,
        }),
    });
}
