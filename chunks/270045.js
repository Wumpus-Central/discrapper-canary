var i = n(477900),
    s = n(582128),
    a = n(323889),
    r = n(855986),
    l = n(858899),
    o = n(477782),
    u = n(165862),
    c = n(743368),
    d = n(173936),
    E = n(577473),
    _ = n(265872),
    C = n(442433),
    f = n(181658),
    T = n(438457),
    p = n(144779),
    g = n(976860),
    m = n(246356),
    A = n(957565),
    h = n(449010),
    I = n(122760),
    S = n(506988),
    N = n(859799),
    v = n(590202),
    R = n(971649),
    x = n(651892),
    M = n(710969),
    w = n(792620),
    P = n(814793),
    O = n(201805),
    L = n(321538),
    b = n(577090),
    q = n(652215),
    y = n(818348),
    D = n(792996);
function j(e) {
    let t = (0, r.bG)([I.A], () => I.A.getQuestPreviewOverride(S.uF.QUEST_BAR_V2), []),
        n = (0, r.bG)([I.A], () => I.A.getQuestPreviewOverride(S.uF.ACTIVITY_PANEL), []),
        _ = (0, r.bG)([I.A], () => I.A.getQuestPreviewOverride(S.uF.QUEST_LIVE_STREAM), []),
        m = (0, r.bG)([I.A], () => I.A.getQuestPreviewOverride(S.uF.MEMBERS_LIST), []),
        j = (0, M.vy)(e.questContent),
        U = [S.uF.QUEST_BAR_V2, S.uF.QUEST_BAR].includes(e.questContent),
        F = (0, R.wW)(),
        k = (0, x.wr)(e.quest),
        H = !0 === e.showShareLink && (0, P.E0)(e.quest.config),
        {
            handleComplete: G,
            handleProgress: V,
            handleResetDismissibilityClick: Q,
            handleResetStatusClick: B,
            handleOverridePreviewClick: Z,
        } = (0, N.j$)(e.quest.id),
        K = (0, N.do)({
            quest: e.quest,
            content: e.questContent,
            ctaContent: v.Cy.CONTEXT_MENU_OPEN_GAME_LINK,
            sourceQuestContent: e.sourceQuestContent,
        }),
        X = (0, O.Lk)({
            isShareable: H,
            questId: e.quest.id,
            trackingCtx: s.useMemo(
                () => ({
                    content: e.questContent,
                    position: e.questContentPosition,
                    ctaContent: v.Cy.CONTEXT_MENU_COPY_LINK,
                    sourceQuestContent: e.sourceQuestContent,
                }),
                [e.questContent, e.questContentPosition, e.sourceQuestContent],
            ),
        });
    function J(e) {
        return (0, l.P0)({ text: new f.A(e, e.status).message, variant: "critical" });
    }
    function W() {
        return (0, h.CV)(e.quest.id).catch(J);
    }
    let Y = (0, N.Ns)(e.quest),
        z = s.useMemo(
            () =>
                (0, i.jsx)(o.sL, {
                    id: "delivery",
                    label: "Show in Quest Bar",
                    checked: t?.id === e.quest.id,
                    action: () => Z(S.uF.QUEST_BAR_V2),
                }),
            [Z, e.quest.id, t?.id],
        ),
        $ = s.useMemo(
            () =>
                (0, i.jsx)(o.sL, {
                    id: "activity-panel",
                    label: "Show in Activity Panel",
                    checked: n?.id === e.quest.id,
                    action: () => Z(S.uF.ACTIVITY_PANEL),
                }),
            [Z, e.quest.id, n?.id],
        ),
        ee = s.useMemo(
            () =>
                (0, i.jsx)(o.sL, {
                    id: "channel-call-header",
                    label: "Show in Voice Channel Header",
                    checked: _?.id === e.quest.id,
                    action: () => Z(S.uF.QUEST_LIVE_STREAM),
                }),
            [Z, e.quest.id, _?.id],
        ),
        et = s.useMemo(
            () =>
                (0, i.jsx)(o.sL, {
                    id: "members-list",
                    label: "Show in Members List",
                    checked: m?.id === e.quest.id,
                    action: () => Z(S.uF.MEMBERS_LIST),
                }),
            [Z, e.quest.id, m?.id],
        ),
        en = s.useCallback(() => {
            (0, g.pX)(q.BVt.QUEST_PREVIEW_TOOL_2(e.quest.id));
        }, [e.quest.id]),
        ei = e.shouldShowDisclosure && e.quest.id !== b.Fw;
    return (0, i.jsxs)(u.W, {
        "data-menu-migrated": !0,
        variant: "fixed",
        onSelect: function () {
            null != e.onSelect ? e.onSelect() : (0, C.Z_)();
        },
        navId: "quests-entry",
        "aria-label": D.intl.string(D.t.ogxXGq),
        onClose: e?.onClose ?? y.tE,
        children: [
            (0, i.jsxs)(
                o.rX,
                {
                    children: [
                        (0, i.jsx)(o.Dr, {
                            id: "play-game",
                            label: k,
                            action: K,
                            icon: c.LinkExternalMediumIcon,
                            leadingAccessory: { type: "icon", icon: c.LinkExternalMediumIcon },
                        }),
                        H &&
                            (0, i.jsx)(o.Dr, {
                                id: "share-link",
                                label: D.intl.string(D.t.RDE0Sc),
                                action: X,
                                icon: d.LinkIcon,
                                leadingAccessory: { type: "icon", icon: d.LinkIcon },
                            }),
                        Y && z,
                        Y && $,
                        Y && ee,
                        Y && et,
                    ],
                },
                "major-actions",
            ),
            (0, i.jsxs)(
                o.rX,
                {
                    children: [
                        !e.hideLearnMore &&
                            (0, i.jsx)(o.Dr, {
                                id: "learn-more",
                                label: D.intl.string(D.t["Ws2Bl+"]),
                                action: function () {
                                    ((0, T.r)({
                                        type: p.F.CLICK_INTERNAL,
                                        adCreativeType: a.p.QUEST,
                                        adCreativeId: e.quest.id,
                                        questContentCTA: v.Cy.CONTEXT_MENU_LEARN_MORE,
                                        surfaceId: e.questContent,
                                        sourceQuestContent: e.sourceQuestContent,
                                        impressionId: F(),
                                        questContentPosition: e.questContentPosition,
                                    }),
                                        (0, L.mA)({ fromContent: e.questContent, questId: e.quest.id }));
                                },
                                icon: E.QuestsIcon,
                                leadingAccessory: { type: "icon", icon: E.QuestsIcon },
                            }),
                        ei &&
                            (0, i.jsx)(o.Dr, {
                                id: "display-disclosure",
                                label: D.intl.string(D.t.GcsZKJ),
                                action: function () {
                                    (0, L.Zc)(
                                        { type: a.p.QUEST, quest: e.quest },
                                        {
                                            content: e.questContent,
                                            position: e.questContentPosition,
                                            ctaContent: v.Cy.CONTEXT_MENU_OPEN_DISCLOSURE,
                                            impressionId: F(),
                                            sourceQuestContent: e.sourceQuestContent,
                                        },
                                        e.returnRef,
                                    );
                                },
                            }),
                        j &&
                            (0, i.jsx)(o.Dr, {
                                id: "hide-entrypoint",
                                label: D.intl.string(D.t.NN79E9),
                                action: function () {
                                    ((0, T.r)({
                                        type: p.F.CLICK_INTERNAL,
                                        adCreativeType: a.p.QUEST,
                                        adCreativeId: e.quest.id,
                                        questContentCTA: v.Cy.CONTEXT_MENU_HIDE_CONTENT,
                                        surfaceId: e.questContent,
                                        sourceQuestContent: e.sourceQuestContent,
                                        impressionId: F(),
                                        questContentPosition: e.questContentPosition,
                                    }),
                                        (0, M.vy)(e.questContent) &&
                                            ((0, h.g5)(e.quest.id, e.questContent), U && (0, L.z6)(e.quest)));
                                },
                                subtext: D.intl.string(D.t.RK9gxo),
                            }),
                    ],
                },
                "minor-actions",
            ),
            e.quest.preview &&
                (0, i.jsxs)(
                    o.rX,
                    {
                        label: D.intl.string(D.t["Ape+mm"]),
                        children: [
                            (0, i.jsx)(o.Dr, { id: "dismiss", label: D.intl.string(D.t.JF6W66), action: Q }),
                            (0, i.jsx)(o.Dr, {
                                id: "enrollment",
                                label: D.intl.string(D.t.taqkwK),
                                action: function () {
                                    (B(), W());
                                },
                            }),
                            (0, i.jsx)(o.Dr, {
                                id: "progress",
                                label: D.intl.string(D.t.cKSLr4),
                                action: function () {
                                    V(0.9 * Math.random() + 0.03);
                                },
                            }),
                            (0, i.jsx)(o.Dr, { id: "complete", label: D.intl.string(D.t.jQEfRT), action: G }),
                            (0, w.g5)(e.quest) &&
                                (0, i.jsxs)(o.Dr, {
                                    id: "console",
                                    label: "Console Heartbeat",
                                    children: [
                                        (0, i.jsx)(o.Dr, {
                                            disabled: !0,
                                            id: "status",
                                            label: `Status: ${(0, w.YL)(e.quest) ? "alive" : "dead"}`,
                                        }),
                                        (0, i.jsx)(o.Dr, {
                                            id: "start",
                                            label: "Start heartbeat (cheatmode)",
                                            action: function () {
                                                return (0, h.vD)(e.quest.id, !0).catch(J);
                                            },
                                        }),
                                        (0, i.jsx)(o.Dr, { id: "stop", label: "Stop heartbeat", action: W }),
                                    ],
                                }),
                            (0, i.jsx)(o.Dr, {
                                id: "copy-quest-id",
                                label: D.intl.string(D.t.oisrFi),
                                action: () => {
                                    (0, A.C)(e.quest.id);
                                },
                            }),
                            (0, i.jsx)(o.Dr, { id: "preview", label: D.intl.string(D.t.tx5Ax5), action: en }),
                        ],
                    },
                    "preview-controls",
                ),
        ],
    });
}
n.d(
    t,
    {},
    {
        C: function (e) {
            let {
                    children: t,
                    onOpen: n,
                    onClose: r,
                    preventIdle: l,
                    quest: o,
                    questContent: u,
                    questContentPosition: c,
                    sourceQuestContent: d,
                    ...E
                } = e,
                C = (0, R.wW)(),
                f = s.useRef(null),
                g = s.useCallback(() => {
                    ((0, T.r)({
                        type: p.F.CLICK_INTERNAL,
                        adCreativeType: a.p.QUEST,
                        adCreativeId: o.id,
                        questContentCTA: v.Cy.OPEN_CONTEXT_MENU,
                        surfaceId: u,
                        sourceQuestContent: d,
                        impressionId: C(),
                        questContentPosition: c,
                    }),
                        null != n && n());
                }, [n, o.id, u, c, d, C]);
            return (0, i.jsx)(_.Y, {
                targetElementRef: f,
                onRequestOpen: g,
                onRequestClose: r,
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return l
                        ? (0, i.jsx)(m.A, {
                              children: (0, i.jsx)(j, {
                                  ...E,
                                  quest: o,
                                  questContent: u,
                                  questContentPosition: c,
                                  onClose: t,
                                  sourceQuestContent: d,
                              }),
                          })
                        : (0, i.jsx)(j, {
                              ...E,
                              quest: o,
                              questContent: u,
                              questContentPosition: c,
                              onClose: t,
                              sourceQuestContent: d,
                          });
                },
                animation: _.Y.Animation.NONE,
                children: (e) => (0, i.jsx)("div", { ref: f, children: t(e) }),
            });
        },
    },
);
