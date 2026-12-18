var n,
    s = i(743368),
    a = i(975807),
    l = i(723702),
    r = i(196099);
i(375776);
var c = i(727811),
    o = i(263910),
    d = i(102488),
    u = i(631368),
    m = i(336506),
    x = i(146587),
    g = (((n = {}).DEFAULT = "default"), (n.SUBSCRIBE = "subscribe"), n);
i.d(
    t,
    {},
    {
        N: g,
        z: function () {
            let e,
                t = (0, u.$)(),
                { status: i, requestInProgress: n, redirect: g } = (0, d.L)(),
                h = (0, o.A)(g),
                f = (0, r.M)("xbox");
            if (t === u.C.NO_ACCESS) return { kind: "subscribe", text: x.intl.string(x.t.sEAnVH) };
            let p = (function (e) {
                switch (e) {
                    case c.P.NOT_CLAIMED:
                    case c.P.CLAIM_IN_PROGRESS:
                        return { text: x.intl.string(m.default.EL3rU4) };
                    case c.P.CLAIMED:
                        return {
                            text: x.intl.string(m.default["0mQ2U6"]),
                            icon: s.LinkExternalMediumIcon,
                            iconPosition: "end",
                        };
                    case c.P.CANCELLATION_IN_PROGRESS:
                        return { text: x.intl.string(m.default.wBz9aO), disabled: !0 };
                }
            })(i);
            if (t === u.C.NONE)
                return {
                    kind: "default",
                    claimStatus: i,
                    requestInProgress: n,
                    text: p.text,
                    disabled: !0,
                    loading: !0,
                    icon: p.icon,
                    iconPosition: p.iconPosition,
                };
            if (i === c.P.NOT_CLAIMED || i === c.P.CLAIM_IN_PROGRESS)
                e = () => {
                    h();
                };
            else if (i === c.P.CLAIMED) {
                let t = (0, l.uF)() ? "msxbox://" : "https://xbox.com/play";
                e = () => {
                    ((0, a.A)(t), f(r.H.PARTNER_PAGE_REDIRECT, t));
                };
            }
            return {
                kind: "default",
                claimStatus: i,
                requestInProgress: n,
                text: p.text,
                disabled: (p.disabled ?? !1) || n,
                loading: n,
                icon: p.icon,
                iconPosition: p.iconPosition,
                onClick: e,
            };
        },
    },
);
