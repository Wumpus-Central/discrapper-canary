var t = i(477900),
    a = i(582128),
    r = i(520923),
    l = i(568767),
    o = i(129230),
    c = i(652215),
    s = i(897853);
let u = a.createContext(!1);
function p(n) {
    let { enabled: e, primaryActionVariant: i } = (0, l.R)("app_global_banner");
    return e ? (0, t.jsx)(d, { ...n, primaryActionVariant: i }) : n.legacy;
}
function d(n) {
    var e, i, l, p, d;
    let { noticeType: f, analyticsProperties: m, legacy: A, stateKey: k, className: x, ref: y, ...v } = n,
        [b, g] = a.useState(0),
        h = a.useContext(u),
        { onDismiss: j, primaryAction: P, link: E } = v,
        N = v;
    return (
        null != P &&
            (N = {
                ...N,
                primaryAction:
                    ((e = f),
                    (i = m),
                    {
                        ...(l = P),
                        onClick: (n) => {
                            (l.onClick(n), _(e, i));
                        },
                    }),
            }),
        null != E &&
            (N = {
                ...N,
                link:
                    ((p = f),
                    {
                        ...(d = E),
                        onClick: (n) => {
                            (d.onClick?.(n), C(p, d.href));
                        },
                    }),
            }),
        null != j &&
            (N = {
                ...N,
                onDismiss: () => {
                    var n;
                    (o.default.track(c.HAw.APP_NOTICE_CLOSED, {
                        ...((n = m), n?.trial_id == null ? {} : { trial_id: n.trial_id }),
                        notice_type: f,
                    }),
                        j(),
                        g((n) => n + 1));
                },
            }),
        (0, t.jsx)(
            a.Fragment,
            { children: (0, t.jsx)("div", { ref: y, className: h ? s.T : x, children: (0, t.jsx)(r.q, { ...N }) }, b) },
            null == k ? f : `${f}:${k}`,
        )
    );
}
function _(n, e) {
    o.default.track(c.HAw.APP_NOTICE_PRIMARY_CTA_OPENED, { ...e, notice_type: n });
}
function C(n, e) {
    o.default.track(c.HAw.APP_NOTICE_ANCHOR_CLICKED, { notice_type: n, href: e });
}
i.d(
    e,
    {},
    {
        Ux: C,
        g1: _,
        g2: function (n) {
            let { children: e } = n;
            return (0, t.jsx)(u, { value: !0, children: e });
        },
        qg: function (n) {
            return "promotion" === n.variant ? (0, t.jsx)(p, { ...n }) : (0, t.jsx)(d, { ...n });
        },
    },
);
