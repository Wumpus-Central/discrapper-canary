(r.r(t), r.d(t, { VerifyAccountDeekLink: () => _, VerifyAccountLoading: () => R, default: () => g }));
var n = r(477900),
    l = r(582128),
    i = r(806163),
    a = r(607399),
    c = r(590053),
    o = r(862482),
    u = r(289873),
    s = r(939249),
    d = r(77468);
let f = function () {
    let e = l.useRef(!0);
    return (
        l.useEffect(
            () => () => {
                e.current = !1;
            },
            [],
        ),
        l.useCallback(() => e.current, [])
    );
};
var p = r(458518),
    N = r(573648),
    C = r(129014),
    S = r(998218),
    O = r(950198),
    m = r(652215),
    y = r(146587),
    h = r(249078);
let E = null != window.opener;
function g() {
    let e = (0, i.W6)(),
        t = (0, p.o)(),
        r = t.get("code"),
        o = t.get("oauth_verifier"),
        u = t.get("state") ?? "",
        s = t.get("loading"),
        y = t.get("iss") ?? void 0,
        { type: h } = (0, i.g)(),
        g = (0, O.mw)(h),
        [w, A] = l.useState(!1),
        [T, x] = l.useState(!1),
        $ = f(),
        k = null == o ? (r ?? "") : o;
    (l.useEffect(() => {
        let r;
        if (null != s) return;
        for (let e of t.keys()) e.startsWith("openid.") && (null == r && (r = {}), (r[e] = t.get(e) ?? void 0));
        let n = (0, O.mw)(h);
        !(async function () {
            if (null == n || !N.A.isSupported(n)) return;
            function l(r) {
                let { status: l, body: i } = r;
                if (null != n) {
                    if (i?.redirect) {
                        window.location = i.redirect;
                        return;
                    }
                    if ([200, 204].includes(l)) {
                        (e.replace(m.BVt.CONNECTIONS_SUCCESS(n)), E && window.close());
                        return;
                    }
                    (i?.code != null && t.append("error-code", i.code),
                        e.replace(`${m.BVt.CONNECTIONS_ERROR(n)}?${t.toString()}`));
                }
            }
            if (
                await (async function (e) {
                    let { platformType: t, code: r, state: n, openidParams: l, iss: i, handleCallbackResponse: c } = e;
                    if (a.Fr || E) return !1;
                    try {
                        let e;
                        try {
                            e = await C.default.request(m.e$_.CONNECTIONS_CALLBACK, {
                                code: r,
                                openid_params: l,
                                iss: i,
                                state: n,
                                providerType: t,
                            });
                        } finally {
                            C.default.disconnect();
                        }
                        return (c(e), !0);
                    } catch (e) {
                        return !1;
                    }
                })({ platformType: n, code: k, state: u, openidParams: r, iss: y, handleCallbackResponse: l })
            )
                return;
            let i = await (async function (e, t, r, n, l) {
                try {
                    return (await d.A.sessionHandoff(e, t, r, n, l), 0);
                } catch (e) {
                    if (e?.body?.code === 10020) return 2;
                    if (e?.body?.code === 40001) return 3;
                    return 1;
                }
            })(n, u, k, r, y);
            0 === i
                ? A(!0)
                : 1 === i
                  ? e.replace(`${m.BVt.CONNECTIONS_ERROR(n)}?${t.toString()}`)
                  : 3 === i
                    ? a.Fr
                        ? x(!0)
                        : e.replace(`${m.BVt.CONNECTIONS_ERROR(n)}?${t.toString()}`)
                    : (async function (e) {
                          let {
                              platformType: t,
                              state: r,
                              handleCallbackResponse: n,
                              handleCallbackError: l,
                              openidParams: i,
                              code: a,
                              iss: c,
                          } = e;
                          try {
                              let e = await d.A.callback(t, { code: a, openid_params: i, state: r, iss: c }, !E);
                              return (n(e), !0);
                          } catch (e) {
                              return (l(e), !0);
                          }
                      })({
                          platformType: n,
                          state: u,
                          handleCallbackResponse: l,
                          handleCallbackError: (r) => {
                              (r?.body?.code != null && t.append("error-code", r.body.code),
                                  e.replace(`${m.BVt.CONNECTIONS_ERROR(n)}?${t.toString()}`));
                          },
                          openidParams: r,
                          code: k,
                          iss: y,
                      });
        })();
    }, [k, e, s, h, t, u, y]),
        l.useEffect(() => {
            let t;
            if (!w) return;
            let r = 0;
            return (
                !(async function n() {
                    if (null == g) return;
                    let { handoff_status: l, success_redirect: i } = (await d.A.getHandoffStatus(g, u)).body;
                    if (l === c.N.HANDOFF_SUCCESS)
                        if (null == S.A.toURLSafe(i)) return e.replace(m.BVt.CONNECTIONS_SUCCESS(g));
                        else {
                            window.location = i;
                            return;
                        }
                    if (l === c.N.HANDOFF_ERROR || r >= 10) return e.replace(m.BVt.CONNECTIONS_ERROR(g));
                    t = setTimeout(() => {
                        $() && ((r += 1), n());
                    }, 1e3);
                })(),
                () => {
                    null != t && clearTimeout(t);
                }
            );
        }, [$, e, g, w, u]));
    let b = l.useMemo(() => {
        if (null != g) return `discord://${m.BVt.CONNECTIONS(g)}/?${t.toString()}`;
    }, [g, t]);
    return null != g && N.A.isSupported(g)
        ? T
            ? (0, n.jsx)(_, {
                  platformType: g,
                  deeplink: b,
                  onClick: () => {
                      (x(!1), A(!0));
                  },
              })
            : (0, n.jsx)(R, { platformType: g })
        : null;
}
function R(e) {
    let { platformType: t } = e,
        r = N.A.get(t);
    return (0, n.jsxs)(O.mP, {
        platformType: t,
        children: [
            (0, n.jsx)("div", { className: h.iU, children: y.intl.format(y.t.AOKOe7, { name: r.name }) }),
            (0, n.jsx)("div", {
                className: h.UD,
                children: (0, n.jsx)(o.$n, {
                    className: h.HM,
                    disabled: !0,
                    children: (0, n.jsx)(u.y, { itemClassName: h.$N }),
                }),
            }),
        ],
    });
}
function _(e) {
    let { deeplink: t, onClick: r, platformType: l } = e,
        i = N.A.get(l);
    return (0, n.jsx)(O.mP, {
        platformType: l,
        children: (0, n.jsxs)("div", {
            className: h.UD,
            children: [
                (0, n.jsx)("div", {
                    className: h.iU,
                    children: y.intl.format(y.t["6ig6i5"], { connectionName: i.name }),
                }),
                (0, n.jsx)(s.D, {
                    tag: "a",
                    href: t,
                    onClick: r,
                    target: "_self",
                    children: (0, n.jsx)(o.$n, { className: h.HM, children: y.intl.string(y.t.flvacA) }),
                }),
            ],
        }),
    });
}
