var i = n(477900),
    s = n(582128),
    o = n(323889),
    l = n(855986),
    r = n(858899),
    u = n(477782),
    a = n(165862),
    c = n(743368),
    d = n(173936),
    E = n(577473),
    _ = n(954040),
    C = n(442433),
    p = n(181658),
    f = n(438457),
    g = n(144779),
    A = n(976860),
    I = n(246356),
    T = n(957565),
    m = n(449010),
    h = n(122760),
    S = n(506988),
    N = n(859799),
    v = n(590202),
    R = n(971649),
    M = n(651892),
    q = n(710969),
    x = n(792620),
    P = n(814793),
    D = n(201805),
    L = n(321538),
    O = n(577090),
    b = n(652215),
    w = n(818348),
    j = n(146587);
function y(e) {
    let t = (0, l.bG)([h.A], () => h.A.getQuestPreviewOverride(S.uF.QUEST_BAR_V2), []),
        n = (0, l.bG)([h.A], () => h.A.getQuestPreviewOverride(S.uF.ACTIVITY_PANEL), []),
        _ = (0, l.bG)([h.A], () => h.A.getQuestPreviewOverride(S.uF.QUEST_LIVE_STREAM), []),
        I = (0, l.bG)([h.A], () => h.A.getQuestPreviewOverride(S.uF.MEMBERS_LIST), []),
        y = (0, q.vy)(e.questContent),
        k = [S.uF.QUEST_BAR_V2, S.uF.QUEST_BAR].includes(e.questContent),
        U = (0, R.wW)(),
        F = (0, M.wr)(e.quest),
        G = !0 === e.showShareLink && (0, P.E0)(e.quest.config),
        {
            handleComplete: Q,
            handleProgress: V,
            handleResetDismissibilityClick: H,
            handleResetStatusClick: B,
            handleOverridePreviewClick: K,
        } = (0, N.j$)(e.quest.id),
        Z = (0, N.do)({
            quest: e.quest,
            content: e.questContent,
            position: e.questContentPosition,
            ctaContent: v.Cy.CONTEXT_MENU_OPEN_GAME_LINK,
            sourceQuestContent: e.sourceQuestContent,
        }),
        W = (0, D.Lk)({
            isShareable: G,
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
    function X(e) {
        return (0, r.P0)({ text: new p.A(e, e.status).message, variant: "critical" });
    }
    function Y() {
        return (0, m.CV)(e.quest.id).catch(X);
    }
    let J = (0, N.Ns)(e.quest),
        z = s.useMemo(
            () =>
                (0, i.jsx)(u.sL, {
                    id: "delivery",
                    label: j.intl.string(j.t.UW1Eqt),
                    checked: t?.id === e.quest.id,
                    action: () => K(S.uF.QUEST_BAR_V2),
                }),
            [K, e.quest.id, t?.id],
        ),
        $ = s.useMemo(
            () =>
                (0, i.jsx)(u.sL, {
                    id: "activity-panel",
                    label: j.intl.string(j.t.WkhwPC),
                    checked: n?.id === e.quest.id,
                    action: () => K(S.uF.ACTIVITY_PANEL),
                }),
            [K, e.quest.id, n?.id],
        ),
        ee = s.useMemo(
            () =>
                (0, i.jsx)(u.sL, {
                    id: "channel-call-header",
                    label: j.intl.string(j.t.bg0AOx),
                    checked: _?.id === e.quest.id,
                    action: () => K(S.uF.QUEST_LIVE_STREAM),
                }),
            [K, e.quest.id, _?.id],
        ),
        et = s.useMemo(
            () =>
                (0, i.jsx)(u.sL, {
                    id: "members-list",
                    label: j.intl.string(j.t.smWHul),
                    checked: I?.id === e.quest.id,
                    action: () => K(S.uF.MEMBERS_LIST),
                }),
            [K, e.quest.id, I?.id],
        ),
        en = s.useCallback(() => {
            (0, A.pX)(b.BVt.QUEST_PREVIEW_TOOL_2(e.quest.id));
        }, [e.quest.id]),
        ei = e.shouldShowDisclosure && e.quest.id !== O.Fw;
    return (0, i.jsxs)(a.W, {
        "data-menu-migrated": !0,
        variant: "fixed",
        onSelect: function () {
            null != e.onSelect ? e.onSelect() : (0, C.Z_)();
        },
        navId: "quests-entry",
        "aria-label": j.intl.string(j.t.ogxXGq),
        onClose: e?.onClose ?? w.tE,
        children: [
            (0, i.jsxs)(
                u.rX,
                {
                    children: [
                        (0, i.jsx)(u.Dr, {
                            id: "play-game",
                            label: F,
                            action: Z,
                            icon: c.LinkExternalMediumIcon,
                            leadingAccessory: { type: "icon", icon: c.LinkExternalMediumIcon },
                        }),
                        G &&
                            (0, i.jsx)(u.Dr, {
                                id: "share-link",
                                label: j.intl.string(j.t.RDE0Sc),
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
                u.rX,
                {
                    children: [
                        !e.hideLearnMore &&
                            (0, i.jsx)(u.Dr, {
                                id: "learn-more",
                                label: j.intl.string(j.t["Ws2Bl+"]),
                                action: function () {
                                    ((0, f.r)({
                                        type: g.F.CLICK_INTERNAL,
                                        adCreativeType: o.p.QUEST,
                                        adCreativeId: e.quest.id,
                                        questContentCTA: v.Cy.CONTEXT_MENU_LEARN_MORE,
                                        surfaceId: e.questContent,
                                        sourceQuestContent: e.sourceQuestContent,
                                        impressionId: U(),
                                        questContentPosition: e.questContentPosition,
                                    }),
                                        (0, L.mA)({ fromContent: e.questContent, questId: e.quest.id }));
                                },
                                icon: E.QuestsIcon,
                                leadingAccessory: { type: "icon", icon: E.QuestsIcon },
                            }),
                        ei &&
                            (0, i.jsx)(u.Dr, {
                                id: "display-disclosure",
                                label: j.intl.string(j.t.GcsZKJ),
                                action: function () {
                                    (0, L.Zc)(
                                        { type: o.p.QUEST, quest: e.quest },
                                        {
                                            content: e.questContent,
                                            position: e.questContentPosition,
                                            ctaContent: v.Cy.CONTEXT_MENU_OPEN_DISCLOSURE,
                                            impressionId: U(),
                                            sourceQuestContent: e.sourceQuestContent,
                                        },
                                        e.returnRef,
                                    );
                                },
                            }),
                        y &&
                            (0, i.jsx)(u.Dr, {
                                id: "hide-entrypoint",
                                label: j.intl.string(j.t.NN79E9),
                                action: function () {
                                    ((0, f.r)({
                                        type: g.F.CLICK_INTERNAL,
                                        adCreativeType: o.p.QUEST,
                                        adCreativeId: e.quest.id,
                                        questContentCTA: v.Cy.CONTEXT_MENU_HIDE_CONTENT,
                                        surfaceId: e.questContent,
                                        sourceQuestContent: e.sourceQuestContent,
                                        impressionId: U(),
                                        questContentPosition: e.questContentPosition,
                                    }),
                                        (0, q.vy)(e.questContent) &&
                                            ((0, m.g5)(e.quest.id, e.questContent), k && (0, L.z6)(e.quest)));
                                },
                                subtext: j.intl.string(j.t.RK9gxo),
                            }),
                    ],
                },
                "minor-actions",
            ),
            e.quest.preview &&
                (0, i.jsxs)(
                    u.rX,
                    {
                        label: j.intl.string(j.t["Ape+mm"]),
                        children: [
                            (0, i.jsx)(u.Dr, { id: "dismiss", label: j.intl.string(j.t.JF6W66), action: H }),
                            (0, i.jsx)(u.Dr, {
                                id: "enrollment",
                                label: j.intl.string(j.t.taqkwK),
                                action: function () {
                                    (B(), Y());
                                },
                            }),
                            (0, i.jsx)(u.Dr, {
                                id: "progress",
                                label: j.intl.string(j.t.cKSLr4),
                                action: function () {
                                    V(0.9 * Math.random() + 0.03);
                                },
                            }),
                            (0, i.jsx)(u.Dr, { id: "complete", label: j.intl.string(j.t.jQEfRT), action: Q }),
                            (0, x.g5)(e.quest) &&
                                (0, i.jsxs)(u.Dr, {
                                    id: "console",
                                    label: j.intl.string(j.t.YNxR98),
                                    children: [
                                        (0, i.jsx)(u.Dr, {
                                            disabled: !0,
                                            id: "status",
                                            label: j.intl.string((0, x.YL)(e.quest) ? j.t["+cobPu"] : j.t["pSn/VW"]),
                                        }),
                                        (0, i.jsx)(u.Dr, {
                                            id: "start",
                                            label: j.intl.string(j.t["vbpZ+M"]),
                                            action: function () {
                                                return (0, m.vD)(e.quest.id, !0).catch(X);
                                            },
                                        }),
                                        (0, i.jsx)(u.Dr, { id: "stop", label: j.intl.string(j.t.fhamSZ), action: Y }),
                                    ],
                                }),
                            (0, i.jsx)(u.Dr, {
                                id: "copy-quest-id",
                                label: j.intl.string(j.t.oisrFi),
                                action: () => {
                                    (0, T.C)(e.quest.id);
                                },
                            }),
                            (0, i.jsx)(u.Dr, { id: "preview", label: j.intl.string(j.t.tx5Ax5), action: en }),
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
                    quest: u,
                    questContent: a,
                    questContentPosition: c,
                    sourceQuestContent: d,
                    ...E
                } = e,
                C = (0, R.wW)(),
                p = s.useRef(null),
                A = s.useCallback(() => {
                    ((0, f.r)({
                        type: g.F.CLICK_INTERNAL,
                        adCreativeType: o.p.QUEST,
                        adCreativeId: u.id,
                        questContentCTA: v.Cy.OPEN_CONTEXT_MENU,
                        surfaceId: a,
                        sourceQuestContent: d,
                        impressionId: C(),
                        questContentPosition: c,
                    }),
                        null != n && n());
                }, [n, u.id, a, c, d, C]);
            return (0, i.jsx)(_.Y, {
                targetElementRef: p,
                onRequestOpen: A,
                onRequestClose: l,
                renderPopout: (e) => {
                    let { closePopout: t } = e;
                    return r
                        ? (0, i.jsx)(I.A, {
                              children: (0, i.jsx)(y, {
                                  ...E,
                                  quest: u,
                                  questContent: a,
                                  questContentPosition: c,
                                  onClose: t,
                                  sourceQuestContent: d,
                              }),
                          })
                        : (0, i.jsx)(y, {
                              ...E,
                              quest: u,
                              questContent: a,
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
