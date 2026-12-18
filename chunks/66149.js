t(801541);
var l = t(477900),
    i = t(582128),
    s = t(503698),
    a = t.n(s),
    r = t(889137),
    o = t(952270),
    c = t(428678),
    u = t(353182),
    d = t(789645),
    g = t(939249),
    m = t(765548),
    A = t(375901),
    p = t(491182),
    f = t(286801),
    h = t(922529),
    y = t(888675),
    E = t(652215),
    I = t(146587),
    C = t(845806),
    b = t(13673);
function v(e) {
    let { expanded: n, onClick: t, count: i, compact: s, collapsedReason: a, canUncollapse: m = !0 } = e,
        A = null != e.collapsedReason ? I.intl.format(e.collapsedReason, { count: i }) : e.collapsedText,
        f =
            e.icon ??
            (0, r.YW)({ collapsedReason: a })
                .with({ collapsedReason: I.t["VFWjc+"] }, () =>
                    (0, l.jsx)(o.EyeSlashIcon, { size: "md", color: "currentColor", className: C.Q6 }),
                )
                .with({ collapsedReason: I.t["+FcYM/"] }, () =>
                    (0, l.jsx)(c.DenyIcon, { size: "md", color: "currentColor", className: C.Q6 }),
                )
                .with({ collapsedReason: I.t.rHRovo }, () =>
                    (0, l.jsx)(u.ChatXIcon, { size: "md", color: "currentColor", className: C.TG }),
                )
                .otherwise(() => (0, l.jsx)(d.XSmallIcon, { size: "md", color: "currentColor", className: C.Q6 }));
    return (0, l.jsx)(p.A, {
        compact: s,
        role: "group",
        childrenMessageContent: (0, l.jsx)(y.A, {
            compact: s,
            className: C.L9,
            iconNode: f,
            children: (0, l.jsxs)("div", {
                className: m ? C.Fo : C.GU,
                children: [
                    A,
                    m &&
                        (0, l.jsxs)(l.Fragment, {
                            children: [
                                " \u2014 ",
                                (0, l.jsx)(g.D, {
                                    tag: "span",
                                    onClick: t,
                                    className: C.rB,
                                    children: n ? I.intl.string(I.t.fgq1gs) : I.intl.string(I.t.XJuakA),
                                }),
                            ],
                        }),
                ],
            }),
        }),
    });
}
let k = i.memo(function (e) {
    let {
            messages: n,
            channel: t,
            compact: s = !1,
            unreadId: r,
            canUncollapse: o = !0,
            highlightExpanded: c = !0,
            expanded: u,
            onExpandedChange: d,
            ...g
        } = e,
        { hasJumpTarget: p = !1 } = n,
        [y, I] = i.useState(p && o),
        k = u ?? y,
        S = (0, m.A)((e) => d?.(e)),
        R = i.useCallback(() => {
            o && (I(!k), S(!k));
        }, [o, k, S]);
    i.useEffect(() => {
        p && o && (I(!0), S(!0));
    }, [p, o, S]);
    let M = n.hasUnread ? n.content.length - 1 : n.content.length;
    return (0, l.jsxs)("div", {
        className: a()({ [b._A]: !0, [C.sz]: k && c }),
        children: [
            n.hasUnread && (!k || n.content[0]?.type === E.TZK.DIVIDER)
                ? (0, l.jsx)(h.A, { isUnread: !0, id: r }, "divider")
                : null,
            (0, l.jsx)(
                v,
                { count: M, compact: s, expanded: k, onClick: R, canUncollapse: o, ...g },
                "collapsed-message-item",
            ),
            k
                ? n.content.map((e, i) => {
                      if (e.type === E.TZK.DIVIDER && i > 0) {
                          let e = n.content[i + 1]?.isGroupStart ?? !1;
                          return (0, l.jsx)(h.A, { isUnread: !0, isBeforeGroup: e, id: r }, "divider");
                      }
                      if (e.type === E.TZK.MESSAGE || e.type === E.TZK.THREAD_STARTER_MESSAGE) {
                          let n = e.type === E.TZK.THREAD_STARTER_MESSAGE ? f.VO : f.Ay;
                          return (0, l.jsx)(
                              n,
                              {
                                  id: (0, A.j)(t.id, e.content.id),
                                  className: C.__invalid_blocked,
                                  compact: s,
                                  channel: t,
                                  message: e.content,
                                  groupId: e.groupId,
                                  flashKey: e.flashKey,
                                  isLastItem: !1,
                                  renderContentOnly: !1,
                              },
                              e.content.id,
                          );
                      }
                  })
                : null,
        ],
    });
});
t.d(n, {}, { A: k });
