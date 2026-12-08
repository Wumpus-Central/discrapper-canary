var i = n(477900),
    s = n(582128),
    a = n(323889),
    l = n(855986),
    r = n(858899),
    o = n(477782),
    u = n(165862),
    c = n(743368),
    d = n(173936),
    E = n(577473),
    _ = n(265872),
    C = n(442433),
    f = n(181658),
    g = n(438457),
    T = n(144779),
    p = n(976860),
    m = n(246356),
    A = n(957565),
    I = n(449010),
    h = n(122760),
    N = n(506988),
    S = n(859799),
    v = n(590202),
    R = n(971649),
    x = n(651892),
    M = n(710969),
    P = n(792620),
    w = n(814793),
    O = n(201805),
    L = n(321538),
    q = n(577090),
    b = n(652215),
    y = n(818348),
    D = n(792996);
function j(t) {
    let e = (0, l.bG)([h.A], () => h.A.getQuestPreviewOverride(N.uF.QUEST_BAR_V2), []),
        n = (0, l.bG)([h.A], () => h.A.getQuestPreviewOverride(N.uF.ACTIVITY_PANEL), []),
        _ = (0, l.bG)([h.A], () => h.A.getQuestPreviewOverride(N.uF.QUEST_LIVE_STREAM), []),
        m = (0, l.bG)([h.A], () => h.A.getQuestPreviewOverride(N.uF.MEMBERS_LIST), []),
        j = (0, M.vy)(t.questContent),
        U = [N.uF.QUEST_BAR_V2, N.uF.QUEST_BAR].includes(t.questContent),
        k = (0, R.wW)(),
        F = (0, x.wr)(t.quest),
        G = !0 === t.showShareLink && (0, w.E0)(t.quest.config),
        {
            handleComplete: H,
            handleProgress: V,
            handleResetDismissibilityClick: Q,
            handleResetStatusClick: B,
            handleOverridePreviewClick: Z,
        } = (0, S.j$)(t.quest.id),
        K = (0, S.do)({
            quest: t.quest,
            content: t.questContent,
            position: t.questContentPosition,
            ctaContent: v.Cy.CONTEXT_MENU_OPEN_GAME_LINK,
            sourceQuestContent: t.sourceQuestContent,
        }),
        W = (0, O.Lk)({
            isShareable: G,
            questId: t.quest.id,
            trackingCtx: s.useMemo(
                () => ({
                    content: t.questContent,
                    position: t.questContentPosition,
                    ctaContent: v.Cy.CONTEXT_MENU_COPY_LINK,
                    sourceQuestContent: t.sourceQuestContent,
                }),
                [t.questContent, t.questContentPosition, t.sourceQuestContent],
            ),
        });
    function X(t) {
        return (0, r.P0)({ text: new f.A(t, t.status).message, variant: "critical" });
    }
    function J() {
        return (0, I.CV)(t.quest.id).catch(X);
    }
    let Y = (0, S.Ns)(t.quest),
        z = s.useMemo(
            () =>
                (0, i.jsx)(o.sL, {
                    id: "delivery",
                    label: D.intl.string(D.t.UW1Eqt),
                    checked: e?.id === t.quest.id,
                    action: () => Z(N.uF.QUEST_BAR_V2),
                }),
            [Z, t.quest.id, e?.id],
        ),
        $ = s.useMemo(
            () =>
                (0, i.jsx)(o.sL, {
                    id: "activity-panel",
                    label: D.intl.string(D.t.WkhwPC),
                    checked: n?.id === t.quest.id,
                    action: () => Z(N.uF.ACTIVITY_PANEL),
                }),
            [Z, t.quest.id, n?.id],
        ),
        tt = s.useMemo(
            () =>
                (0, i.jsx)(o.sL, {
                    id: "channel-call-header",
                    label: D.intl.string(D.t.bg0AOx),
                    checked: _?.id === t.quest.id,
                    action: () => Z(N.uF.QUEST_LIVE_STREAM),
                }),
            [Z, t.quest.id, _?.id],
        ),
        te = s.useMemo(
            () =>
                (0, i.jsx)(o.sL, {
                    id: "members-list",
                    label: D.intl.string(D.t.smWHul),
                    checked: m?.id === t.quest.id,
                    action: () => Z(N.uF.MEMBERS_LIST),
                }),
            [Z, t.quest.id, m?.id],
        ),
        tn = s.useCallback(() => {
            (0, p.pX)(b.BVt.QUEST_PREVIEW_TOOL_2(t.quest.id));
        }, [t.quest.id]),
        ti = t.shouldShowDisclosure && t.quest.id !== q.Fw;
    return (0, i.jsxs)(u.W, {
        "data-menu-migrated": !0,
        variant: "fixed",
        onSelect: function () {
            null != t.onSelect ? t.onSelect() : (0, C.Z_)();
        },
        navId: "quests-entry",
        "aria-label": D.intl.string(D.t.ogxXGq),
        onClose: t?.onClose ?? y.tE,
        children: [
            (0, i.jsxs)(
                o.rX,
                {
                    children: [
                        (0, i.jsx)(o.Dr, {
                            id: "play-game",
                            label: F,
                            action: K,
                            icon: c.LinkExternalMediumIcon,
                            leadingAccessory: { type: "icon", icon: c.LinkExternalMediumIcon },
                        }),
                        G &&
                            (0, i.jsx)(o.Dr, {
                                id: "share-link",
                                label: D.intl.string(D.t.RDE0Sc),
                                action: W,
                                icon: d.LinkIcon,
                                leadingAccessory: { type: "icon", icon: d.LinkIcon },
                            }),
                        Y && z,
                        Y && $,
                        Y && tt,
                        Y && te,
                    ],
                },
                "major-actions",
            ),
            (0, i.jsxs)(
                o.rX,
                {
                    children: [
                        !t.hideLearnMore &&
                            (0, i.jsx)(o.Dr, {
                                id: "learn-more",
                                label: D.intl.string(D.t["Ws2Bl+"]),
                                action: function () {
                                    ((0, g.r)({
                                        type: T.F.CLICK_INTERNAL,
                                        adCreativeType: a.p.QUEST,
                                        adCreativeId: t.quest.id,
                                        questContentCTA: v.Cy.CONTEXT_MENU_LEARN_MORE,
                                        surfaceId: t.questContent,
                                        sourceQuestContent: t.sourceQuestContent,
                                        impressionId: k(),
                                        questContentPosition: t.questContentPosition,
                                    }),
                                        (0, L.mA)({ fromContent: t.questContent, questId: t.quest.id }));
                                },
                                icon: E.QuestsIcon,
                                leadingAccessory: { type: "icon", icon: E.QuestsIcon },
                            }),
                        ti &&
                            (0, i.jsx)(o.Dr, {
                                id: "display-disclosure",
                                label: D.intl.string(D.t.GcsZKJ),
                                action: function () {
                                    (0, L.Zc)(
                                        { type: a.p.QUEST, quest: t.quest },
                                        {
                                            content: t.questContent,
                                            position: t.questContentPosition,
                                            ctaContent: v.Cy.CONTEXT_MENU_OPEN_DISCLOSURE,
                                            impressionId: k(),
                                            sourceQuestContent: t.sourceQuestContent,
                                        },
                                        t.returnRef,
                                    );
                                },
                            }),
                        j &&
                            (0, i.jsx)(o.Dr, {
                                id: "hide-entrypoint",
                                label: D.intl.string(D.t.NN79E9),
                                action: function () {
                                    ((0, g.r)({
                                        type: T.F.CLICK_INTERNAL,
                                        adCreativeType: a.p.QUEST,
                                        adCreativeId: t.quest.id,
                                        questContentCTA: v.Cy.CONTEXT_MENU_HIDE_CONTENT,
                                        surfaceId: t.questContent,
                                        sourceQuestContent: t.sourceQuestContent,
                                        impressionId: k(),
                                        questContentPosition: t.questContentPosition,
                                    }),
                                        (0, M.vy)(t.questContent) &&
                                            ((0, I.g5)(t.quest.id, t.questContent), U && (0, L.z6)(t.quest)));
                                },
                                subtext: D.intl.string(D.t.RK9gxo),
                            }),
                    ],
                },
                "minor-actions",
            ),
            t.quest.preview &&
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
                                    (B(), J());
                                },
                            }),
                            (0, i.jsx)(o.Dr, {
                                id: "progress",
                                label: D.intl.string(D.t.cKSLr4),
                                action: function () {
                                    V(0.9 * Math.random() + 0.03);
                                },
                            }),
                            (0, i.jsx)(o.Dr, { id: "complete", label: D.intl.string(D.t.jQEfRT), action: H }),
                            (0, P.g5)(t.quest) &&
                                (0, i.jsxs)(o.Dr, {
                                    id: "console",
                                    label: D.intl.string(D.t.YNxR98),
                                    children: [
                                        (0, i.jsx)(o.Dr, {
                                            disabled: !0,
                                            id: "status",
                                            label: D.intl.string((0, P.YL)(t.quest) ? D.t["+cobPu"] : D.t["pSn/VW"]),
                                        }),
                                        (0, i.jsx)(o.Dr, {
                                            id: "start",
                                            label: D.intl.string(D.t["vbpZ+M"]),
                                            action: function () {
                                                return (0, I.vD)(t.quest.id, !0).catch(X);
                                            },
                                        }),
                                        (0, i.jsx)(o.Dr, { id: "stop", label: D.intl.string(D.t.fhamSZ), action: J }),
                                    ],
                                }),
                            (0, i.jsx)(o.Dr, {
                                id: "copy-quest-id",
                                label: D.intl.string(D.t.oisrFi),
                                action: () => {
                                    (0, A.C)(t.quest.id);
                                },
                            }),
                            (0, i.jsx)(o.Dr, { id: "preview", label: D.intl.string(D.t.tx5Ax5), action: tn }),
                        ],
                    },
                    "preview-controls",
                ),
        ],
    });
}
n.d(
    e,
    {},
    {
        C: function (t) {
            let {
                    children: e,
                    onOpen: n,
                    onClose: l,
                    preventIdle: r,
                    quest: o,
                    questContent: u,
                    questContentPosition: c,
                    sourceQuestContent: d,
                    ...E
                } = t,
                C = (0, R.wW)(),
                f = s.useRef(null),
                p = s.useCallback(() => {
                    ((0, g.r)({
                        type: T.F.CLICK_INTERNAL,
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
                onRequestOpen: p,
                onRequestClose: l,
                renderPopout: (t) => {
                    let { closePopout: e } = t;
                    return r
                        ? (0, i.jsx)(m.A, {
                              children: (0, i.jsx)(j, {
                                  ...E,
                                  quest: o,
                                  questContent: u,
                                  questContentPosition: c,
                                  onClose: e,
                                  sourceQuestContent: d,
                              }),
                          })
                        : (0, i.jsx)(j, {
                              ...E,
                              quest: o,
                              questContent: u,
                              questContentPosition: c,
                              onClose: e,
                              sourceQuestContent: d,
                          });
                },
                animation: _.Y.Animation.NONE,
                children: (t) => (0, i.jsx)("div", { ref: f, children: e(t) }),
            });
        },
    },
);
