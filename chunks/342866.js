var t = l(477900);
l(582128);
var i = l(778712),
    r = l(97808),
    a = l(469054),
    s = l(101058),
    u = l(854627),
    o = l(930349),
    d = l(146587);
let c = i._3.SIZE_72;
function g(e) {
    let {
            userId: n,
            guildId: l,
            avatarChange: i,
            shouldAnimate: a,
            imageInteractingClassName: o,
            imageDescription: d,
        } = e,
        { avatarSrc: g } = (0, u.A)({
            userId: n,
            guildId: l,
            avatarOverride: (0, s.V7)({ userId: n, image: i, canAnimate: a }),
            size: c,
            animateOnHover: !a,
        });
    return (0, t.jsx)(r.eu, {
        src: g,
        size: c,
        className: a ? o : void 0,
        "aria-label": d ?? void 0,
        "aria-hidden": null == d,
    });
}
l.d(
    n,
    {},
    {
        $: function (e, n, l) {
            return null != e
                ? ((e.assetOrigin === a.E.ARCHIVED_ASSET ? e.originalAsset.description : e.description) ??
                      d.intl.string(d.t["16GpW/"]))
                : null === e
                  ? l
                      ? d.intl.string(d.t["16GpW/"])
                      : null
                  : null != n || l
                    ? d.intl.string(d.t["16GpW/"])
                    : null;
        },
        A: function (e) {
            let {
                userId: n,
                guildId: l,
                avatarChange: i,
                fieldA11yLabel: r = d.intl.string(d.t.lqaIxI),
                imageInteractingClassName: a,
                imageDescription: s,
                ...u
            } = e;
            return (0, t.jsx)(o.A, {
                ...u,
                fieldA11yLabel: r,
                editButtonA11yLabel: d.intl.string(d.t["4OynCD"]),
                renderPreview: (e) =>
                    (0, t.jsx)(g, {
                        userId: n,
                        guildId: l,
                        avatarChange: i,
                        shouldAnimate: e,
                        imageInteractingClassName: a,
                        imageDescription: s,
                    }),
            });
        },
    },
);
