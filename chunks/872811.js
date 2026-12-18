(r.r(e), r.d(e, { default: () => j }));
var a = r(477900),
    i = r(582128),
    n = r(115560),
    s = r(607399),
    l = r(43990),
    c = r(534514),
    u = r(834730),
    d = r(289873),
    o = r(129230),
    h = r(723702);
(r(323874), r(14289), r(35956));
var f = r(855986),
    m = r(157559),
    _ = r(308528),
    p = r(273626),
    I = r(793574),
    E = r(688810),
    A = r(909338),
    T = r(429913),
    x = r(143133),
    P = r(976860),
    v = r(287809),
    b = r(257269),
    g = r(146587),
    k = r(549462);
function C(t) {
    let { match: e } = t,
        r = (0, P.UC)() ?? [],
        { analyticsLocations: a } = (0, E.Ay)([...r, I.A.ACTIVITY_DETAIL_PAGE]),
        { applicationId: n } = e.params,
        [s] = (0, T.A)([n]),
        l = s?.bot?.id,
        c = (0, f.bG)([v.default], () => v.default.getCurrentUser());
    return (
        i.useEffect(() => {
            if (null == n || null == l || null == c) return;
            let t = new URL(location.href);
            (async () => {
                try {
                    await _.default.openPrivateChannel({ recipientIds: l });
                    let e = t.searchParams.get("referrer_id") ?? void 0,
                        { customId: r } = await (0, b.d9)(
                            n,
                            t.searchParams.get("link_id"),
                            t.searchParams.get("custom_id"),
                        );
                    await p.A.launch({
                        applicationId: n,
                        fromLink: !0,
                        linkChannelId: (0, A.D)(t),
                        customId: r,
                        referrerId: e,
                        analyticsLocations: a,
                    });
                } catch (t) {}
            })();
        }, [a, n, l, c]),
        i.useEffect(() => {
            let t = setTimeout(() => {
                null == l &&
                    m.A.show({
                        title: g.intl.string(g.t.PtobXW),
                        body: g.intl.string((0, x.dU)(g.t["IOy+I5"], k.default.KxWFP3)),
                    });
            }, 5e3);
            return () => {
                clearTimeout(t);
            };
        }, [l]),
        null
    );
}
var w = r(652215),
    y = r(613057),
    D = r(168071);
function j(t) {
    let { applicationId: e } = t.match.params,
        [f, m] = i.useState(!1),
        _ = i.useRef(!1),
        [p, I] = i.useState(null),
        E = !h.isPlatformEmbedded && !s.Fr && !f,
        A = i.useMemo(() => (0, n.A)(), []);
    return (i.useEffect(() => {
        E &&
            !0 !== _.current &&
            (Promise.resolve()
                .then(r.bind(r, 129014))
                .then((t) => {
                    let { default: r } = t;
                    r.request(w.e$_.DEEP_LINK, {
                        type: y.XK.ACTIVITIES,
                        params: { applicationId: e, url: location.href, attemptId: A },
                    })
                        .then((t) => {
                            let r = t ?? !1;
                            (I(r),
                                o.default.track(w.HAw.ACTIVITY_DEEP_LINK_ATTEMPTED, {
                                    application_id: e,
                                    source_url: location.href,
                                    attempt_id: A,
                                    rpc_success: r,
                                }));
                        })
                        .catch(() => {
                            (I(!1),
                                o.default.track(w.HAw.ACTIVITY_DEEP_LINK_ATTEMPTED, {
                                    application_id: e,
                                    source_url: location.href,
                                    attempt_id: A,
                                    rpc_success: !1,
                                }));
                        })
                        .then(() => r.disconnect());
                }),
            (_.current = !0));
    }, [e, E, A]),
    E && !1 !== p)
        ? !0 === p
            ? (0, a.jsxs)("div", {
                  className: D.k,
                  children: [
                      (0, a.jsx)(c.D, { variant: "heading-xxl/semibold", children: g.intl.string(g.t.csrAMJ) }),
                      (0, a.jsx)(u.E, { variant: "body-xs/semibold", children: g.intl.string(g.t["m1+IBn"]) }),
                      (0, a.jsx)(l.$, { variant: "primary", text: g.intl.string(g.t.fIv16B), onClick: () => m(!0) }),
                  ],
              })
            : (0, a.jsxs)("div", {
                  className: D.k,
                  children: [
                      (0, a.jsx)(c.D, { variant: "heading-xxl/semibold", children: g.intl.string(g.t["Z+hCVU"]) }),
                      (0, a.jsx)(d.y, {}),
                  ],
              })
        : (0, a.jsx)(C, { ...t });
}
