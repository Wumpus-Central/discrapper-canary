n(321073);
var l = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    i = n(435558),
    E = n.n(i),
    u = n(536637),
    o = n.n(u),
    c = n(317097),
    _ = n(834730),
    d = n(939249),
    A = n(565645),
    g = n(429913),
    I = n(730906),
    T = n(376310),
    N = n(734057),
    G = n(317525),
    O = n(287809),
    S = n(147036),
    m = n(403362),
    D = n(240248),
    R = n(427262),
    h = n(898472),
    L = n(652215),
    C = n(146587),
    M = n(165259);
let U = { [L.RWi.CREATE]: M.typeCreate, [L.RWi.UPDATE]: M.typeUpdate, [L.RWi.DELETE]: M.typeDelete };
function f(e) {
    let { applicationId: t } = e,
        n = (0, g.h)(t);
    return (0, l.jsx)("strong", { children: n?.name ?? t });
}
function x(e) {
    let { emojiId: t } = e,
        n = (0, I.A)({ emojiId: t })?.trim();
    return (0, l.jsx)(A.A, { emojiId: t, alt: (0, D.uJ)(n) ? C.intl.string(C.t["1LJjZD"]) : n });
}
function p(e, t) {
    return (0, l.jsx)("div", { className: M.colorHook, style: { backgroundColor: t } }, e);
}
class k extends r.PureComponent {
    render() {
        let { actionType: e, targetType: t, action: n, themeOverride: r } = this.props,
            a = null != r ? M[`themeOverride${(0, D.$G)(r)}`] : null,
            i = s()(
                M.icon,
                U[e],
                n === L.F_X.MESSAGE_DELETE
                    ? M.targetMessage
                    : n === L.F_X.AUTO_MODERATION_BLOCK_MESSAGE ||
                        n === L.F_X.AUTO_MODERATION_FLAG_TO_CHANNEL ||
                        n === L.F_X.AUTO_MODERATION_USER_COMMUNICATION_DISABLED ||
                        n === L.F_X.AUTO_MODERATION_QUARANTINE_USER
                      ? M.autoModerationBlockMessage
                      : {
                            [L.GaG.ALL]: M.targetAll,
                            [L.GaG.GUILD]: M.targetGuild,
                            [L.GaG.CHANNEL]: M.targetChannel,
                            [L.GaG.CHANNEL_OVERWRITE]: M.targetChannel,
                            [L.GaG.USER]: M.targetMember,
                            [L.GaG.ROLE]: M.targetRole,
                            [L.GaG.ONBOARDING_PROMPT]: M.targetOnboarding,
                            [L.GaG.GUILD_ONBOARDING]: M.targetOnboarding,
                            [L.GaG.HOME_SETTINGS]: M.targetOnboarding,
                            [L.GaG.INTEGRATION]: M.targetIntegration,
                            [L.GaG.INVITE]: M.targetInvite,
                            [L.GaG.WEBHOOK]: M.targetWebhook,
                            [L.GaG.EMOJI]: M.targetEmoji,
                            [L.GaG.STICKER]: M.targetSticker,
                            [L.GaG.STAGE_INSTANCE]: M.targetStageInstance,
                            [L.GaG.GUILD_SCHEDULED_EVENT]: M.targetGuildScheduledEvent,
                            [L.GaG.GUILD_SCHEDULED_EVENT_EXCEPTION]: M.targetGuildScheduledEvent,
                            [L.GaG.THREAD]: M.thread,
                            [L.GaG.APPLICATION_COMMAND]: M.applicationCommand,
                            [L.GaG.AUTO_MODERATION_RULE]: M.autoModerationRule,
                            [L.GaG.GUILD_HOME]: M.targetGuildHome,
                            [L.GaG.GUILD_SOUNDBOARD]: M.targetGuildSoundboard,
                            [L.GaG.VOICE_CHANNEL_STATUS]: M.targetChannel,
                            [L.GaG.GUILD_MEMBER_VERIFICATION]: M.targetMember,
                            [L.GaG.GUILD_PROFILE]: M.targetGuild,
                        }[t],
                a,
            );
        return (0, l.jsx)("div", { className: i });
    }
}
n.d(
    t,
    {},
    {
        H: k,
        r: function (e) {
            let { log: t, guild: n, onContentClick: a, className: i } = e,
                u = r.useCallback(
                    (e) => {
                        if (null == t.changes) return null;
                        let u = 0,
                            A = t.changes
                                .flatMap((a) => {
                                    if (h.shouldNotRenderChangeDetail(t, a)) return null;
                                    let { oldValue: s, newValue: i } = (() => {
                                            if (
                                                (t.action === L.F_X.CHANNEL_UPDATE ||
                                                    t.action === L.F_X.CHANNEL_CREATE) &&
                                                a.key === L.gGk.TYPE
                                            )
                                                return {
                                                    oldValue: a.oldValue ?? (0, S.Jg)({ type: a.oldValue }),
                                                    newValue: a.newValue ?? (0, S.Jg)({ type: a.newValue }),
                                                };
                                            if (
                                                t.action === L.F_X.MEMBER_UPDATE &&
                                                a.key === L.gGk.COMMUNICATION_DISABLED_UNTIL
                                            ) {
                                                let e = o()(a.newValue);
                                                return {
                                                    oldValue: a.oldValue,
                                                    newValue: e.isValid() ? e.calendar() : a.newValue,
                                                };
                                            }
                                            return t.action === L.F_X.GUILD_UPDATE && a.key === L.gGk.OWNER_ID
                                                ? {
                                                      oldValue: R.Ay.getUserTag(a.oldValue, { mode: "username" }),
                                                      newValue: R.Ay.getUserTag(a.newValue, { mode: "username" }),
                                                  }
                                                : a;
                                        })(),
                                        d = (() => {
                                            if (
                                                t.action === L.F_X.MEMBER_ROLE_UPDATE ||
                                                (t.action === L.F_X.INVITE_CREATE && a.key === L.gGk.ROLE_IDS)
                                            )
                                                return (function (e) {
                                                    let { newValue: t } = e;
                                                    return Array.isArray(t)
                                                        ? t.map((e) =>
                                                              (0, l.jsx)(
                                                                  "div",
                                                                  { className: M.subListItem, children: e.name },
                                                                  e.id,
                                                              ),
                                                          )
                                                        : null;
                                                })(a);
                                            if (
                                                t.targetType === L.GaG.ROLE ||
                                                t.action === L.F_X.CHANNEL_OVERWRITE_CREATE ||
                                                t.action === L.F_X.CHANNEL_OVERWRITE_UPDATE
                                            )
                                                return (function (e, t) {
                                                    let { newValue: n } = e;
                                                    return Array.isArray(n)
                                                        ? n.map((e, n) =>
                                                              (0, l.jsx)(
                                                                  "div",
                                                                  {
                                                                      className: M.subListItem,
                                                                      children: h.getStringForPermission(e, t),
                                                                  },
                                                                  n,
                                                              ),
                                                          )
                                                        : null;
                                                })(a, t);
                                            if (
                                                (t.action === L.F_X.CHANNEL_UPDATE ||
                                                    t.action === L.F_X.THREAD_UPDATE) &&
                                                a.key === L.gGk.FLAGS
                                            )
                                                return (function (e) {
                                                    let { newValue: t, oldValue: n } = e,
                                                        r = [];
                                                    return (Array.isArray(n) &&
                                                        (r = r.concat(
                                                            n.map((e) =>
                                                                (0, l.jsx)(
                                                                    "div",
                                                                    {
                                                                        className: M.subListItem,
                                                                        children: h.getStringForRemovedChannelFlag(e),
                                                                    },
                                                                    e,
                                                                ),
                                                            ),
                                                        )),
                                                    Array.isArray(t) &&
                                                        (r = r.concat(
                                                            t.map((e) =>
                                                                (0, l.jsx)(
                                                                    "div",
                                                                    {
                                                                        className: M.subListItem,
                                                                        children: h.getStringForAddedChannelFlag(e),
                                                                    },
                                                                    e,
                                                                ),
                                                            ),
                                                        )),
                                                    r.length > 0)
                                                        ? r
                                                        : null;
                                                })(a);
                                            if (
                                                (t.action === L.F_X.ONBOARDING_PROMPT_UPDATE ||
                                                    t.action === L.F_X.ONBOARDING_PROMPT_CREATE) &&
                                                a.key === L.gGk.OPTIONS
                                            )
                                                return (function (e, t, n) {
                                                    let { newValue: r, oldValue: a } = e;
                                                    function s(e) {
                                                        let t = null != n ? G.A.getRole(n.id, e)?.name : void 0;
                                                        return null == t ? null : `@${t}`;
                                                    }
                                                    function i(e) {
                                                        let t = N.A.getChannel(e)?.name;
                                                        return null == t ? null : `#${t}`;
                                                    }
                                                    let u = E().keyBy(a ?? [], "id"),
                                                        o = E().keyBy(r ?? [], "id"),
                                                        c = E()
                                                            .difference(Object.keys(o), Object.keys(u))
                                                            .map((e) => o[e]),
                                                        d = E()
                                                            .difference(Object.keys(u), Object.keys(o))
                                                            .map((e) => u[e]),
                                                        A = E().intersection(Object.keys(o), Object.keys(u));
                                                    return (0, l.jsxs)(
                                                        "ul",
                                                        {
                                                            className: M.onboardingChangeLogContainer,
                                                            children: [
                                                                c.map((e) => {
                                                                    let {
                                                                            role_ids: n,
                                                                            channel_ids: r,
                                                                            title: a,
                                                                            id: E,
                                                                        } = e,
                                                                        u = (n ?? []).map(s).filter(m.Vq),
                                                                        o = (r ?? []).map(i).filter(m.Vq);
                                                                    return (0, l.jsxs)(
                                                                        "li",
                                                                        {
                                                                            children: [
                                                                                (0, l.jsxs)("div", {
                                                                                    className:
                                                                                        M.onboardingChangeLogItemTitle,
                                                                                    children: [
                                                                                        (0, l.jsx)(k, {
                                                                                            actionType: L.RWi.CREATE,
                                                                                            targetType: t.targetType,
                                                                                            action: t.action,
                                                                                        }),
                                                                                        (0, l.jsx)(_.E, {
                                                                                            variant: "body-md/normal",
                                                                                            children: C.intl.format(
                                                                                                C.t.CZ1tyo,
                                                                                                { title: a },
                                                                                            ),
                                                                                        }),
                                                                                    ],
                                                                                }),
                                                                                (0, l.jsxs)("div", {
                                                                                    className:
                                                                                        M.onboardingChangeLogItemChanges,
                                                                                    children: [
                                                                                        u.length > 0 &&
                                                                                            (0, l.jsx)(_.E, {
                                                                                                variant:
                                                                                                    "body-md/normal",
                                                                                                children: C.intl.format(
                                                                                                    C.t["gt/5z1"],
                                                                                                    {
                                                                                                        roles: u.join(
                                                                                                            ", ",
                                                                                                        ),
                                                                                                    },
                                                                                                ),
                                                                                            }),
                                                                                        o.length > 0 &&
                                                                                            (0, l.jsx)(_.E, {
                                                                                                variant:
                                                                                                    "body-md/normal",
                                                                                                children: C.intl.format(
                                                                                                    C.t["4q006W"],
                                                                                                    {
                                                                                                        channels:
                                                                                                            o.join(
                                                                                                                ", ",
                                                                                                            ),
                                                                                                    },
                                                                                                ),
                                                                                            }),
                                                                                    ],
                                                                                }),
                                                                            ],
                                                                        },
                                                                        E,
                                                                    );
                                                                }),
                                                                d.map((e) =>
                                                                    (0, l.jsx)(
                                                                        "li",
                                                                        {
                                                                            children: (0, l.jsxs)("div", {
                                                                                className:
                                                                                    M.onboardingChangeLogItemTitle,
                                                                                children: [
                                                                                    (0, l.jsx)(k, {
                                                                                        actionType: L.RWi.DELETE,
                                                                                        targetType: t.targetType,
                                                                                        action: t.action,
                                                                                    }),
                                                                                    (0, l.jsx)(_.E, {
                                                                                        variant: "body-md/normal",
                                                                                        children: C.intl.format(
                                                                                            C.t["m3dt+K"],
                                                                                            { title: e.title },
                                                                                        ),
                                                                                    }),
                                                                                ],
                                                                            }),
                                                                        },
                                                                        e.id,
                                                                    ),
                                                                ),
                                                                A.map((e) =>
                                                                    (function (e, n) {
                                                                        let { title: r, id: a } = n,
                                                                            u = e.role_ids.map(s).filter(m.Vq),
                                                                            o = e.channel_ids.map(i).filter(m.Vq),
                                                                            c = n.role_ids.map(s).filter(m.Vq),
                                                                            d = n.channel_ids.map(i).filter(m.Vq),
                                                                            A = E().difference(c, u),
                                                                            g = E().difference(u, c),
                                                                            I = E().difference(d, o),
                                                                            T = E().difference(o, d),
                                                                            N = [];
                                                                        return (E().isEqual(e.title, n.title) ||
                                                                            N.push("title"),
                                                                        E().isEqual(e.description, n.description) ||
                                                                            N.push("description"),
                                                                        0 === A.length &&
                                                                            0 === g.length &&
                                                                            0 === I.length &&
                                                                            0 === T.length &&
                                                                            0 === N.length)
                                                                            ? null
                                                                            : (0, l.jsxs)(
                                                                                  "li",
                                                                                  {
                                                                                      children: [
                                                                                          (0, l.jsxs)("div", {
                                                                                              className:
                                                                                                  M.onboardingChangeLogItemTitle,
                                                                                              children: [
                                                                                                  (0, l.jsx)(k, {
                                                                                                      actionType:
                                                                                                          L.RWi.UPDATE,
                                                                                                      targetType:
                                                                                                          t.targetType,
                                                                                                      action: t.action,
                                                                                                  }),
                                                                                                  (0, l.jsx)(_.E, {
                                                                                                      variant:
                                                                                                          "body-md/normal",
                                                                                                      children:
                                                                                                          C.intl.format(
                                                                                                              C.t[
                                                                                                                  "WZO+ia"
                                                                                                              ],
                                                                                                              {
                                                                                                                  title: r,
                                                                                                              },
                                                                                                          ),
                                                                                                  }),
                                                                                              ],
                                                                                          }),
                                                                                          (0, l.jsxs)("div", {
                                                                                              className:
                                                                                                  M.onboardingChangeLogItemChanges,
                                                                                              children: [
                                                                                                  A.length > 0 &&
                                                                                                      (0, l.jsx)(_.E, {
                                                                                                          variant:
                                                                                                              "body-md/normal",
                                                                                                          children:
                                                                                                              C.intl.format(
                                                                                                                  C.t[
                                                                                                                      "R+km+d"
                                                                                                                  ],
                                                                                                                  {
                                                                                                                      roles: A.join(
                                                                                                                          ", ",
                                                                                                                      ),
                                                                                                                  },
                                                                                                              ),
                                                                                                      }),
                                                                                                  g.length > 0 &&
                                                                                                      (0, l.jsx)(_.E, {
                                                                                                          variant:
                                                                                                              "body-md/normal",
                                                                                                          children:
                                                                                                              C.intl.format(
                                                                                                                  C.t
                                                                                                                      .xIVRoU,
                                                                                                                  {
                                                                                                                      roles: g.join(
                                                                                                                          ", ",
                                                                                                                      ),
                                                                                                                  },
                                                                                                              ),
                                                                                                      }),
                                                                                                  I.length > 0 &&
                                                                                                      (0, l.jsx)(_.E, {
                                                                                                          variant:
                                                                                                              "body-md/normal",
                                                                                                          children:
                                                                                                              C.intl.format(
                                                                                                                  C.t
                                                                                                                      .iYowX4,
                                                                                                                  {
                                                                                                                      channels:
                                                                                                                          I.join(
                                                                                                                              ", ",
                                                                                                                          ),
                                                                                                                  },
                                                                                                              ),
                                                                                                      }),
                                                                                                  T.length > 0 &&
                                                                                                      (0, l.jsx)(_.E, {
                                                                                                          variant:
                                                                                                              "body-md/normal",
                                                                                                          children:
                                                                                                              C.intl.format(
                                                                                                                  C.t
                                                                                                                      .JLdJpL,
                                                                                                                  {
                                                                                                                      channels:
                                                                                                                          T.join(
                                                                                                                              ", ",
                                                                                                                          ),
                                                                                                                  },
                                                                                                              ),
                                                                                                      }),
                                                                                                  N.map((t, r) =>
                                                                                                      (0, l.jsx)(
                                                                                                          _.E,
                                                                                                          {
                                                                                                              variant:
                                                                                                                  "body-md/normal",
                                                                                                              children:
                                                                                                                  C.intl.format(
                                                                                                                      C
                                                                                                                          .t[
                                                                                                                          "0698za"
                                                                                                                      ],
                                                                                                                      {
                                                                                                                          key: t,
                                                                                                                          oldValue:
                                                                                                                              e[
                                                                                                                                  t
                                                                                                                              ],
                                                                                                                          newValue:
                                                                                                                              n[
                                                                                                                                  t
                                                                                                                              ],
                                                                                                                      },
                                                                                                                  ),
                                                                                                          },
                                                                                                          r,
                                                                                                      ),
                                                                                                  ),
                                                                                              ],
                                                                                          }),
                                                                                      ],
                                                                                  },
                                                                                  a,
                                                                              );
                                                                    })(u[e], o[e]),
                                                                ),
                                                            ],
                                                        },
                                                        "options",
                                                    );
                                                })(a, t, n);
                                            if (
                                                t.action === L.F_X.HOME_SETTINGS_CREATE ||
                                                t.action === L.F_X.HOME_SETTINGS_UPDATE
                                            )
                                                return (function (e, t) {
                                                    var n, r;
                                                    let { oldValue: a, newValue: s, key: i } = e,
                                                        { targetType: u, action: o } = t;
                                                    switch (i) {
                                                        case L.gGk.WELCOME_MESSAGE:
                                                            let c, d, A, g;
                                                            return (
                                                                (c = O.default.getUser(a?.author_ids?.[0])),
                                                                (d = O.default.getUser(s.author_ids?.[0])),
                                                                (A =
                                                                    c?.id !== d?.id
                                                                        ? (0, l.jsx)("li", {
                                                                              children: (0, l.jsx)("div", {
                                                                                  className:
                                                                                      M.onboardingChangeLogItemTitle,
                                                                                  children: (0, l.jsx)(_.E, {
                                                                                      variant: "body-md/normal",
                                                                                      children: C.intl.format(
                                                                                          C.t["PrOzA+"],
                                                                                          {
                                                                                              oldUser:
                                                                                                  c?.username ??
                                                                                                  C.intl.string(
                                                                                                      C.t.PoWNfe,
                                                                                                  ),
                                                                                              newUser:
                                                                                                  d?.username ??
                                                                                                  C.intl.string(
                                                                                                      C.t.PoWNfe,
                                                                                                  ),
                                                                                          },
                                                                                      ),
                                                                                  }),
                                                                              }),
                                                                          })
                                                                        : null),
                                                                (g =
                                                                    a?.message !== s.message
                                                                        ? (0, l.jsx)("li", {
                                                                              children: (0, l.jsx)("div", {
                                                                                  className:
                                                                                      M.onboardingChangeLogItemTitle,
                                                                                  children: (0, l.jsx)(_.E, {
                                                                                      variant: "body-md/normal",
                                                                                      children: C.intl.format(
                                                                                          C.t.oB7rBb,
                                                                                          {
                                                                                              oldMessage:
                                                                                                  a?.message ??
                                                                                                  C.intl.string(
                                                                                                      C.t.PoWNfe,
                                                                                                  ),
                                                                                              newMessage: s.message,
                                                                                          },
                                                                                      ),
                                                                                  }),
                                                                              }),
                                                                          })
                                                                        : null),
                                                                (0, l.jsxs)("ul", { children: [A, g] })
                                                            );
                                                        case L.gGk.NEW_MEMBER_ACTIONS:
                                                            let I, T, N, G, S, m;
                                                            return (
                                                                (I = (n = a ?? []).map((e) => e.channel_id)),
                                                                (T = s.map((e) => e.channel_id)),
                                                                (N = E().difference(T, I)),
                                                                (G = E().difference(I, T)),
                                                                (S = s.filter((e) => N.includes(e.channel_id))),
                                                                (m = n.filter((e) => G.includes(e.channel_id))),
                                                                (0, l.jsxs)("ul", {
                                                                    children: [
                                                                        S.map((e) =>
                                                                            (0, l.jsx)(
                                                                                "li",
                                                                                {
                                                                                    children: (0, l.jsxs)("div", {
                                                                                        className:
                                                                                            M.onboardingChangeLogItemTitle,
                                                                                        children: [
                                                                                            (0, l.jsx)(k, {
                                                                                                actionType:
                                                                                                    L.RWi.CREATE,
                                                                                                targetType: u,
                                                                                                action: o,
                                                                                            }),
                                                                                            (0, l.jsx)(_.E, {
                                                                                                variant:
                                                                                                    "body-md/normal",
                                                                                                children: C.intl.format(
                                                                                                    C.t.oFSu66,
                                                                                                    { name: e.title },
                                                                                                ),
                                                                                            }),
                                                                                        ],
                                                                                    }),
                                                                                },
                                                                                e.channel_id,
                                                                            ),
                                                                        ),
                                                                        m.map((e) =>
                                                                            (0, l.jsx)(
                                                                                "li",
                                                                                {
                                                                                    children: (0, l.jsxs)("div", {
                                                                                        className:
                                                                                            M.onboardingChangeLogItemTitle,
                                                                                        children: [
                                                                                            (0, l.jsx)(k, {
                                                                                                actionType:
                                                                                                    L.RWi.DELETE,
                                                                                                targetType: u,
                                                                                                action: o,
                                                                                            }),
                                                                                            (0, l.jsx)(_.E, {
                                                                                                variant:
                                                                                                    "body-md/normal",
                                                                                                children: C.intl.format(
                                                                                                    C.t.GssWar,
                                                                                                    { name: e.title },
                                                                                                ),
                                                                                            }),
                                                                                        ],
                                                                                    }),
                                                                                },
                                                                                e.channel_id,
                                                                            ),
                                                                        ),
                                                                    ],
                                                                })
                                                            );
                                                        case L.gGk.RESOURCE_CHANNELS:
                                                            let D, R, h, U, f, x;
                                                            return (
                                                                (D = (r = a ?? []).map((e) => e.channel_id)),
                                                                (R = s.map((e) => e.channel_id)),
                                                                (h = E().difference(R, D)),
                                                                (U = E().difference(D, R)),
                                                                (f = s.filter((e) => h.includes(e.channel_id))),
                                                                (x = r.filter((e) => U.includes(e.channel_id))),
                                                                (0, l.jsxs)("ul", {
                                                                    children: [
                                                                        f.map((e) =>
                                                                            (0, l.jsx)(
                                                                                "li",
                                                                                {
                                                                                    children: (0, l.jsxs)("div", {
                                                                                        className:
                                                                                            M.onboardingChangeLogItemTitle,
                                                                                        children: [
                                                                                            (0, l.jsx)(k, {
                                                                                                actionType:
                                                                                                    L.RWi.CREATE,
                                                                                                targetType: u,
                                                                                                action: o,
                                                                                            }),
                                                                                            (0, l.jsx)(_.E, {
                                                                                                variant:
                                                                                                    "body-md/normal",
                                                                                                children: C.intl.format(
                                                                                                    C.t.HlGndE,
                                                                                                    { name: e.title },
                                                                                                ),
                                                                                            }),
                                                                                        ],
                                                                                    }),
                                                                                },
                                                                                e.channel_id,
                                                                            ),
                                                                        ),
                                                                        x.map((e) =>
                                                                            (0, l.jsx)(
                                                                                "li",
                                                                                {
                                                                                    children: (0, l.jsxs)("div", {
                                                                                        className:
                                                                                            M.onboardingChangeLogItemTitle,
                                                                                        children: [
                                                                                            (0, l.jsx)(k, {
                                                                                                actionType:
                                                                                                    L.RWi.DELETE,
                                                                                                targetType: u,
                                                                                                action: o,
                                                                                            }),
                                                                                            (0, l.jsx)(_.E, {
                                                                                                variant:
                                                                                                    "body-md/normal",
                                                                                                children: C.intl.format(
                                                                                                    C.t["7pysg6"],
                                                                                                    { name: e.title },
                                                                                                ),
                                                                                            }),
                                                                                        ],
                                                                                    }),
                                                                                },
                                                                                e.channel_id,
                                                                            ),
                                                                        ),
                                                                    ],
                                                                })
                                                            );
                                                        default:
                                                            return null;
                                                    }
                                                })(a, t);
                                            return null;
                                        })(),
                                        A = e[a.key];
                                    return (function (e) {
                                        let {
                                            changeItem: t,
                                            subChanges: n,
                                            changeNumber: a,
                                            log: s,
                                            oldValue: i,
                                            newValue: E,
                                            change: u,
                                        } = e;
                                        if (null == t) return (console.warn("No change string for", u), null);
                                        let o = C.intl.format(t, {
                                            oldValue: i,
                                            newValue: E,
                                            count: Array.isArray(E) ? E.length : 0,
                                            subtarget: s.options.subtarget ?? u.subtarget ?? "",
                                            newColorHook: (e, t) => p(t, u.newValue),
                                            newColorsHook: (e, t) => {
                                                let { primary_color: n, secondary_color: a, tertiary_color: s } = E;
                                                return (0, l.jsx)(
                                                    "span",
                                                    {
                                                        children: [n, a, s]
                                                            .filter(m.Vq)
                                                            .map((e, n) =>
                                                                (0, l.jsxs)(
                                                                    r.Fragment,
                                                                    {
                                                                        children: [
                                                                            (0, l.jsx)("span", {
                                                                                className: M.colorsHook,
                                                                                children: `${n > 0 ? ", " : ""}${(0, c.Hl)(e).toUpperCase()} `,
                                                                            }),
                                                                            p(t, (0, c.Hl)(e)),
                                                                        ],
                                                                    },
                                                                    n,
                                                                ),
                                                            ),
                                                    },
                                                    t,
                                                );
                                            },
                                            oldColorHook: (e, t) => p(t, u.oldValue),
                                            oldTagHook: (e, t) =>
                                                (0, l.jsx)(T.Ay, { tag: i, size: T.Ay.Sizes.SMALL }, t),
                                            newTagHook: (e, t) =>
                                                (0, l.jsx)(T.Ay, { tag: E, size: T.Ay.Sizes.SMALL }, t),
                                            oldEmojiHook: (e, t) => (0, l.jsx)(x, { emojiId: i }, t),
                                            newEmojiHook: (e, t) => (0, l.jsx)(x, { emojiId: E }, t),
                                            applicationHook: (e, t) =>
                                                (0, l.jsx)(
                                                    f,
                                                    { applicationId: i?.application_id ?? E?.application_id },
                                                    t,
                                                ),
                                            oldApplicationHook: (e, t) => (0, l.jsx)(f, { applicationId: i }, t),
                                            newApplicationHook: (e, t) => (0, l.jsx)(f, { applicationId: E }, t),
                                        });
                                        return null == o
                                            ? null
                                            : (0, l.jsxs)(
                                                  "div",
                                                  {
                                                      className: M.detail,
                                                      style: { position: "relative", top: 1 },
                                                      children: [
                                                          (0, l.jsxs)(_.E, {
                                                              className: M.prefix,
                                                              variant: "mono-md/bold",
                                                              color: (function (e) {
                                                                  switch (e) {
                                                                      case L.RWi.CREATE:
                                                                          return "text-feedback-positive";
                                                                      case L.RWi.DELETE:
                                                                          return "text-feedback-critical";
                                                                      default:
                                                                          return "text-feedback-warning";
                                                                  }
                                                              })(s.actionType),
                                                              children: [
                                                                  a < 10 ? `0${a}` : a,
                                                                  (0, l.jsx)("span", {
                                                                      className: M.dash,
                                                                      children: "\u2014",
                                                                  }),
                                                              ],
                                                          }),
                                                          (0, l.jsxs)("div", {
                                                              className: M.change,
                                                              children: [
                                                                  (0, l.jsx)("div", {
                                                                      className: M.changeStr,
                                                                      children: o,
                                                                  }),
                                                                  null != n ? (0, l.jsx)("div", { children: n }) : null,
                                                              ],
                                                          }),
                                                      ],
                                                  },
                                                  a,
                                              );
                                    })({
                                        changeItem: "function" == typeof A ? A(a) : A,
                                        subChanges: d,
                                        changeNumber: ++u,
                                        log: t,
                                        oldValue: s,
                                        newValue: i,
                                        change: a,
                                    });
                                })
                                .filter(m.Vq);
                        return (0, l.jsx)(d.D, { onClick: a, className: s()(M.changeDetails, i), children: A });
                    },
                    [t, n, a, i],
                );
            return r.useMemo(() => u(h.getChangeStrings(t)), [u, t]);
        },
    },
);
