n.d(e, { default: () => k });
var i = n(477900),
    r = n(582128),
    l = n(506988),
    o = n(859799),
    s = n(581405),
    a = n(323889),
    C = n(412703),
    E = n(928264),
    u = n(141628),
    I = n(975807),
    d = n(438457),
    A = n(144779),
    _ = n(793574),
    c = n(409626),
    T = n(692969),
    N = n(889558),
    M = n(590202),
    h = n(971649),
    p = n(792620),
    L = n(108811),
    f = n(284846),
    g = n(976019),
    G = n(577090),
    m = n(792996),
    O = n(189955);
function S(t) {
    let { quest: e, sourceQuestContent: n } = t,
        { hasAlreadyLinked: o, canStartAuthorization: s, startAuthorization: S, fetched: k } = (0, f.U)(e),
        q = (0, h.wW)(),
        U = (0, p.xc)(e),
        v = (0, T.A)({
            applicationId: U,
            location: G.rE.QUEST_INSTRUCTIONS,
            source: c.GameProfileSources.QuestInGameModal,
        }),
        [y, H] = r.useState(null),
        D = k && !o && s,
        b = D ? y : G.qh.IN_GAME,
        x = k && (null != b || o),
        B = m.intl.string(!0 === o ? m.t["2+opCy"] : m.t.dp0CUb),
        Q = (function () {
            if (!0 !== o) return m.intl.string(m.t.Z1T4zl);
            let t = e.config.messages.gameTitle;
            return null != v
                ? m.intl.format(m.t.X8hBDz, { gameTitle: t, onClickGameTitle: v })
                : m.intl.format(m.t.u3mdpP, { gameTitle: t });
        })(),
        W = {
            label: m.intl.string(m.t.okJIPY),
            placeholder: m.intl.string(m.t.okJIPY),
            options: [
                {
                    id: G.qh.IN_GAME,
                    value: G.qh.IN_GAME,
                    label: m.intl.string(m.t["4PWzD7"]),
                    leading: u.ExperimentalGameControllerLinkIcon,
                },
                { id: G.qh.WEB, value: G.qh.WEB, label: m.intl.string(m.t.CM8LUl), leading: E.BrowserLinkIcon },
            ],
            value: y,
            onSelectionChange: (t) => {
                if (t !== G.qh.IN_GAME && t !== G.qh.WEB) return void H(null);
                H(t);
                let i = t === G.qh.IN_GAME ? M.Cy.SELECT_IN_GAME_AUTH_METHOD : M.Cy.SELECT_WEB_AUTH_METHOD;
                (0, d.r)({
                    type: A.F.CLICK_INTERNAL,
                    adCreativeType: a.p.QUEST,
                    adCreativeId: e.id,
                    questContentCTA: i,
                    surfaceId: l.uF.ACHIEVEMENT_IN_GAME_MODAL,
                    sourceQuestContent: n,
                    impressionId: q(),
                });
            },
        };
    return (0, i.jsx)(L.A, {
        heading: B,
        subtitle: Q,
        methodSelect: D ? [W] : void 0,
        ctaButton: (function () {
            if (!k || !0 === o || null == b) return;
            if (b === G.qh.WEB)
                return {
                    text: m.intl.string(m.t.T0zC77),
                    onClick: () => {
                        ((0, d.r)({
                            type: A.F.CLICK_INTERNAL,
                            adCreativeType: a.p.QUEST,
                            adCreativeId: e.id,
                            questContentCTA: M.Cy.START_WEB_AUTHORIZATION,
                            surfaceId: l.uF.ACHIEVEMENT_IN_GAME_MODAL,
                            sourceQuestContent: n,
                            impressionId: q(),
                        }),
                            S({ analyticsLocations: [_.A.QUEST_IN_GAME_MODAL_CONNECT] }));
                    },
                };
            let t = e.config.taskConfigV2.tasks[C.n.ACHIEVEMENT_IN_GAME];
            if (null == t) return;
            let i = t.accountLinkInstructions;
            return {
                text: m.intl.string(m.t.KgYvrZ),
                onClick: () =>
                    (0, N.h)({
                        href: i,
                        onConfirm: () => {
                            ((0, d.r)({
                                type: A.F.CLICK_INTERNAL,
                                adCreativeType: a.p.QUEST,
                                adCreativeId: e.id,
                                questContentCTA: M.Cy.OPEN_ACCOUNT_LINK_INSTRUCTIONS,
                                surfaceId: l.uF.ACHIEVEMENT_IN_GAME_MODAL,
                                sourceQuestContent: n,
                                impressionId: q(),
                            }),
                                (0, I.A)(i));
                        },
                    }),
            };
        })(),
        children:
            !0 === x &&
            (0, i.jsx)("div", {
                className: O.X,
                children: (0, i.jsx)(g.A, {
                    quest: e,
                    hasAlreadyLinked: o,
                    onClickGameTitle: v,
                    selectedAuthMethod: b,
                }),
            }),
    });
}
let k = function (t) {
    let { initialQuest: e, sourceQuestContent: n, transitionState: r, onClose: a } = t,
        C = (0, o.C5)(e.id) ?? e;
    return (0, i.jsx)(s.A, {
        quest: C,
        questContent: l.uF.ACHIEVEMENT_IN_GAME_MODAL,
        sourceQuestContent: n,
        ariaLabel: m.intl.string(m.t.dp0CUb),
        transitionState: r,
        onClose: a,
        isContentLoading: !1,
        contentHasError: !1,
        leftContent: (0, i.jsx)(S, { quest: C, sourceQuestContent: n }),
        location: G.rE.INGAME_CONNECTION_MODAL,
    });
};
