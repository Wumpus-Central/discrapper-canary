var i = n(477900),
    s = n(582128),
    o = n(323889),
    l = n(855986),
    r = n(858899),
    a = n(477782),
    u = n(165862),
    c = n(743368),
    d = n(173936),
    E = n(577473),
    _ = n(265872),
    C = n(442433),
    p = n(181658),
    f = n(438457),
    g = n(144779),
    A = n(976860),
    m = n(246356),
    I = n(957565),
    T = n(449010),
    h = n(122760),
    v = n(506988),
    N = n(859799),
    S = n(590202),
    M = n(971649),
    R = n(651892),
    q = n(710969),
    x = n(792620),
    w = n(814793),
    b = n(201805),
    P = n(321538),
    L = n(577090),
    O = n(652215),
    j = n(818348),
    y = n(146587);
function D(e) {
    let t = (0, l.bG)([h.A], () => h.A.getQuestPreviewOverride(v.uF.QUEST_BAR_V2), []),
        n = (0, l.bG)([h.A], () => h.A.getQuestPreviewOverride(v.uF.ACTIVITY_PANEL), []),
        _ = (0, l.bG)([h.A], () => h.A.getQuestPreviewOverride(v.uF.QUEST_LIVE_STREAM), []),
        m = (0, l.bG)([h.A], () => h.A.getQuestPreviewOverride(v.uF.MEMBERS_LIST), []),
        D = (0, q.vy)(e.questContent),
        k = [v.uF.QUEST_BAR_V2, v.uF.QUEST_BAR].includes(e.questContent),
        U = (0, M.wW)(),
        F = (0, R.wr)(e.quest),
        V = !0 === e.showShareLink && (0, w.E0)(e.quest.config),
        {
            handleComplete: G,
            handleProgress: Q,
            handleResetDismissibilityClick: H,
            handleResetStatusClick: Z,
            handleOverridePreviewClick: B,
        } = (0, N.j$)(e.quest.id),
        K = (0, N.do)({
            quest: e.quest,
            content: e.questContent,
            position: e.questContentPosition,
            ctaContent: S.Cy.CONTEXT_MENU_OPEN_GAME_LINK,
            sourceQuestContent: e.sourceQuestContent,
        }),
        W = (0, b.Lk)({
            isShareable: V,
            questId: e.quest.id,
            trackingCtx: s.useMemo(
                () => ({
                    content: e.questContent,
                    position: e.questContentPosition,
                    ctaContent: S.Cy.CONTEXT_MENU_COPY_LINK,
                    sourceQuestContent: e.sourceQuestContent,
                }),
                [e.questContent, e.questContentPosition, e.sourceQuestContent],
            ),
        });
    function X(e) {
        return (0, r.P0)({ text: new p.A(e, e.status).message, variant: "critical" });
    }
    function Y() {
        return (0, T.CV)(e.quest.id).catch(X);
    }
    let J = (0, N.Ns)(e.quest),
        z = s.useMemo(
            () =>
                (0, i.jsx)(a.sL, {
                    id: "delivery",
                    label: y.intl.string(y.t.UW1Eqt),
                    checked: t?.id === e.quest.id,
                    action: () => B(v.uF.QUEST_BAR_V2),
                }),
            [B, e.quest.id, t?.id],
        ),
        $ = s.useMemo(
            () =>
                (0, i.jsx)(a.sL, {
                    id: "activity-panel",
                    label: y.intl.string(y.t.WkhwPC),
                    checked: n?.id === e.quest.id,
                    action: () => B(v.uF.ACTIVITY_PANEL),
                }),
            [B, e.quest.id, n?.id],
        ),
        ee = s.useMemo(
            () =>
                (0, i.jsx)(a.sL, {
                    id: "channel-call-header",
                    label: y.intl.string(y.t.bg0AOx),
                    checked: _?.id === e.quest.id,
                    action: () => B(v.uF.QUEST_LIVE_STREAM),
                }),
            [B, e.quest.id, _?.id],
        ),
        et = s.useMemo(
            () =>
                (0, i.jsx)(a.sL, {
                    id: "members-list",
                    label: y.intl.string(y.t.smWHul),
                    checked: m?.id === e.quest.id,
                    action: () => B(v.uF.MEMBERS_LIST),
                }),
            [B, e.quest.id, m?.id],
        ),
        en = s.useCallback(() => {
            (0, A.pX)(O.BVt.QUEST_PREVIEW_TOOL_2(e.quest.id));
        }, [e.quest.id]),
        ei = e.shouldShowDisclosure && e.quest.id !== L.Fw;
    return (0, i.jsxs)(u.W, {
        "data-menu-migrated": !0,
        variant: "fixed",
        onSelect: function () {
            null != e.onSelect ? e.onSelect() : (0, C.Z_)();
        },
        navId: "quests-entry",
        "aria-label": y.intl.string(y.t.ogxXGq),
        onClose: e?.onClose ?? j.tE,
        children: [
            (0, i.jsxs)(
                a.rX,
                {
                    children: [
                        (0, i.jsx)(a.Dr, {
                            id: "play-game",
                            label: F,
                            action: K,
                            icon: c.LinkExternalMediumIcon,
                            leadingAccessory: { type: "icon", icon: c.LinkExternalMediumIcon },
                        }),
                        V &&
                            (0, i.jsx)(a.Dr, {
                                id: "share-link",
                                label: y.intl.string(y.t.RDE0Sc),
                                action: W,
                                icon: d.LinkIcon,
                                leadingAccessory: { type: "icon", icon: d.LinkIcon },
                            }),
                        J && z,
                        J && $,
                        J && ee,
                        J && et,
                    ],
                },
                "major-actions",
            ),
            (0, i.jsxs)(
                a.rX,
                {
                    children: [
                        !e.hideLearnMore &&
                            (0, i.jsx)(a.Dr, {
                                id: "learn-more",
                                label: y.intl.string(y.t["Ws2Bl+"]),
                                action: function () {
                                    ((0, f.r)({
                                        type: g.F.CLICK_INTERNAL,
                                        adCreativeType: o.p.QUEST,
                                        adCreativeId: e.quest.id,
                                        questContentCTA: S.Cy.CONTEXT_MENU_LEARN_MORE,
                                        surfaceId: e.questContent,
                                        sourceQuestContent: e.sourceQuestContent,
                                        impressionId: U(),
                                        questContentPosition: e.questContentPosition,
                                    }),
                                        (0, P.mA)({ fromContent: e.questContent, questId: e.quest.id }));
                                },
                                icon: E.QuestsIcon,
                                leadingAccessory: { type: "icon", icon: E.QuestsIcon },
                            }),
                        ei &&
                            (0, i.jsx)(a.Dr, {
                                id: "display-disclosure",
                                label: y.intl.string(y.t.GcsZKJ),
                                action: function () {
                                    (0, P.Zc)(
                                        { type: o.p.QUEST, quest: e.quest },
                                        {
                                            content: e.questContent,
                                            position: e.questContentPosition,
                                            ctaContent: S.Cy.CONTEXT_MENU_OPEN_DISCLOSURE,
                                            impressionId: U(),
                                            sourceQuestContent: e.sourceQuestContent,
                                        },
                                        e.returnRef,
                                    );
                                },
                            }),
                        D &&
                            (0, i.jsx)(a.Dr, {
                                id: "hide-entrypoint",
                                label: y.intl.string(y.t.NN79E9),
                                action: function () {
                                    ((0, f.r)({
                                        type: g.F.CLICK_INTERNAL,
                                        adCreativeType: o.p.QUEST,
                                        adCreativeId: e.quest.id,
                                        questContentCTA: S.Cy.CONTEXT_MENU_HIDE_CONTENT,
                                        surfaceId: e.questContent,
                                        sourceQuestContent: e.sourceQuestContent,
                                        impressionId: U(),
                                        questContentPosition: e.questContentPosition,
                                    }),
                                        (0, q.vy)(e.questContent) &&
                                            ((0, T.g5)(e.quest.id, e.questContent), k && (0, P.z6)(e.quest)));
                                },
                                subtext: y.intl.string(y.t.RK9gxo),
                            }),
                    ],
                },
                "minor-actions",
            ),
            e.quest.preview &&
                (0, i.jsxs)(
                    a.rX,
                    {
                        label: y.intl.string(y.t["Ape+mm"]),
                        children: [
                            (0, i.jsx)(a.Dr, { id: "dismiss", label: y.intl.string(y.t.JF6W66), action: H }),
                            (0, i.jsx)(a.Dr, {
                                id: "enrollment",
                                label: y.intl.string(y.t.taqkwK),
                                action: function () {
                                    (Z(), Y());
                                },
                            }),
                            (0, i.jsx)(a.Dr, {
                                id: "progress",
                                label: y.intl.string(y.t.cKSLr4),
                                action: function () {
                                    Q(0.9 * Math.random() + 0.03);
                                },
                            }),
                            (0, i.jsx)(a.Dr, { id: "complete", label: y.intl.string(y.t.jQEfRT), action: G }),
                            (0, x.g5)(e.quest) &&
                                (0, i.jsxs)(a.Dr, {
                                    id: "console",
                                    label: y.intl.string(y.t.YNxR98),
                                    children: [
                                        (0, i.jsx)(a.Dr, {
                                            disabled: !0,
                                            id: "status",
                                            label: y.intl.string((0, x.YL)(e.quest) ? y.t["+cobPu"] : y.t["pSn/VW"]),
                                        }),
                                        (0, i.jsx)(a.Dr, {
                                            id: "start",
                                            label: y.intl.string(y.t["vbpZ+M"]),
                                            action: function () {
                                                return (0, T.vD)(e.quest.id, !0).catch(X);
                                            },
                                        }),
                                        (0, i.jsx)(a.Dr, { id: "stop", label: y.intl.string(y.t.fhamSZ), action: Y }),
                                    ],
                                }),
                            (0, i.jsx)(a.Dr, {
                                id: "copy-quest-id",
                                label: y.intl.string(y.t.oisrFi),
                                action: () => {
                                    (0, I.C)(e.quest.id);
                                },
                            }),
                            (0, i.jsx)(a.Dr, { id: "preview", label: y.intl.string(y.t.tx5Ax5), action: en }),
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
                    onClose: l,
                    preventIdle: r,
                    quest: a,
                    questContent: u,
                    questContentPosition: c,
                    sourceQuestContent: d,
                    ...E
                } = e,
                C = (0, M.wW)(),
                p = s.useRef(null),
                A = s.useCallback(() => {
                    ((0, f.r)({
                        type: g.F.CLICK_INTERNAL,
                        adCreativeType: o.p.QUEST,
                        adCreativeId: a.id,
                        questContentCTA: S.Cy.OPEN_CONTEXT_MENU,
                        surfaceId: u,
                        sourceQuestContent: d,
                        impressionId: C(),
                        questContentPosition: c,
                    }),
                        null != n && n());
                }, [n, a.id, u, c, d, C]);
            return (0, i.jsx)(_.Y, {
                targetElementRef: p,
                onRequestOpen: A,
                onRequestClose: l,
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return r
                        ? (0, i.jsx)(m.A, {
                              children: (0, i.jsx)(D, {
                                  ...E,
                                  quest: a,
                                  questContent: u,
                                  questContentPosition: c,
                                  onClose: t,
                                  sourceQuestContent: d,
                              }),
                          })
                        : (0, i.jsx)(D, {
                              ...E,
                              quest: a,
                              questContent: u,
                              questContentPosition: c,
                              onClose: t,
                              sourceQuestContent: d,
                          });
                },
                animation: _.Y.Animation.NONE,
                children: (e) => (0, i.jsx)("div", { ref: p, children: t(e) }),
            });
        },
    },
);
