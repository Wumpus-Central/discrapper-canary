n.d(t, { A: () => z });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(126600),
    o = n(837381),
    d = n(317097),
    c = n(319060),
    u = n(602853),
    _ = n(646514),
    E = n(331322),
    A = n(866323),
    f = n(817281),
    h = n(717117),
    I = n(756790),
    p = n(711014),
    m = n(240248),
    g = n(263715),
    T = n(941971),
    S = n(855986),
    N = n(695366),
    C = n(678708),
    O = n(559106),
    R = n(939249),
    y = n(140735),
    L = n(862328),
    b = n(812993),
    D = n(947832),
    v = n(682163),
    P = n(941329),
    M = n(71393),
    U = n(771640),
    w = n(146587),
    G = n(327580);
function x(e) {
    let { guildId: t, animate: n } = e,
        r = (0, S.bG)([M.A], () => M.A.getGuild(t), [t]),
        a = (0, u.r)(_.A.modules.guildbar.AVATAR_SIZE);
    return null == r
        ? (0, i.jsx)("div", {
              className: s()(G.VL, G.zU),
              children: (0, i.jsx)(N.CircleErrorIcon, { color: "currentColor" }),
          })
        : (0, i.jsx)(v.Ay, {
              guild: r,
              animate: n,
              size: v.Ay.Sizes.MINI,
              iconSize: a,
              lossless: !0,
              className: G.VL,
              tabIndex: -1,
          });
}
function k(e) {
    let { folderNode: t, hovered: n, sorting: r } = e,
        { children: a } = t,
        l = n && r,
        o = (0, i.jsx)("div", {
            className: G.hJ,
            children: (0, i.jsx)("div", {
                className: G.Eh,
                children: (0, i.jsx)(C.FolderIcon, { size: "sm", color: "currentColor" }),
            }),
        }),
        d = (0, i.jsx)("div", {
            className: G.qJ,
            children: (0, i.jsx)("div", {
                className: G.jg,
                children: a.slice(0, 4).map((e) => (0, i.jsx)(x, { guildId: e.id, animate: n }, e.id)),
            }),
        });
    return (0, i.jsxs)("div", { "aria-hidden": !0, className: s()({ [G.NG]: l, [G.yd]: !l }), children: [!l && o, d] });
}
function F(e) {
    let {
            folderNode: t,
            expanded: n,
            sorting: a,
            mediaState: s,
            mentionCount: l = 0,
            isMentionLowImportance: o,
            conjureOnlyMentions: d = !1,
            tooltipName: c,
            folderGroupId: u,
            folderButtonContent: E,
            onClick: A,
            onContextMenu: f,
            onHoverChange: h,
            onKeyDown: I,
            treeItemProps: { onFocus: p, ...m },
            "aria-setsize": g,
            "aria-posinset": T,
        } = e,
        [S, N] = r.useState(!1),
        C = r.useCallback(() => {
            (a || N(!0), h?.(!0));
        }, [a, h]),
        v = r.useCallback(() => {
            (a || N(!1), h?.(!1));
        }, [a, h]),
        M = (0, P.A)({ guildIds: t.children.flatMap((e) => ("guild" === e.type ? [e.id] : [])) }, n || d ? 0 : l, o),
        x = n || null == s ? null : (0, U.oi)(s),
        F = null;
    return (
        !n &&
            l > 0 &&
            (F = d
                ? (0, i.jsx)(D.A, { count: l })
                : (0, U.wN)(
                      l,
                      M?.background ??
                          (o ? _.A.colors.BACKGROUND_MOD_STRONG.css : _.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css),
                      void 0,
                      M?.textStyle,
                  )),
        (0, i.jsx)(O.vN, {
            children: (0, i.jsxs)(R.D, {
                className: G.H3,
                onClick: A,
                onContextMenu: f,
                onMouseEnter: C,
                onMouseLeave: v,
                onKeyDown: I,
                onFocus: p,
                focusProps: { enabled: !1 },
                ...m,
                role: "treeitem",
                "aria-setsize": g,
                "aria-posinset": T,
                "aria-expanded": n,
                "aria-owns": u,
                children: [
                    (0, i.jsx)(y.A, {
                        children: w.intl.formatToPlainString(w.t["90/DwM"], { folderName: c, mentions: l }),
                    }),
                    (0, i.jsx)(L.Q, {
                        "aria-hidden": !0,
                        isFolder: !0,
                        upperBadge:
                            null != x
                                ? (0, i.jsx)("div", { "data-testid": "guild-folder-media-badge", children: x })
                                : null,
                        lowerBadge: F,
                        lowerBadgeSize: { width: (0, b.o6)(l) },
                        children: (0, i.jsx)("div", {
                            className: G.vA,
                            children:
                                null != E
                                    ? (0, i.jsx)("div", { className: G.hJ, children: E })
                                    : (0, i.jsx)(k, { folderNode: t, hovered: S, sorting: a }),
                        }),
                    }),
                ],
            }),
        })
    );
}
var B = n(531053),
    V = n(107385),
    H = n(900848),
    j = n(550591),
    W = n(114329),
    Y = n(937067);
let K = (0, m.xI)(c.A.FOLDER_ITEM_ANIMATION_DURATION),
    $ = (0, h.P)(E.B),
    z = r.memo(function (e) {
        var t;
        let n,
            a,
            c,
            {
                folderNode: E,
                setNodeRef: h,
                selected: m,
                expanded: S,
                mediaState: N,
                mentionCount: C = 0,
                isMentionLowImportance: O,
                conjureOnlyMentions: R = !1,
                unread: y = !1,
                defaultFolderName: L,
                draggable: b = !1,
                sorting: D = !1,
                onDragStart: v,
                onDragEnd: P,
                onExpandCollapse: M,
                onHeaderClick: U,
                onContextMenu: x,
                renderChildNode: k,
                folderButtonSize: z,
                folderButtonContent: X,
                "aria-setsize": q,
                "aria-posinset": Q,
            } = e,
            { id: Z, name: J, children: ee } = E,
            [et, en] = r.useState(!1),
            [ei, er] = r.useState(!1),
            ea = et || ei,
            es = (0, I.qK)("FolderItem");
        r.useEffect(() => {
            D && en(!1);
        }, [D]);
        let [{ dragging: el }, eo] = (0, l.i)({
                type: g.PJ.FOLDER,
                item: () => (v?.(), { type: g.PJ.FOLDER, nodeId: E.id }),
                end() {
                    (P?.(), (0, f.um)(p.Ay.getCompatibleGuildFolders()));
                },
                collect: (e) => ({ dragging: e.isDragging() }),
            }),
            ed = r.useCallback((e) => {
                er(e);
            }, []),
            ec = r.useCallback(
                (e) => {
                    (("ArrowRight" === e.key && !S) || ("ArrowLeft" === e.key && S)) && M();
                },
                [M, S],
            ),
            eu = null != J && "" !== J ? J : null != L && "" !== L ? L : w.intl.string(w.t.xV9hVh),
            e_ = (0, o.Vd)(`${Z}`),
            eE = `folder-items-${Z}`,
            eA =
                ((t = ee.length),
                (n = (0, u.r)(_.A.modules.guildbar.FOLDER_SIZE)),
                (a = (0, u.r)(_.A.modules.guildbar.AVATAR_SIZE)),
                t * (a + (c = (0, u.r)(_.A.space.SPACE_XS))) - c + (c - (n - a) / 2) + (0, u.r)(_.A.space.SPACE_4)),
            ef = (0, A.p)(!el && S, {
                from: { height: 0 },
                enter: { height: 1 },
                leave: { height: 0 },
                config: { duration: K },
            }),
            eh = r.useCallback((e) => h?.(Z, e), [h, Z]),
            eI = (0, i.jsxs)(H.c, {
                children: [
                    (0, i.jsx)(T.A, {
                        overlay: !0,
                        disabled: el || (S && null == U),
                        hovered: et,
                        selected: m,
                        unread: y,
                    }),
                    (0, i.jsx)(j.A, {
                        text: eu,
                        disabled: D,
                        selected: m,
                        disableWrapper: !0,
                        children: (0, i.jsx)("div", {
                            ref: b
                                ? (e) => {
                                      eo(e);
                                  }
                                : void 0,
                            className: s()(G.MJ, { [G.L0]: "icon" === z || es, [Y.oR]: !el && ei && !S }),
                            "data-dnd-name": eu,
                            children: el
                                ? (0, i.jsx)(V.A, { isFolder: !0 })
                                : (0, i.jsx)(F, {
                                      folderNode: E,
                                      expanded: S,
                                      sorting: D,
                                      mediaState: N,
                                      mentionCount: C,
                                      isMentionLowImportance: O,
                                      conjureOnlyMentions: R,
                                      tooltipName: eu,
                                      folderGroupId: eE,
                                      onClick: U ?? M,
                                      onContextMenu: x,
                                      onHoverChange: en,
                                      onKeyDown: ec,
                                      treeItemProps: e_,
                                      folderButtonContent: X,
                                      "aria-setsize": q,
                                      "aria-posinset": Q,
                                  }),
                        }),
                    }),
                    b ? (0, i.jsx)(B.Ay, { name: eu, targetNode: E, onDragOverChanged: ed }) : null,
                ],
            }),
            ep = (0, W.rk)(E.color),
            em = null != ep ? (0, d.Hl)(ep) : void 0;
        return (0, i.jsxs)("div", {
            ref: eh,
            className: s()(G.qc, { [G.Av]: S, [G.Lg]: ea }),
            style: { "--custom-folder-color": em ?? "" },
            "data-drop-hovering": ei,
            children: [
                !el && S && (0, i.jsx)("span", { className: G.GO }),
                eI,
                ef((e, t, n) => {
                    let { key: r } = n;
                    return (
                        t &&
                        (0, i.jsx)(
                            $,
                            {
                                id: eE,
                                role: "group",
                                as: "ul",
                                gap: "xs",
                                className: G.TN,
                                style: { height: e.height.to((e) => e * eA) },
                                "aria-label": E.name,
                                children: ee.map((t, n) => k(t, n, ee.length, e.height)),
                            },
                            r,
                        )
                    );
                }),
                b && S ? (0, i.jsx)(B.qv, { name: eu, targetNode: E }) : null,
            ],
        });
    });
