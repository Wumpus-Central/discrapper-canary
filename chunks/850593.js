i.d(t, { default: () => B });
var n = i(477900),
    s = i(582128),
    a = i(506988),
    l = i(859799),
    r = i(581405),
    d = i(503698),
    o = i.n(d),
    c = i(323889),
    u = i(663417),
    m = i(683071),
    h = i(975807),
    x = i(438457),
    N = i(144779),
    g = i(90084),
    j = i(449010),
    v = i(590202),
    C = i(971649),
    f = i(108811),
    p = i(630037),
    I = i(855986),
    E = i(834730),
    A = i(664343),
    _ = i(573435),
    L = i(554783),
    T = i(145497),
    b = i(42780),
    y = i(287809),
    k = i(486020),
    O = i(537975);
let R = (0, i(945810).mj)({
    name: "2026-12-quest-join-server-banner",
    kind: "user",
    defaultConfig: { showBanner: !1 },
    variations: { 0: { showBanner: !1 }, 1: { showBanner: !0 } },
});
var M = i(146587),
    S = i(66980);
function F(e) {
    return (0, n.jsx)(E.E, { tag: "span", variant: "body-xs/medium", color: "text-default", children: e });
}
function q(e) {
    let { guild: t, isJoined: i, hasNotice: s = !1 } = e,
        a = (0, I.bG)([y.default], () => y.default.getCurrentUser()),
        { showBanner: l } = R.useConfig({ location: "quest_achievement_in_platform_modal" }),
        r = (0, k.V0)(t.icon) ? t.icon : k.Ay.getGuildIconURL({ id: t.id, icon: t.icon, size: 64 });
    return (0, n.jsxs)("div", {
        className: o()(S.E8, { [S.lM]: i, [S.K1]: s }),
        children: [
            !l &&
                null != t.icon &&
                (0, n.jsxs)("div", {
                    className: S.mh,
                    "aria-hidden": "true",
                    children: [
                        (0, n.jsx)("div", { className: S.XV }),
                        (0, n.jsx)("img", { className: S.ZO, src: r ?? void 0, alt: "" }),
                    ],
                }),
            l && (0, n.jsx)(b.J$, { profile: t, className: S.vK }),
            (0, n.jsxs)("div", {
                className: S.XO,
                style: { paddingTop: l ? 59 : void 0 },
                children: [
                    (0, n.jsx)(_.Ay, {
                        mask: _.hW.CLAN_ICON,
                        width: 42,
                        height: 42,
                        children: (0, n.jsx)("div", {
                            className: S.$f,
                            "aria-hidden": "true",
                            children: (0, n.jsx)("div", {
                                style: { width: 40, height: 40 },
                                children: (0, n.jsx)(T.j, {
                                    guildId: t.id,
                                    guildName: t.name,
                                    guildIcon: t.icon,
                                    iconSize: 64,
                                    className: S.OV,
                                }),
                            }),
                        }),
                    }),
                    (0, n.jsxs)("div", {
                        className: S.D_,
                        children: [
                            (0, n.jsx)(E.E, {
                                tag: "span",
                                variant: "heading-sm/medium",
                                color: "text-default",
                                lineClamp: 1,
                                children: t.name,
                            }),
                            (0, n.jsx)(L.A, { guild: (0, O.b9)(t), tooltipColor: A.oM.PRIMARY, size: 16 }),
                        ],
                    }),
                    null != t.description && t.description.trim().length > 0
                        ? (0, n.jsx)(E.E, {
                              variant: "body-xs/normal",
                              color: "text-subtle",
                              lineClamp: 3,
                              children: t.description,
                          })
                        : null,
                    (0, n.jsx)("div", {
                        className: S.qr,
                        "aria-live": "polite",
                        "aria-atomic": "true",
                        children: i
                            ? (0, n.jsxs)("div", {
                                  className: S.xU,
                                  children: [
                                      (0, n.jsxs)("div", {
                                          className: S.tO,
                                          "aria-hidden": "true",
                                          children: [
                                              (0, n.jsx)(_.Ay, {
                                                  mask: _.hW.CLAN_ICON,
                                                  width: 22,
                                                  height: 22,
                                                  children: (0, n.jsx)("div", {
                                                      className: S.$f,
                                                      children: (0, n.jsx)("div", {
                                                          style: { width: 20, height: 20 },
                                                          children: (0, n.jsx)(T.j, {
                                                              guildId: t.id,
                                                              guildName: t.name,
                                                              guildIcon: t.icon,
                                                              iconSize: 32,
                                                              className: S.OV,
                                                          }),
                                                      }),
                                                  }),
                                              }),
                                              null != a &&
                                                  (0, n.jsx)("img", {
                                                      className: S.Wn,
                                                      src: a.getAvatarURL(void 0, 20),
                                                      alt: "",
                                                  }),
                                          ],
                                      }),
                                      (0, n.jsx)(E.E, {
                                          variant: "body-xs/semibold",
                                          color: "text-feedback-positive",
                                          children: M.intl.string(M.t.IlqtL9),
                                      }),
                                  ],
                              })
                            : (0, n.jsxs)("div", {
                                  className: S.tQ,
                                  children: [
                                      (0, n.jsxs)("div", {
                                          className: S.U9,
                                          children: [
                                              (0, n.jsx)("span", { className: S.RS, "aria-hidden": "true" }),
                                              (0, n.jsx)(E.E, {
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  children: M.intl.format(M.t["4q108g"], {
                                                      count: t.onlineCount ?? 0,
                                                      countHook: F,
                                                  }),
                                              }),
                                          ],
                                      }),
                                      (0, n.jsxs)("div", {
                                          className: S.U9,
                                          children: [
                                              (0, n.jsx)("span", { className: S.kq, "aria-hidden": "true" }),
                                              (0, n.jsx)(E.E, {
                                                  variant: "body-xs/normal",
                                                  color: "text-muted",
                                                  children: M.intl.format(M.t["1DuiGd"], {
                                                      count: t.memberCount ?? 0,
                                                      countHook: F,
                                                  }),
                                              }),
                                          ],
                                      }),
                                  ],
                              }),
                    }),
                ],
            }),
        ],
    });
}
var w = i(79493);
function V(e) {
    let { quest: t, sourceQuestContent: i, onClose: l } = e,
        r = t.config.taskConfigV2.tasks.ACHIEVEMENT_IN_PLATFORM,
        d = r?.entityIds[0],
        [I, E] = s.useState(!1),
        [A, _] = s.useState(null),
        L = s.useRef(!1),
        T = (0, C.wW)(),
        b = t.userStatus?.completedAt != null,
        y = (0, p.D)({
            quest: t,
            questContent: a.uF.ACHIEVEMENT_IN_PLATFORM_MODAL,
            sourceQuestContent: i,
            shouldRedirectToQuestHome: !1,
            onCloseModal: l,
        }),
        { guildProfile: k, fetchGuildProfile: O } = (0, g.u)(d);
    function R(e) {
        (0, x.r)({
            type: N.F.CLICK_INTERNAL,
            adCreativeType: c.p.QUEST,
            adCreativeId: t.id,
            questContentCTA: e,
            surfaceId: a.uF.ACHIEVEMENT_IN_PLATFORM_MODAL,
            sourceQuestContent: i,
            impressionId: T(),
        });
    }
    s.useEffect(() => {
        O();
    }, [O]);
    let S = (0, n.jsx)(f.A, {
        heading: M.intl.string(M.t.bnuYkB),
        subtitle: M.intl.format(M.t.VzNFbl, { serverName: t.config.messages.gameTitle }),
        ctaButton: b
            ? { text: M.intl.string(t.userStatus?.claimedAt != null ? M.t.vTgCWx : M.t.cfY4PE), onClick: y }
            : {
                  text: M.intl.string(M.t.bnuYkB),
                  onClick: () => {
                      null != r && (R(v.Cy.JOIN_SERVER), (0, h.A)(r.deepLink), l());
                  },
              },
        secondaryCtaButton: b
            ? void 0
            : {
                  text: M.intl.string(M.t.NO0i5i),
                  loading: I,
                  icon: u.RefreshIcon,
                  onClick: async function () {
                      if (!L.current) {
                          ((L.current = !0), E(!0), _(null), R(v.Cy.DEFIBRILLATOR_IN_PLATFORM_STATUS));
                          try {
                              let e = await (0, j.dF)(t.id);
                              null == e.completedAt && _(M.intl.string(M.t["5L6gL3"]));
                          } catch (e) {
                              _(
                                  M.intl.string(
                                      e instanceof Error && "status" in e && 429 === e.status ? M.t.pIsD81 : M.t.PNVeh1,
                                  ),
                              );
                          } finally {
                              ((L.current = !1), E(!1));
                          }
                      }
                  },
              },
        children: (0, n.jsxs)(n.Fragment, {
            children: [
                (0, n.jsx)("div", {
                    className: o()(w.Qs, { [w.bq]: b, [w.qZ]: null != A && !b }),
                    children: null != k && (0, n.jsx)(q, { guild: k, isJoined: b }),
                }),
                null == A || b
                    ? null
                    : (0, n.jsx)("div", {
                          className: w.lm,
                          children: (0, n.jsx)(m.w, { role: "status", type: "info", message: A }),
                      }),
            ],
        }),
    });
    return (0, n.jsx)("div", { className: w.nd, children: S });
}
var U = i(577090);
let B = function (e) {
    let { initialQuest: t, sourceQuestContent: i, transitionState: s, onClose: d } = e,
        o = (0, l.C5)(t.id) ?? t;
    return (0, n.jsx)(r.A, {
        quest: o,
        questContent: a.uF.ACHIEVEMENT_IN_PLATFORM_MODAL,
        sourceQuestContent: i,
        ariaLabel: M.intl.string(M.t.bnuYkB),
        transitionState: s,
        onClose: d,
        isContentLoading: !1,
        contentHasError: !1,
        leftContent: (0, n.jsx)(V, { quest: o, sourceQuestContent: i, onClose: d }),
        location: U.rE.QUEST_INSTRUCTIONS,
    });
};
