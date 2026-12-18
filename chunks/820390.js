r.d(t, { A: () => q });
var n = r(477900),
    a = r(582128),
    i = r(657044),
    o = r(834730),
    l = r(866665),
    s = r(738188),
    c = r(408278),
    d = r(624479),
    u = r(957565),
    p = r(952604),
    _ = r(433949),
    h = r(916630),
    m = r(227909),
    g = r(697229),
    f = r(855986),
    v = r(43990),
    x = r(579872),
    y = r(148810),
    b = r(521502),
    k = r(380610),
    C = r(938463),
    A = r(390486),
    I = r(495867);
function w(e) {
    return (0, f.bG)(
        [b.A],
        () => {
            if (null == e) return !1;
            let t = b.A.getCurrentBuildOverride().overrides?.discord_web,
                r = b.A.getBuildOverride(e).override?.targetBuildOverride.discord_web;
            return null != r && r.id === t?.id && r.type === t.type;
        },
        [e],
    );
}
function j(e) {
    let { url: t } = e,
        r = (0, f.cf)([b.A], () => b.A.getCurrentBuildOverride()),
        i = (0, f.bG)([b.A], () => b.A.getBuildOverride(t), [t]),
        [o, s] = a.useState(!1),
        c = r.state === b.U.Resolving || i.state === b.U.Resolving,
        d = (0, C.A)(i.override, ["discord_web"]),
        u = w(t);
    async function p() {
        if (!o) {
            s(!0);
            try {
                if (u) await (0, y.iD)();
                else {
                    let e;
                    if (
                        ((0, k.h4)(t) && null != i.override
                            ? (e = await (0, y.Zk)(i.override.targetBuildOverride))
                            : null != i.payload && ((0, A.R6)(i.override, i.payload), (e = await (0, y.oA)(i.payload))),
                        e?.status !== 200)
                    )
                        throw Error("Build override could not be applied");
                }
                window.location.reload(!0);
            } catch {
                s(!1);
            }
        }
    }
    return null == i.validatedURL
        ? null
        : c || d.valid
          ? (0, n.jsx)(v.$, {
                text: u ? "Clear" : "Apply",
                size: "sm",
                variant: c || u ? "secondary" : "primary",
                loading: c || o,
                disabled: c,
                onClick: function () {
                    I.A.isConnected()
                        ? x.A.show({
                              title: "Briefly leave voice?",
                              body: "Updating Discord while in a voice channel will cause you to leave briefly. You're probably going to update anyway but, you know, just warning you.",
                              onConfirm: p,
                              cancelText: "Cancel",
                              confirmText: "Update anyway!",
                              confirmVariant: "critical-primary",
                          })
                        : p();
                },
            })
          : (0, n.jsx)(l.m, {
                text: d.reason,
                children: (0, n.jsx)("span", {
                    children: (0, n.jsx)(v.$, { text: "Invalid", disabled: !0, size: "sm", variant: "secondary" }),
                }),
            });
}
var S = r(27504);
function M(e) {
    let { applied: t } = e;
    return (0, n.jsxs)("div", {
        className: S.nM,
        children: [
            (0, n.jsx)(i.InventoryIcon, { size: "xs", color: "var(--text-muted)" }),
            (0, n.jsx)(o.E, {
                variant: "body-xs/semibold",
                color: "text-strong",
                lineClamp: 1,
                children: "Build override",
            }),
            t &&
                (0, n.jsx)(l.m, {
                    text: "Active",
                    children: (0, n.jsx)("span", {
                        className: S.vu,
                        role: "img",
                        "aria-label": "Active build override",
                    }),
                }),
        ],
    });
}
function R(e) {
    let { override: t, commit: r, now: a } = e;
    return null != r && t.behind > 0
        ? (0, n.jsxs)(n.Fragment, {
              children: [
                  (0, n.jsx)(o.E, {
                      tag: "span",
                      variant: "body-xs/normal",
                      color: "text-muted",
                      lineClamp: 1,
                      children: (function (e) {
                          let { count: t } = e;
                          return 1 === Math.abs(t) ? `${t} push behind` : `${t} pushes behind`;
                      })({ count: t.behind }),
                  }),
                  (0, n.jsx)(m.am, { status: h.x.WORKING }),
              ],
          })
        : (0, n.jsx)(l.m, {
              text: new Date(t.updatedAt).toLocaleString(),
              children: (0, n.jsx)(o.E, {
                  tag: "span",
                  variant: "body-xs/normal",
                  color: "text-muted",
                  lineClamp: 1,
                  children: (0, g.$h)(t.updatedAt, a),
              }),
          });
}
function L(e) {
    let { override: t, commit: r, now: a } = e;
    return "waiting" === t.ciStatus
        ? (0, n.jsx)(o.E, { variant: "body-xs/normal", color: "text-muted", children: "Waiting for CI" })
        : "failed" === t.ciStatus
          ? (0, n.jsxs)("div", {
                className: S.nM,
                children: [
                    (0, n.jsx)(s.WarningIcon, { size: "xs", color: "var(--text-muted)" }),
                    (0, n.jsx)(o.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        children: "CI failed \xb7 Override may be unavailable",
                    }),
                ],
            })
          : "pinned" !== t.tracking
            ? (0, n.jsx)(_.A, {
                  variant: "body-xs/normal",
                  color: "text-muted",
                  lineClamp: 1,
                  children: `Tracks ${t.branch}`,
              })
            : (0, n.jsxs)("div", {
                  className: S.yu,
                  children: [
                      null != r &&
                          (0, n.jsx)(l.m, {
                              text: "Exact pinned build commit",
                              children: (0, n.jsx)(o.E, {
                                  tag: "span",
                                  variant: "body-xs/normal",
                                  color: "text-muted",
                                  className: S.hW,
                                  children: r.sha.slice(0, 7),
                              }),
                          }),
                      null != r &&
                          (0, n.jsx)(o.E, {
                              tag: "span",
                              variant: "body-xs/normal",
                              color: "text-muted",
                              children: "\xb7",
                          }),
                      (0, n.jsx)(R, { override: t, commit: r, now: a }),
                  ],
              });
}
function P(e) {
    let { override: t, copyState: r, setCopyState: a } = e;
    return (0, n.jsxs)("div", {
        className: S.o1,
        role: "group",
        "aria-label": "Build override actions",
        children: [
            (0, n.jsx)(l.m, {
                text: "copied" === r ? "Copied" : "error" === r ? "Could not copy link" : "Copy build override link",
                children: (0, n.jsx)(c.K, {
                    icon: d.CopyIcon,
                    size: "sm",
                    variant: "icon-only",
                    "aria-label": "Copy build override link",
                    onClick: (e) => {
                        (e.stopPropagation(),
                            (0, u.C)(
                                t.url,
                                () => a("copied"),
                                () => a("error"),
                            ));
                    },
                }),
            }),
            (0, n.jsx)(j, { url: t.url }),
        ],
    });
}
function q(e) {
    let { override: t } = e,
        r = w(t?.url),
        [i, o] = a.useState(Date.now),
        [l, s] = a.useState("idle");
    if (
        (a.useEffect(() => {
            if (t?.tracking !== "pinned") return;
            let e = setInterval(() => o(Date.now()), 6e4);
            return () => clearInterval(e);
        }, [t]),
        null == t || (0, p.l3)()?.links?.buildOverride == null)
    )
        return null;
    let c = "pinned" === t.tracking && t.commit?.source === "exact" && null == t.commit.evidence ? t.commit : void 0;
    return (0, n.jsxs)("div", {
        className: S.om,
        "aria-label": "Build override",
        children: [
            (0, n.jsxs)("div", {
                className: S.zH,
                children: [(0, n.jsx)(M, { applied: r }), (0, n.jsx)(L, { override: t, commit: c, now: i })],
            }),
            "waiting" !== t.ciStatus && (0, n.jsx)(P, { override: t, copyState: l, setCopyState: s }),
        ],
    });
}
