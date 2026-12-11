var i = n(477900);
n(582128);
var r = n(350835),
    a = n(451394),
    s = n(687966),
    l = n(323384),
    o = n(432017),
    d = n(748562),
    c = n(765379),
    u = n(189117),
    _ = n(82149),
    E = n(566903),
    A = n(864436),
    f = n(200041);
function h(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return (0, _.Cy)(e)
        ? a.StageIcon
        : (0, c.A)(e) || (0, u.$_)(e)
          ? t
              ? s.GameControllerIcon
              : l.AppsIcon
          : e.type === r.$.PLAYING
            ? s.GameControllerIcon
            : e.type === r.$.LISTENING
              ? o.MusicIcon
              : e.type === r.$.WATCHING || e.type === r.$.STREAMING
                ? d.TvIcon
                : e.type === r.$.COMPETING
                  ? s.GameControllerIcon
                  : null;
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    activity: t,
                    textVariant: n,
                    textClassName: r,
                    iconClassName: a,
                    hideIcon: s = !1,
                    hideText: l = !1,
                    hideTooltip: o = !1,
                    canTruncate: d = !0,
                } = e,
                { text: c, tooltip: u } = (0, E.A)(t, !0),
                _ = h(t),
                I = null != _ && !s;
            return (0, i.jsx)(f.A, {
                icon: I ? (0, i.jsx)(A.A, { icon: _, className: a }) : void 0,
                text: c ?? "",
                textVariant: n,
                textClassName: r,
                hideTooltip: o,
                canTruncate: d,
                "aria-label": u ?? "",
                hideText: l,
            });
        },
        f: h,
    },
);
