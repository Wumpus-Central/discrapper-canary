var n = r(477900);
r(582128);
var a = r(503698),
    i = r.n(a),
    o = r(866665),
    l = r(22231),
    s = r(834730),
    c = r(329418),
    d = r(916630),
    u = r(227909),
    p = r(152113);
r.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    status: t,
                    signals: r,
                    statusEmoji: a,
                    statusEmojiId: _,
                    archived: h = !1,
                    muted: m = !1,
                    merged: g = !1,
                    compact: f = !1,
                    showIcon: v = !0,
                    variant: x = "default",
                    tooltipText: y,
                    label: b,
                } = e,
                k = (0, c.l5)(t, h, g),
                C = r?.handoffRead === !0 && r?.manualStatus !== !0,
                A = h || r?.status !== k ? void 0 : r.statusDetail,
                I = k === d.x.NEEDS_REVIEW,
                w = !h && r?.manualStatus === !0,
                j = w ? void 0 : a,
                S = A ?? (h || w ? void 0 : b) ?? (0, u.DK)(k, j),
                M = m || (I && C) || r?.statusMuted === !0,
                R = (function (e) {
                    let {
                        archived: t,
                        manual: r,
                        signals: n,
                        tooltipText: a,
                        statusDetail: i,
                        displayEmoji: o,
                        displayStatus: l,
                        label: s,
                    } = e;
                    if (t) return s;
                    if (r) return n?.statusTooltip ?? "Set manually \xb7 clears on Cap's next update";
                    if (n?.inferredStatus) return n.statusTooltip ?? "Inferred from the latest message";
                    let c = a ?? n?.statusTooltip ?? i;
                    return null != c ? c : null != o ? (0, u.Od)(l, o) : s;
                })({
                    archived: h,
                    manual: w,
                    signals: r,
                    tooltipText: y,
                    statusDetail: A,
                    displayEmoji: j,
                    displayStatus: k,
                    label: S,
                });
            return (0, n.jsx)(o.m, {
                text: R,
                ariaHidden: !0,
                children: (0, n.jsxs)("span", {
                    className: i()(p.h5, { [p.wx]: "header" === x }),
                    "data-cap-muted": m || void 0,
                    "data-cap-handoff": I ? (C ? "read" : "unread") : void 0,
                    "data-cap-manual-status": w || void 0,
                    "data-cap-inferred-status": (!h && r?.inferredStatus) || void 0,
                    "data-cap-waiting":
                        ((k === d.x.WAITING_ON_CAP || k === d.x.STARTING_UP) && !r?.statusMuted) || void 0,
                    role: f ? "img" : void 0,
                    "aria-label": R,
                    children: [
                        v
                            ? (0, n.jsx)(u.am, {
                                  status: k,
                                  statusEmoji: j,
                                  statusEmojiId: _ ?? r?.statusEmojiId,
                                  header: "header" === x,
                                  muted: M,
                              })
                            : null,
                        w &&
                            !f &&
                            (0, n.jsx)("span", {
                                className: p.jW,
                                "aria-hidden": !0,
                                children: (0, n.jsx)(l.PencilIcon, { size: "xxs", color: "currentColor" }),
                            }),
                        !f && (k !== d.x.UNKNOWN || null != j || null != b || w)
                            ? (0, n.jsx)(s.E, {
                                  tag: "span",
                                  variant: "header" === x ? "body-sm/medium" : "body-xs/medium",
                                  color: "none",
                                  lineClamp: 1,
                                  children: S,
                              })
                            : null,
                    ],
                }),
            });
        },
    },
);
