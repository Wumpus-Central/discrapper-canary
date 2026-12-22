n.d(t, { default: () => Q });
var i = n(477900),
    r = n(582128),
    s = n(404598),
    a = n(683438),
    l = n(834730),
    o = n(252452),
    c = n(139286),
    d = n(200921),
    u = n(729934),
    h = n(324593),
    A = n(861092),
    g = n(46653),
    E = n(287809),
    m = n(152056),
    p = n(780964),
    S = n(403992),
    x = n(503698),
    N = n.n(x),
    v = n(165862),
    f = n(477782),
    j = n(28863),
    I = n(954040),
    _ = n(975807),
    C = n(212031),
    P = n(975571);
n(321073);
var y = n(481613),
    T = n.n(y),
    b = n(939249),
    O = n(140735),
    R = n(77729),
    D = n(521502),
    k = n(915089),
    w = n(206845),
    G = n(253400),
    L = n(415443),
    B = n(146587),
    U = n(592739);
function M() {
    let e = (0, k.GV)(),
        t = window.GLOBAL_ENV.RELEASE_CHANNEL,
        n = "700435",
        r = "28556757a82c50dbf75239ae7720dd40734d05c8".substring(0, 7),
        s = R.A?.app.getVersion(),
        a = R.A?.app.getBuildNumber(),
        o = R.A?.app.getAppArch(),
        c = D.A.getCurrentBuildOverride().overrides?.discord_web,
        d = null != c ? (0, L.A)("1797967559007", !1) : null,
        u = null != d ? ` (built ${d})` : "",
        h = (function () {
            let e = T()?.os?.toString();
            if (null == e || null == R.A) return null;
            let t = R.A.os.release,
                [n, i, r] = G.Ay.parsedOSRelease;
            return (
                e.includes("Windows 10") && void 0 !== r && r >= 22e3 && (e = e.replace("Windows 10", "Windows 11")),
                e.includes("OS X 10.15.7") && void 0 !== n && n >= 20 && (e = `macOS ${n >= 25 ? n + 1 : n - 9}`),
                `${e} (${t})`
            );
        })(),
        A = [t, n, `(${r})`];
    return (
        null != s && (A.push(`Host ${s}`), null != o && A.push(o.toLowerCase()), null != a && A.push(`(${a})`)),
        A.push(`Build Override: ${null != c ? c.id : "N/A"}${u}`),
        null != h && A.push(h),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(w.A, {
                    copyValue: A.join(" "),
                    text: B.intl.string(B.t["9Al4Qd"]),
                    "aria-label": !1,
                    dataMeticulousIgnore: "true",
                    children: (d) =>
                        (0, i.jsxs)(b.D, {
                            ...d,
                            "aria-describedby": e,
                            className: N()(U.vk, U.oE),
                            children: [
                                (0, i.jsxs)("div", {
                                    className: U.Cr,
                                    "data-mtctest-ignore": "true",
                                    children: [
                                        (0, i.jsxs)(l.E, {
                                            tag: "span",
                                            variant: "footnote/normal",
                                            color: "text-muted",
                                            children: [
                                                t,
                                                " ",
                                                n,
                                                " ",
                                                (0, i.jsxs)("span", { className: U.Pc, children: ["(", r, ")"] }),
                                            ],
                                        }),
                                        null != s &&
                                            (0, i.jsxs)(l.E, {
                                                tag: "span",
                                                variant: "footnote/normal",
                                                color: "text-muted",
                                                children: [
                                                    s,
                                                    null != o &&
                                                        (0, i.jsxs)("span", {
                                                            className: U.GI,
                                                            children: [" ", o.toLowerCase()],
                                                        }),
                                                    null != a && (0, i.jsxs)("span", { children: [" (", a, ")"] }),
                                                ],
                                            }),
                                    ],
                                }),
                                null != c &&
                                    (0, i.jsx)(l.E, {
                                        tag: "span",
                                        variant: "footnote/normal",
                                        color: "text-muted",
                                        children: (0, i.jsxs)("span", {
                                            className: U.Pc,
                                            children: ["Build Override: ", c.id, u],
                                        }),
                                    }),
                            ],
                        }),
                }),
                (0, i.jsx)(O.A, { id: e, children: B.intl.string(B.t["9Al4Qd"]) }),
            ],
        })
    );
}
var F = n(652215),
    z = n(370658);
function H(e) {
    let { onClose: t } = e;
    return (0, i.jsx)(v.W, {
        "data-menu-migrated-auto": !0,
        navId: "settings-footer-more-menu",
        onClose: t,
        onSelect: () => {},
        "aria-label": B.intl.string(B.t["6Ic4Ev"]),
        children: (0, i.jsxs)(f.rX, {
            children: [
                (0, i.jsx)(f.Dr, { id: "changelog", label: B.intl.string(B.t.LRmNAl), action: () => (0, C.j)(!0) }),
                (0, i.jsx)(f.Dr, {
                    id: "acknowledgements",
                    label: B.intl.string(B.t["0nUKy3"]),
                    action: () => (0, _.A)(F.X7G.ACKNOWLEDGEMENTS),
                }),
                (0, i.jsx)(f.Dr, { id: "support", label: B.intl.string(B.t["Yl/Riu"]), action: () => (0, _.A)(P.C) }),
            ],
        }),
    });
}
function V() {
    let e = r.useRef(null);
    return (0, i.jsxs)("div", {
        children: [
            (0, i.jsx)(M, {}),
            (0, i.jsxs)("div", {
                className: z.yJ,
                children: [
                    (0, i.jsx)(j.Anchor, {
                        href: F.X7G.PRIVACY,
                        children: (0, i.jsx)(l.E, {
                            tag: "span",
                            variant: "footnote/normal",
                            color: "currentColor",
                            children: B.intl.string(B.t["Knf/f/"]),
                        }),
                    }),
                    (0, i.jsx)("span", { className: z.xE, "aria-hidden": "true", children: "\u2022" }),
                    (0, i.jsx)(j.Anchor, {
                        href: F.X7G.TERMS,
                        children: (0, i.jsx)(l.E, {
                            tag: "span",
                            variant: "footnote/normal",
                            color: "currentColor",
                            children: B.intl.string(B.t.uFSTGq),
                        }),
                    }),
                    (0, i.jsx)("span", { className: z.xE, "aria-hidden": "true", children: "\u2022" }),
                    (0, i.jsx)(I.Y, {
                        targetElementRef: e,
                        position: "top",
                        align: "center",
                        spacing: 0,
                        animation: I.Y.Animation.NONE,
                        renderPopout: (e) => {
                            let { closePopout: t } = e;
                            return (0, i.jsx)(H, { onClose: t });
                        },
                        children: (t, n) =>
                            (0, i.jsx)(j.Anchor, {
                                ...t,
                                ref: e,
                                useDefaultUnderlineStyles: !1,
                                className: N()(z.Mj, { [z.vu]: n.isShown }),
                                children: (0, i.jsx)(l.E, {
                                    tag: "span",
                                    variant: "footnote/normal",
                                    color: "currentColor",
                                    children: B.intl.string(B.t["UKOtz+"]),
                                }),
                            }),
                    }),
                ],
            }),
        ],
    });
}
var X = n(402651),
    W = n(669067),
    Y = n(830543),
    $ = n(953056);
let q = new Set([
        p.WebUserSettings.PROFILE_PANEL,
        p.WebUserSettings.SUBSCRIPTIONS_PANEL,
        p.WebUserSettings.FAMILY_CENTER_PANEL,
        p.WebUserSettings.POGGERMODE_PANEL,
    ]),
    K = new Map([[p.WebUserSettings.SESSIONS_PANEL, s.ImpressionNames.USER_SETTINGS_SESSIONS]]);
function Q(e) {
    let { target: t, ...n } = e,
        a = m.A.useField("query"),
        l = r.useCallback(() => {
            (m.A.setState({ query: "" }), h.A.terminate());
        }, []),
        [x, N] = r.useState(!1);
    return (r.useLayoutEffect(() => {
        function e() {
            null == E.default.getCurrentUser() && (N(!0), (0, Y.default)());
        }
        return (
            g.default.addChangeListener(e),
            () => {
                (g.default.removeChangeListener(e), X.A.resetState(), u.A.resetState(), o.A.close(), (0, d.ZQ)());
            }
        );
    }, []),
    x)
        ? null
        : (0, i.jsx)(A.A, {
              partialRoot: S.D,
              searchBar: Z,
              emptyState: J,
              sidebarFooter: V,
              onViewChange: function (e) {
                  q.has(e) || (0, W._)(e);
                  let t = K.get(e);
                  (null != t &&
                      (0, c.x)({
                          type: s.ImpressionTypes.PANE,
                          name: t,
                          properties: { source: X.A.getField("source") },
                      }),
                      X.A.setState({ source: void 0 }));
              },
              target: t,
              defaultTarget: p.WebUserSettings.ACCOUNT_PANEL,
              searchQuery: a,
              clearSearchQuery: l,
              ...n,
          });
}
function Z() {
    let e = m.A.useField("query"),
        t = r.useCallback((e) => {
            (m.A.setState({ query: e }), h.A.maybeTrackQueryEntered());
        }, []),
        n = r.useCallback(() => {
            h.A.isSessionActive() || h.A.initialize();
        }, []),
        s = r.useCallback(() => {
            0 === m.A.getField("query").trim().length && h.A.terminate();
        }, []),
        l = r.useCallback(() => {
            (m.A.setState({ query: "" }), h.A.terminate());
        }, []);
    return (
        r.useEffect(
            () => () => {
                (m.A.resetState(), h.A.terminate());
            },
            [],
        ),
        (0, i.jsx)("div", {
            className: $.P,
            children: (0, i.jsx)(a.I, { size: "md", query: e, onFocus: n, onBlur: s, onChange: t, onClear: l }),
        })
    );
}
function J() {
    return (0, i.jsxs)("div", {
        className: $.t,
        children: [
            (0, i.jsx)(l.E, { variant: "body-sm/semibold", color: "text-strong", children: B.intl.string(B.t.zihbmv) }),
            (0, i.jsx)(l.E, { variant: "body-sm/normal", color: "text-subtle", children: B.intl.string(B.t.XclvsB) }),
        ],
    });
}
