l.d(t, { A: () => y });
var n = l(477900),
    a = l(582128),
    s = l(503698),
    r = l.n(s),
    i = l(276293),
    o = l(834730),
    c = l(460905),
    d = l(110384),
    m = l(365199),
    u = l(633018),
    g = l(763754),
    f = l(267508),
    h = l(194085),
    p = l(20851),
    x = l(910930),
    b = l(146587),
    v = l(692508),
    j = l(798819);
function k(e) {
    let { item: t } = e,
        { iconLeft: l, icon: a } = t;
    return (0, n.jsxs)("div", {
        className: r()(j.item, j.labelContainer, j.colorDefault, {
            [j.focused]: !0 === t.highlighted,
            [j.disabled]: !0 === t.muted,
        }),
        children: [
            null != l
                ? (0, n.jsx)("div", {
                      className: j.iconContainerLeft,
                      children: (0, n.jsx)(l, { color: "currentColor", className: j.icon }),
                  })
                : null,
            (0, n.jsx)("div", { className: r()(j.label, v.Gy), children: t.label }),
            null != a
                ? (0, n.jsx)("div", {
                      className: j.iconContainer,
                      children: (0, n.jsx)(a, { color: "currentColor", className: j.icon }),
                  })
                : null,
        ],
    });
}
function N(e) {
    let { target: t, commandName: l, appIconSrc: s } = e,
        i = a.useMemo(
            () =>
                null != s
                    ? (e) => {
                          let { className: t } = e;
                          return (0, n.jsx)("img", { src: s, alt: "", className: r()(t, v.ak) });
                      }
                    : void 0,
            [s],
        ),
        o =
            "message" === t
                ? { label: b.intl.string(b.t["5IEsGx"]), icon: d.ArrowAngleLeftUpIcon, muted: !0 }
                : { label: b.intl.string(b.t.LYju5J), muted: !0 };
    return (0, n.jsx)("div", {
        className: r()(j.menu, v.MK),
        "aria-hidden": !0,
        children: (0, n.jsxs)("div", {
            className: j.scroller,
            children: [
                (0, n.jsx)(k, { item: o }),
                (0, n.jsx)("div", { className: j.separator }),
                (0, n.jsx)(k, { item: { label: l, iconLeft: i, highlighted: !0 } }),
            ],
        }),
    });
}
function A() {}
function y(e) {
    let { projectId: t, exchanges: l } = e,
        { items: a, botIcon: s, appIconSrc: j } = (0, x.SC)(t, l);
    if (0 === a.length) return null;
    let k = x.MK.name;
    return (0, n.jsxs)("div", {
        className: v.Ix,
        children: [
            (0, n.jsxs)("div", {
                className: v.ZO,
                "aria-hidden": !0,
                children: [
                    (0, n.jsx)(i.TextIcon, { size: "sm", color: "currentColor" }),
                    (0, n.jsx)(o.E, { variant: "body-sm/semibold", color: "text-strong", tag: "span", children: k }),
                ],
            }),
            (0, n.jsx)("ol", {
                className: r()(v.TE, "group-spacing-16"),
                children: a.map((e) => {
                    let { key: t, record: l, isCommandReply: a, menu: r } = e;
                    return (0, n.jsxs)(
                        "li",
                        {
                            className: null != r ? v.Rz : void 0,
                            children: [
                                (0, n.jsx)(p.A, {
                                    message: l,
                                    channel: x.MK,
                                    author: (0, g.FT)(l.author, x.MK),
                                    isGroupStart: !0,
                                    avatarOverride: l.author.bot ? (s ?? void 0) : void 0,
                                    childrenExecutedCommand: a
                                        ? (0, n.jsx)(f.A, { message: l, channel: x.MK })
                                        : void 0,
                                    usernameClassName: r?.target === "user" ? v.Ct : void 0,
                                    disableInteraction: !0,
                                }),
                                r?.target === "message"
                                    ? (0, n.jsx)("div", {
                                          className: v.S3,
                                          inert: !0,
                                          "aria-hidden": !0,
                                          children: (0, n.jsxs)(h.Ay, {
                                              children: [
                                                  (0, n.jsx)(h.qv, {
                                                      label: b.intl.string(b.t.lfIHs4),
                                                      icon: c.ReactionIcon,
                                                      onClick: A,
                                                  }),
                                                  (0, n.jsx)(h.qv, {
                                                      label: b.intl.string(b.t["5IEsGx"]),
                                                      icon: d.ArrowAngleLeftUpIcon,
                                                      onClick: A,
                                                  }),
                                                  (0, n.jsx)(h.qv, {
                                                      label: b.intl.string(b.t["UKOtz+"]),
                                                      icon: m.MoreHorizontalIcon,
                                                      selected: !0,
                                                      onClick: A,
                                                  }),
                                              ],
                                          }),
                                      })
                                    : null,
                                null != r
                                    ? (0, n.jsx)("div", {
                                          className: "user" === r.target ? v.ET : v.je,
                                          inert: !0,
                                          children: (0, n.jsx)(N, {
                                              target: r.target,
                                              commandName: r.commandName,
                                              appIconSrc: j,
                                          }),
                                      })
                                    : null,
                            ],
                        },
                        t,
                    );
                }),
            }),
            (0, n.jsxs)("div", {
                className: v.DA,
                "aria-hidden": !0,
                children: [
                    (0, n.jsx)(u.SlashBoxIcon, { size: "sm", color: "currentColor" }),
                    (0, n.jsx)(o.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        tag: "span",
                        lineClamp: 1,
                        children: b.intl.formatToPlainString(b.t["8lzR/R"], { channel: `#${k}` }),
                    }),
                ],
            }),
        ],
    });
}
l(381941);
