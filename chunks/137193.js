var n = r(477900),
    a = r(582128),
    i = r(855986),
    o = r(858899),
    l = r(477782),
    s = r(811893),
    c = r(99677),
    d = r(245604),
    u = r(366605),
    p = r(702860),
    _ = r(241326),
    h = r(173936),
    m = r(473935),
    g = r(165862),
    f = r(378570),
    v = r(396055),
    x = r(385703),
    y = r(779516),
    b = r(522847),
    k = r(468164),
    C = r(269082),
    A = r(986188),
    I = r(401137),
    w = r(321576),
    j = r(149432);
async function S(e, t) {
    if (e?.kind !== "subconversation" || null == e.subconversation)
        return void window.open(t, "_blank", "noopener,noreferrer");
    let n = !1;
    try {
        let { openCapThread: t } = await Promise.resolve().then(r.bind(r, 486075));
        n =
            "parent" === e.subconversation.relation
                ? await t({ id: e.subconversation.threadId }, { allowServerFallback: !0 })
                : await t({ id: e.subconversation.threadId });
    } catch {
        n = !1;
    }
    n ||
        (0, o.P0)({
            text: "This conversation could not be opened. You may no longer have access.",
            variant: "critical",
        });
}
r.d(
    t,
    {},
    {
        $: S,
        E: function (e) {
            let t = (function (e) {
                let { url: t, linkKey: r, threadId: n, remove: o, links: l } = e,
                    [s] = a.useState(Date.now),
                    c = (0, i.bG)([x.A], () => x.A.getThreadDetails(n), [n]),
                    d = l ?? c?.links ?? [];
                (0, j.c)(d);
                let u = (0, A.Zb)(d, t, r),
                    p = null != u && c?.dismissedUrls?.[(0, A.U3)(u)?.dismissKey ?? ""] != null,
                    _ = (0, I.mg)(u, n, c?.trackedPullRequests, A.sU),
                    h = (0, I.wz)(u, _),
                    m =
                        null != u &&
                        ((0, C.H1)(u, d, c, s, A.LW) ||
                            (null != u.pullRequest &&
                                "earlier" === x.A.getStackPresentations().visibility.get((0, A.U3)(u)?.key ?? ""))),
                    g = null == u ? void 0 : (0, k.m)(u, c),
                    f = (0, I.KH)(u, A.sU);
                return {
                    url: t,
                    linkKey: r,
                    threadId: n,
                    remove: o,
                    items: d,
                    link: u,
                    removed: p,
                    jump: _,
                    statusCard: h,
                    earlier: m,
                    tracking: g,
                    identities: f,
                    record: c,
                };
            })(e);
            return (0, n.jsxs)(g.W, {
                navId: "cap-details-link-actions",
                "aria-label": "Link actions",
                onClose: e.onClose,
                onSelect: void 0,
                children: [
                    (function (e) {
                        let { url: t, link: r, jump: a, statusCard: i, threadId: o, record: d } = e;
                        return (0, n.jsxs)(l.rX, {
                            children: [
                                (0, n.jsx)(l.Dr, {
                                    id: "open-source",
                                    label: (0, I.jF)(r),
                                    icon: s.WindowLaunchIcon,
                                    leadingAccessory: { type: "icon", icon: s.WindowLaunchIcon },
                                    action: () => S(r, t),
                                }),
                                a?.messageId != null &&
                                    (0, n.jsx)(l.Dr, {
                                        id: "jump-to-message",
                                        label: (0, I.lM)(r, d?.trackedPullRequests),
                                        icon: c.ChatArrowRightIcon,
                                        leadingAccessory: { type: "icon", icon: c.ChatArrowRightIcon },
                                        action: () => (0, f.ci)(a.channelId ?? o, a.messageId),
                                    }),
                                null != i &&
                                    (0, n.jsx)(l.Dr, {
                                        id: "jump-to-status-card",
                                        label: "Jump to status card",
                                        icon: w.A,
                                        leadingAccessory: { type: "icon", icon: w.A },
                                        action: () => (0, f.ci)(i.channelId ?? o, i.messageId),
                                    }),
                            ],
                        });
                    })(t),
                    t.removed
                        ? (function (e) {
                              let { items: t, url: r, linkKey: a, threadId: i } = e;
                              return (0, n.jsx)(l.rX, {
                                  children: (0, n.jsx)(l.Dr, {
                                      id: "restore-link",
                                      label: "Restore",
                                      icon: d.CirclePlusIcon,
                                      leadingAccessory: { type: "icon", icon: d.CirclePlusIcon },
                                      action: () => {
                                          for (let e of (0, b.qy)(t, r, a)) (0, v.SV)(i, (0, C.SB)(e), !1);
                                      },
                                  }),
                              });
                          })(t)
                        : t.link?.subconversation?.relation !== "parent" &&
                          (function (e) {
                              let {
                                  tracking: t,
                                  link: r,
                                  threadId: a,
                                  earlier: i,
                                  items: o,
                                  url: s,
                                  linkKey: c,
                                  remove: h,
                              } = e;
                              return (0, n.jsxs)(l.rX, {
                                  children: [
                                      null != t &&
                                          r?.pullRequest != null &&
                                          (0, n.jsx)(l.Dr, {
                                              id: "track-pr",
                                              label: t.tracked ? "Stop tracking PR" : t.label,
                                              icon: u.PinIcon,
                                              leadingAccessory: { type: "icon", icon: u.PinIcon },
                                              action: () => (0, v.LW)(a, r.pullRequest, !t.tracked),
                                          }),
                                      null != r &&
                                          (0, n.jsx)(l.Dr, {
                                              id: "move-earlier",
                                              label: i ? "Move back to active" : "Move to Earlier",
                                              icon: i ? d.CirclePlusIcon : p.CircleMinusIcon,
                                              leadingAccessory: {
                                                  type: "icon",
                                                  icon: i ? d.CirclePlusIcon : p.CircleMinusIcon,
                                              },
                                              action: () => {
                                                  for (let e of (0, b.qy)(o, s, c)) (0, v.cO)(a, e, !i);
                                              },
                                          }),
                                      (0, n.jsx)(l.Dr, {
                                          id: "remove-link",
                                          label: r?.kind === "subconversation" ? "Remove from list" : "Remove",
                                          color: "danger",
                                          icon: _.TrashIcon,
                                          leadingAccessory: { type: "icon", icon: _.TrashIcon },
                                          action: () => {
                                              null == c ? h(s) : h(s, c);
                                          },
                                      }),
                                  ],
                              });
                          })(t),
                    (function (e) {
                        let { url: t, identities: r } = e;
                        return (0, n.jsxs)(l.rX, {
                            children: [
                                (0, n.jsx)(l.Dr, {
                                    id: "copy-link",
                                    label: "Copy link",
                                    icon: h.LinkIcon,
                                    leadingAccessory: { type: "icon", icon: h.LinkIcon },
                                    action: () => (0, y.t)(t),
                                }),
                                r.map((e) =>
                                    (0, n.jsx)(
                                        l.Dr,
                                        {
                                            id: e.id,
                                            label: e.label,
                                            icon: m.IdIcon,
                                            leadingAccessory: { type: "icon", icon: m.IdIcon },
                                            action: () => (0, y.t)(e.value),
                                        },
                                        e.id,
                                    ),
                                ),
                            ],
                        });
                    })(t),
                ],
            });
        },
    },
);
