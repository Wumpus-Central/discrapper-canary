var t = a(477900),
    r = a(582128),
    i = a(520923),
    l = a(568767),
    c = a(129230),
    o = a(652215),
    s = a(897853);
let u = r.createContext(!1);
function d(n) {
    let { enabled: e, primaryActionVariant: a } = (0, l.R)("app_global_banner");
    return e ? (0, t.jsx)(_, { ...n, primaryActionVariant: a }) : n.legacy;
}
function _(n) {
    var e, a, l, d, _;
    let { noticeType: A, analyticsProperties: f, legacy: m, stateKey: h, className: k, ref: y, ...g } = n,
        [v, x] = r.useState(0),
        b = r.useContext(u),
        { onDismiss: E, primaryAction: I, link: j } = g,
        P = g;
    return (
        null != I &&
            (P = {
                ...P,
                primaryAction:
                    ((e = A),
                    (a = f),
                    {
                        ...(l = I),
                        onClick: (n) => {
                            (l.onClick(n), p(e, a));
                        },
                    }),
            }),
        null != j &&
            (P = {
                ...P,
                link:
                    ((d = A),
                    {
                        ...(_ = j),
                        onClick: (n) => {
                            (_.onClick?.(n), C(d, _.href));
                        },
                    }),
            }),
        null != E &&
            (P = {
                ...P,
                onDismiss: () => {
                    var n;
                    (c.default.track(o.HAw.APP_NOTICE_CLOSED, {
                        ...((n = f), n?.trial_id == null ? {} : { trial_id: n.trial_id }),
                        notice_type: A,
                    }),
                        E(),
                        x((n) => n + 1));
                },
            }),
        (0, t.jsx)(
            r.Fragment,
            { children: (0, t.jsx)("div", { ref: y, className: b ? s.T : k, children: (0, t.jsx)(i.q, { ...P }) }, v) },
            null == h ? A : `${A}:${h}`,
        )
    );
}
function p(n, e) {
    c.default.track(o.HAw.APP_NOTICE_PRIMARY_CTA_OPENED, { ...e, notice_type: n });
}
function C(n, e) {
    c.default.track(o.HAw.APP_NOTICE_ANCHOR_CLICKED, { notice_type: n, href: e });
}
a.d(
    e,
    {},
    {
        Ux: C,
        g1: p,
        g2: function (n) {
            let { children: e } = n;
            return (0, t.jsx)(u, { value: !0, children: e });
        },
        qg: function (n) {
            return "promotion" === n.variant ? (0, t.jsx)(d, { ...n }) : (0, t.jsx)(_, { ...n });
        },
    },
);
