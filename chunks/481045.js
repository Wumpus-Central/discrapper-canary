var n = i(477900),
    s = i(855986);
if (221552 == i.j) var r = i(939249);
if (221552 == i.j) var l = i(320448);
if (221552 == i.j) var a = i(646514);
if (221552 == i.j) var c = i(834730);
var d = i(253932),
    o = i(780964),
    u = i(766075),
    h = i(711014),
    f = i(115063),
    j = i(365258),
    v = i(926418),
    g = i(348642),
    x = i(146587),
    C = i(599583);
function p() {
    (0, u.openUserSettings)(o.WebUserSettings.ACTIVITY_PRIVACY_PANEL);
}
function m(t) {
    let { children: e, onClick: i } = t;
    return (0, n.jsxs)(r.D, {
        className: C.E1,
        onClick: i,
        children: [
            (0, n.jsx)("div", { className: C.j3, children: e }),
            (0, n.jsx)(l.ChevronSmallRightIcon, { color: a.A.colors.TEXT_SUBTLE, size: "xs" }),
        ],
    });
}
i.d(
    e,
    {},
    {
        L7: p,
        qA: function (t) {
            let { onClosePopout: e } = t,
                i = d.tz.useSetting(),
                r = (0, s.bG)([h.Ay], () => h.Ay.getFlattenedGuildIds()),
                l = (0, f.Kk)(),
                a = r.filter((t) => !l.has(t)),
                o = (0, j.AB)(a);
            return 0 === r.length
                ? null
                : (0, n.jsxs)(m, {
                      onClick: () => {
                          (e(), p());
                      },
                      children: [
                          (0, n.jsx)(c.E, {
                              variant: "body-sm/semibold",
                              children: x.intl.string(i ? g.default["3GrhnF"] : g.default["54ycKJ"]),
                          }),
                          (0, n.jsx)(v.l, { guildIds: o, prioritizeSelectedGuild: !0 }),
                      ],
                  });
        },
    },
);
