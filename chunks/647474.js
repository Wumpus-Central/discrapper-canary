var r = n(477900),
    s = n(582128),
    o = n(503698),
    c = n.n(o),
    l = n(317097),
    i = n(52133),
    a = n(417098),
    u = n(821609),
    d = n(406810),
    m = n(834730),
    h = n(396583),
    f = n(421108),
    g = n(818348),
    v = n(146587),
    x = n(395822);
function N(t) {
    let { days: e } = t;
    return (0, r.jsxs)("div", {
        className: x.S5,
        children: [
            (0, r.jsx)(d.ClockIcon, { size: "sm", color: "currentColor" }),
            (0, r.jsx)(m.E, {
                variant: "body-sm/medium",
                color: "currentColor",
                children: v.intl.formatToPlainString(v.t.BXpdIg, { days: e }),
            }),
        ],
    });
}
function b(t) {
    let {
        timeLeft: { days: e, hours: n, minutes: s, seconds: o },
    } = t;
    function l(t) {
        let e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            n = String(t).padStart(2, "0").split("");
        return (0, r.jsx)(r.Fragment, {
            children: n.map((t, n) =>
                (0, r.jsx)(
                    m.E,
                    {
                        className: c()(x.g2, { [x.$2]: e }),
                        variant: "body-sm/semibold",
                        color: "currentColor",
                        children: t,
                    },
                    n,
                ),
            ),
        });
    }
    function i() {
        return (0, r.jsx)(m.E, { className: x.At, variant: "body-lg/semibold", children: ":" });
    }
    return (0, r.jsxs)("div", {
        className: x.kz,
        children: [e > 0 && l(e), e > 0 && i(), l(n), i(), l(s), i(), l(o, !0)],
    });
}
n.d(
    e,
    {},
    {
        A: function (t) {
            let { className: e, color: n = "default", sticky: s = !1, children: o } = t,
                i = s ? x.qf : void 0;
            function d() {
                let {
                    className: t,
                    noticeColor: e,
                    customStyle: n,
                } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return (0, r.jsx)(a.$T, { className: t, color: e, style: n, children: o });
            }
            if ("nitro-pink" === n)
                return d({
                    className: c()(x.cI, x.p3, i, e),
                    customStyle: {
                        "--custom-notice-background": "var(--background-surface-highest)",
                        "--custom-notice-text": "var(--text-strong)",
                        "--custom-notice-button-hover": "var(--background-surface-highest)",
                    },
                });
            if ((0, l.qt)(n)) {
                let t = (0, l.OK)((0, l.LX)(n)) > 0.5 ? g.NJ.DARK : g.NJ.LIGHT;
                return (0, r.jsx)(u.N, {
                    theme: t,
                    children: (t) =>
                        d({
                            className: c()(t, x.cI, i, e),
                            customStyle: {
                                "--custom-notice-background": n,
                                "--custom-notice-text": "var(--text-strong)",
                                "--custom-notice-button-hover": n,
                            },
                        }),
                });
            }
            return (0, r.jsx)(u.N, {
                theme: g.NJ.DARK,
                children: (t) => d({ className: c()(t, x.cI, i, e), noticeColor: a.Hv.BRAND }),
            });
        },
        S: function (t) {
            let { endDatetime: e } = t,
                [n, o] = s.useState(() => (0, f.ZH)(e));
            return ((0, h.A)(() => {
                let t = (0, f.ZH)(e);
                o((e) => (null == t ? null : null != e && (0, i.A)(e, t) ? e : t));
            }, 1e3),
            null == n)
                ? null
                : n.days > 0
                  ? (0, r.jsx)(N, { days: n.days })
                  : (0, r.jsx)(b, { timeLeft: n });
        },
    },
);
