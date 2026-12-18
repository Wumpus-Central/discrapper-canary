var r = n(477900),
    s = n(582128),
    a = n(305866),
    l = n(192308),
    i = n(858899),
    u = n(43990),
    o = n(331322),
    d = n(866665),
    c = n(408278),
    p = n(32880),
    h = n(564218),
    f = n(817784),
    m = n(146587);
function g() {
    let e = s.useRef(null),
        t = s.useRef(null),
        { setFocusLockDisabled: o } = s.useContext(a.M),
        [d, c] = s.useState(!1),
        p = s.useCallback(() => {
            (window.removeEventListener("focus", p), o?.(!1));
        }, [o]);
    return (
        s.useEffect(() => {
            let t = e.current;
            return (
                t?.addEventListener("cancel", p),
                () => {
                    (t?.removeEventListener("cancel", p), window.removeEventListener("focus", p));
                }
            );
        }, [p]),
        (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)(u.$, {
                    buttonRef: t,
                    variant: "secondary",
                    size: "sm",
                    text: m.intl.string(f.default.YOqDDO),
                    loading: d,
                    onClick: function () {
                        (o?.(!0), window.addEventListener("focus", p, { once: !0 }), e.current?.click());
                    },
                }),
                (0, r.jsx)("input", {
                    ref: e,
                    hidden: !0,
                    "aria-hidden": !0,
                    tabIndex: -1,
                    type: "file",
                    accept: ".json,application/json",
                    onChange: async function (e) {
                        p();
                        let s = e.target.files?.[0];
                        if (((e.target.value = ""), null != s)) {
                            c(!0);
                            try {
                                let { importLaunchTrace: e } = await n.e(436584).then(n.bind(n, 467611)),
                                    a = await e(s);
                                if (null == t.current) return;
                                (0, l.mM)(async () => {
                                    let { ConjurePerfTraceModalView: e } = await n.e(510016).then(n.bind(n, 918723));
                                    return (n) =>
                                        (0, r.jsx)(e, {
                                            ...n,
                                            trace: a,
                                            returnRef: t,
                                            headerAction: (0, r.jsx)(g, {}),
                                        });
                                });
                            } catch (e) {
                                (0, i.P0)({
                                    text: e instanceof Error ? e.message : "Could not open this launch trace.",
                                    variant: "critical",
                                });
                            } finally {
                                c(!1);
                            }
                        }
                    },
                }),
            ],
        })
    );
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { record: t, children: s } = e,
                a = m.intl.string(f.default.PS0IEO);
            return (0, r.jsxs)(o.B, {
                direction: "horizontal",
                align: "center",
                gap: 8,
                fullWidth: !1,
                children: [
                    (0, r.jsx)(g, {}),
                    null != t
                        ? (0, r.jsx)(d.m, {
                              text: a,
                              ariaHidden: !0,
                              children: (0, r.jsx)(c.K, {
                                  icon: p.DownloadIcon,
                                  size: "sm",
                                  variant: "icon-only",
                                  "aria-label": a,
                                  onClick: () =>
                                      (async function (e) {
                                          try {
                                              let { exportLaunchTrace: t } = await n.e(436584).then(n.bind(n, 467611)),
                                                  r = new Blob([t(e)], { type: "application/json" });
                                              await (0, h.H)(r, "app-launch-trace.json");
                                          } catch {
                                              (0, i.P0)({
                                                  text: "Could not save this launch trace. Try exporting it again.",
                                                  variant: "critical",
                                              });
                                          }
                                      })(t),
                              }),
                          })
                        : null,
                    s,
                ],
            });
        },
        y: g,
    },
);
