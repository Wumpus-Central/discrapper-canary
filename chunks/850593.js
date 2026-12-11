n.d(t, { default: () => U });
var i = n(477900),
    s = n(582128),
    l = n(506988),
    a = n(859799),
    r = n(581405),
    d = n(503698),
    o = n.n(d),
    c = n(323889),
    u = n(663417),
    m = n(683071),
    x = n(975807),
    h = n(438457),
    g = n(144779),
    N = n(449010);
let j = (0, n(945810).mj)({
    name: "2026-12-quest-join-server-banner",
    kind: "user",
    defaultConfig: { showBanner: !1 },
    variations: { 0: { showBanner: !1 }, 1: { showBanner: !0 } },
});
var v = n(590202),
    f = n(971649),
    C = n(108811),
    E = n(630037),
    p = n(855986),
    I = n(834730),
    A = n(714991),
    _ = n(90084),
    b = n(145497),
    T = n(42780),
    L = n(287809),
    k = n(486020),
    R = n(537975),
    y = n(146587),
    O = n(66980);
function S(e) {
    return (0, i.jsx)(I.E, { tag: "span", variant: "body-xs/semibold", color: "text-default", children: e });
}
function M(e) {
    let { guildId: t, isJoined: n, showBanner: l, hasNotice: a = !1 } = e,
        { guildProfile: r, fetchGuildProfile: d } = (0, _.u)(t),
        c = (0, p.bG)([L.default], () => L.default.getCurrentUser());
    if (
        (s.useEffect(() => {
            d();
        }, [d]),
        null == r)
    )
        return null;
    let u = (0, k.V0)(r.icon) ? r.icon : k.Ay.getGuildIconURL({ id: r.id, icon: r.icon, size: 64 });
    return (0, i.jsxs)("div", {
        className: o()(O.E8, { [O.lM]: n, [O.K1]: a }),
        children: [
            !l &&
                null != r.icon &&
                (0, i.jsxs)("div", {
                    className: O.mh,
                    "aria-hidden": "true",
                    children: [
                        (0, i.jsx)("div", { className: O.XV }),
                        (0, i.jsx)("img", { className: O.ZO, src: u ?? void 0, alt: "" }),
                    ],
                }),
            l && (0, i.jsx)(T.J$, { profile: r, className: O.vK }),
            (0, i.jsxs)("div", {
                className: O.XO,
                children: [
                    (0, i.jsx)("div", {
                        className: O.$f,
                        "aria-hidden": "true",
                        children: (0, i.jsx)(b.j, {
                            guildId: r.id,
                            guildName: r.name,
                            guildIcon: r.icon,
                            iconSize: 40,
                        }),
                    }),
                    (0, i.jsxs)("div", {
                        className: O.D_,
                        children: [
                            (0, i.jsx)(I.E, {
                                tag: "span",
                                variant: "heading-md/semibold",
                                color: "text-default",
                                lineClamp: 1,
                                children: r.name,
                            }),
                            (0, i.jsx)(A.A, { guild: (0, R.b9)(r), size: 16 }),
                        ],
                    }),
                    null != r.description && r.description.trim().length > 0
                        ? (0, i.jsx)(I.E, {
                              variant: "body-xs/medium",
                              color: "text-subtle",
                              lineClamp: 3,
                              children: r.description,
                          })
                        : null,
                    (0, i.jsx)("div", {
                        className: O.qr,
                        "aria-live": "polite",
                        "aria-atomic": "true",
                        children: n
                            ? (0, i.jsxs)("div", {
                                  className: O.xU,
                                  children: [
                                      (0, i.jsxs)("div", {
                                          className: O.tO,
                                          "aria-hidden": "true",
                                          children: [
                                              (0, i.jsx)("div", {
                                                  className: O.J2,
                                                  children: (0, i.jsx)(b.j, {
                                                      guildId: r.id,
                                                      guildName: r.name,
                                                      guildIcon: r.icon,
                                                      iconSize: 20,
                                                  }),
                                              }),
                                              null != c &&
                                                  (0, i.jsx)("img", {
                                                      className: O.Wn,
                                                      src: c.getAvatarURL(void 0, 20),
                                                      alt: "",
                                                  }),
                                          ],
                                      }),
                                      (0, i.jsx)(I.E, {
                                          variant: "body-xs/semibold",
                                          color: "text-feedback-positive",
                                          children: y.intl.string(y.t.IlqtL9),
                                      }),
                                  ],
                              })
                            : (0, i.jsxs)("div", {
                                  className: O.tQ,
                                  children: [
                                      (0, i.jsxs)("div", {
                                          className: O.U9,
                                          children: [
                                              (0, i.jsx)("span", { className: O.RS, "aria-hidden": "true" }),
                                              (0, i.jsx)(I.E, {
                                                  variant: "body-xs/medium",
                                                  color: "text-muted",
                                                  children: y.intl.format(y.t["4q108g"], {
                                                      count: r.onlineCount ?? 0,
                                                      countHook: S,
                                                  }),
                                              }),
                                          ],
                                      }),
                                      (0, i.jsxs)("div", {
                                          className: O.U9,
                                          children: [
                                              (0, i.jsx)("span", { className: O.kq, "aria-hidden": "true" }),
                                              (0, i.jsx)(I.E, {
                                                  variant: "body-xs/medium",
                                                  color: "text-muted",
                                                  children: y.intl.format(y.t["1DuiGd"], {
                                                      count: r.memberCount ?? 0,
                                                      countHook: S,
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
var F = n(79493);
function q(e) {
    let { quest: t, sourceQuestContent: n, onClose: a } = e,
        r = t.config.taskConfigV2.tasks.ACHIEVEMENT_IN_PLATFORM,
        d = r?.entityIds[0],
        { showBanner: p } = j.useConfig({ location: "quest_achievement_in_platform_modal" }),
        [I, A] = s.useState(!1),
        [_, b] = s.useState(null),
        T = s.useRef(!1),
        L = (0, f.wW)(),
        k = t.userStatus?.completedAt != null,
        R = (0, E.D)({
            quest: t,
            questContent: l.uF.ACHIEVEMENT_IN_PLATFORM_MODAL,
            sourceQuestContent: n,
            shouldRedirectToQuestHome: !1,
            onCloseModal: a,
        });
    function O(e) {
        (0, h.r)({
            type: g.F.CLICK_INTERNAL,
            adCreativeType: c.p.QUEST,
            adCreativeId: t.id,
            questContentCTA: e,
            surfaceId: l.uF.ACHIEVEMENT_IN_PLATFORM_MODAL,
            sourceQuestContent: n,
            impressionId: L(),
        });
    }
    let S = (0, i.jsx)(C.A, {
        heading: y.intl.string(y.t.bnuYkB),
        subtitle: y.intl.format(y.t.VzNFbl, { serverName: t.config.messages.gameTitle }),
        ctaButton: k
            ? { text: y.intl.string(t.userStatus?.claimedAt != null ? y.t.vTgCWx : y.t.cfY4PE), onClick: R }
            : {
                  text: y.intl.string(y.t.bnuYkB),
                  onClick: () => {
                      null != r && (O(v.Cy.JOIN_SERVER), (0, x.A)(r.deepLink));
                  },
              },
        secondaryCtaButton: k
            ? void 0
            : {
                  text: y.intl.string(y.t.NO0i5i),
                  loading: I,
                  icon: u.RefreshIcon,
                  onClick: async function () {
                      if (!T.current) {
                          ((T.current = !0), A(!0), b(null), O(v.Cy.DEFIBRILLATOR_IN_PLATFORM_STATUS));
                          try {
                              let e = await (0, N.dF)(t.id);
                              null == e.completedAt && b(y.intl.string(y.t["5L6gL3"]));
                          } catch (e) {
                              b(
                                  y.intl.string(
                                      e instanceof Error && "status" in e && 429 === e.status ? y.t.pIsD81 : y.t.PNVeh1,
                                  ),
                              );
                          } finally {
                              ((T.current = !1), A(!1));
                          }
                      }
                  },
              },
        children: (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)("div", {
                    className: o()(F.Qs, { [F.bq]: k, [F.qZ]: null != _ && !k }),
                    children: (0, i.jsx)(M, { guildId: d, isJoined: k, showBanner: p }),
                }),
                null == _ || k
                    ? null
                    : (0, i.jsx)("div", {
                          className: F.lm,
                          children: (0, i.jsx)(m.w, { role: "status", type: "info", message: _ }),
                      }),
            ],
        }),
    });
    return (0, i.jsx)("div", { className: F.nd, children: S });
}
var B = n(577090);
let U = function (e) {
    let { initialQuest: t, sourceQuestContent: n, transitionState: s, onClose: d } = e,
        o = (0, a.C5)(t.id) ?? t;
    return (0, i.jsx)(r.A, {
        quest: o,
        questContent: l.uF.ACHIEVEMENT_IN_PLATFORM_MODAL,
        sourceQuestContent: n,
        ariaLabel: y.intl.string(y.t.bnuYkB),
        transitionState: s,
        onClose: d,
        isContentLoading: !1,
        contentHasError: !1,
        leftContent: (0, i.jsx)(q, { quest: o, sourceQuestContent: n, onClose: d }),
        location: B.rE.QUEST_INSTRUCTIONS,
    });
};
