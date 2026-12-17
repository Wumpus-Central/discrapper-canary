var n = r(477900),
    a = r(582128),
    s = r(305866),
    l = r(192308),
    u = r(858899),
    o = r(43990),
    i = r(331322),
    d = r(866665),
    c = r(408278),
    p = r(32880),
    h = r(564218),
    m = r(258576),
    f = r(146587);
function _() {
    let e = a.useRef(null),
        t = a.useRef(null),
        { setFocusLockDisabled: i } = a.useContext(s.M),
        [d, c] = a.useState(!1),
        p = a.useCallback(() => {
            (window.removeEventListener("focus", p), i?.(!1));
        }, [i]);
    return (
        a.useEffect(() => {
            let t = e.current;
            return (
                t?.addEventListener("cancel", p),
                () => {
                    (t?.removeEventListener("cancel", p), window.removeEventListener("focus", p));
                }
            );
        }, [p]),
        (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)(o.$, {
                    buttonRef: t,
                    variant: "secondary",
                    size: "sm",
                    text: f.intl.string(m.default.YOqDDO),
                    loading: d,
                    onClick: function () {
                        (i?.(!0), window.addEventListener("focus", p, { once: !0 }), e.current?.click());
                    },
                }),
                (0, n.jsx)("input", {
                    ref: e,
                    hidden: !0,
                    "aria-hidden": !0,
                    tabIndex: -1,
                    type: "file",
                    accept: ".json,application/json",
                    onChange: async function (e) {
                        p();
                        let a = e.target.files?.[0];
                        if (((e.target.value = ""), null != a)) {
                            c(!0);
                            try {
                                let { importLaunchTrace: e } = await r.e(436584).then(r.bind(r, 467611)),
                                    s = await e(a);
                                if (null == t.current) return;
                                (0, l.mM)(async () => {
                                    let { ConjurePerfTraceModalView: e } = await r.e(510016).then(r.bind(r, 918723));
                                    return (r) =>
                                        (0, n.jsx)(e, {
                                            ...r,
                                            trace: s,
                                            returnRef: t,
                                            headerAction: (0, n.jsx)(_, {}),
                                        });
                                });
                            } catch (e) {
                                (0, u.P0)({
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
r.d(
    t,
    {},
    {
        A: function (e) {
            let { record: t, children: a } = e,
                s = f.intl.string(m.default.PS0IEO);
            return (0, n.jsxs)(i.B, {
                direction: "horizontal",
                align: "center",
                gap: 8,
                fullWidth: !1,
                children: [
                    (0, n.jsx)(_, {}),
                    null != t
                        ? (0, n.jsx)(d.m, {
                              text: s,
                              ariaHidden: !0,
                              children: (0, n.jsx)(c.K, {
                                  icon: p.DownloadIcon,
                                  size: "sm",
                                  variant: "icon-only",
                                  "aria-label": s,
                                  onClick: () =>
                                      (async function (e) {
                                          try {
                                              let { exportLaunchTrace: t } = await r.e(436584).then(r.bind(r, 467611)),
                                                  n = new Blob([t(e)], { type: "application/json" });
                                              await (0, h.H)(n, "app-launch-trace.json");
                                          } catch {
                                              (0, u.P0)({
                                                  text: "Could not save this launch trace. Try exporting it again.",
                                                  variant: "critical",
                                              });
                                          }
                                      })(t),
                              }),
                          })
                        : null,
                    a,
                ],
            });
        },
        y: _,
    },
);
