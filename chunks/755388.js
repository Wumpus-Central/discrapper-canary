(n.d(t, { A: () => Q }), n(321073));
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(435558),
    o = n(350835),
    d = n(855986),
    c = n(834730),
    u = n(866665),
    _ = n(672979),
    E = n(87664),
    f = n(84804),
    A = n(834757),
    h = n(430363),
    I = n(51183),
    p = n(287809),
    m = n(823854);
n(851883);
var g = n(607013);
function T(e) {
    let t,
        {
            customStatusActivity: n,
            iconClassName: a,
            textClassName: l,
            userId: o,
            textSize: _ = "xs",
            animateEmoji: E = !0,
            hideEmoji: f = !1,
            hideTooltip: A = !1,
        } = e,
        T = n?.emoji,
        S = (function (e) {
            let { customStatusActivity: t, statusOwnerId: n, location: i } = e,
                a = r.useMemo(() => null, [t]),
                s = null == a || null == n ? null : n === a.senderId ? a.targetId : a.senderId,
                l = (0, d.bG)([p.default], () => (null != s ? p.default.getUser(s) : null), [s]),
                o = (0, d.bG)([m.A], () => (null == n ? null : m.A.getProgressForUserId(n)), [n]);
            return (0, h.Uk)(i)
                ? { presence: a, progress: o, statusTextOverride: (l?.globalName ?? l?.username, null) }
                : { presence: null, progress: null, statusTextOverride: null };
        })({ customStatusActivity: n, statusOwnerId: o, location: "CustomStatusVoiceDare" }),
        N = S.statusTextOverride ?? n?.state,
        C = null != N && "" !== N,
        O = null;
    null == T || f || (O = (0, i.jsx)(I.A, { emoji: T, animate: E, className: a, hideTooltip: A || C }));
    let R = C ? (null != O ? ` ${N}` : N) : null;
    return null == n
        ? null
        : (0, i.jsx)(c.E, {
              variant: `body-${_}/medium`,
              color: "none",
              className: s()(g.ps, l),
              children:
                  ((t = null != T && !f && !C),
                  A || t
                      ? (0, i.jsxs)(i.Fragment, { children: [O, R] })
                      : null != S.presence
                        ? (0, i.jsx)(u.m, { delay: 150, children: (0, i.jsxs)("span", { children: [O, R] }) })
                        : (0, i.jsxs)("span", { children: [O, R] })),
          });
}
var S = n(994500);
let N = (0, n(945810).mj)({
    kind: "user",
    name: "2026-11-voice-activity-status-group",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var C = n(43990),
    O = n(329554),
    R = n(100663),
    y = n(518477),
    L = n(146587),
    b = n(306972);
function D(e) {
    let { user: t, activities: n, guildId: r } = e,
        a = n.slice(0, 3),
        s = n.length > 3;
    return (0, i.jsxs)("div", {
        className: b.S,
        children: [
            a.map((e) =>
                (0, i.jsx)(
                    "div",
                    {
                        className: b.u,
                        children: (0, i.jsx)(O.A, { userId: t.id, presenceActivity: e, buttonVariant: "secondary" }),
                    },
                    e.application_id ?? e.name,
                ),
            ),
            s &&
                (0, i.jsx)("div", {
                    className: b.u,
                    children: (0, i.jsx)(C.$, {
                        variant: "secondary",
                        size: "sm",
                        fullWidth: !0,
                        text: L.intl.string(L.t.pD1L1u),
                        onClick: function () {
                            (0, R.openUserProfileModal)({ userId: t.id, guildId: r, tabSection: y.RP.ACTIVITY });
                        },
                    }),
                }),
        ],
    });
}
var v = n(577473),
    P = n(646514);
function M(e) {
    let { className: t } = e;
    return (0, i.jsx)(v.QuestsIcon, {
        className: s()(g.tt, t),
        size: "custom",
        height: 14,
        width: 14,
        color: P.A.unsafe_rawColors.BRAND_345.css,
    });
}
var U = n(748562),
    w = n(47167),
    G = n(734057),
    x = n(864436),
    k = n(200041);
function F(e) {
    let {
            stream: t,
            game: n,
            textVariant: r,
            textClassName: a,
            iconClassName: s,
            hideIcon: l = !1,
            hideText: o = !1,
            hideTooltip: c = !1,
            canTruncate: u = !0,
            showChannelName: _ = !1,
        } = e,
        E = (0, d.bG)([G.A], () => G.A.getChannel(t.channelId)),
        f = (0, w.Ay)(E),
        A = n?.name === "" ? null : n?.name,
        h = null != A ? A : L.intl.string(L.t.eXan7B),
        I = null != f ? `${h} (${f})` : h,
        p = _ ? I : h;
    return (0, i.jsx)(k.A, {
        icon: l ? void 0 : (0, i.jsx)(x.A, { icon: U.TvIcon, className: s }),
        text: p,
        tooltipText: c ? void 0 : o ? I : _ ? void 0 : (f ?? void 0),
        textVariant: r,
        className: a,
        canTruncate: u,
        hideTooltip: c,
        "aria-label": I,
        hideText: o,
    });
}
var B = n(3026),
    V = n(208971);
function H(e) {
    let {
            customStatusActivity: t,
            textClassName: n,
            iconClassName: r,
            tooltipClassName: a,
            textSize: l = "xs",
            animateEmoji: o = !0,
            hideEmoji: d = !1,
            hideTooltip: u = !1,
        } = e,
        _ = (0, V.G)(t?.state);
    if (null == t) return null;
    let E = t?.emoji,
        f = null != _ && "" !== _,
        A = null;
    null == E || d || (A = (0, i.jsx)(I.A, { emoji: E, animate: o, className: r, hideTooltip: u || f }));
    let h = f && (null != A ? ` ${_}` : _);
    return (0, i.jsx)(c.E, {
        variant: `body-${l}/medium`,
        color: "none",
        className: s()(g.ps, u && g.$9, n),
        children: (function () {
            if (null != E && !d && !f && !u) return A;
            let e = (0, i.jsxs)(i.Fragment, {
                children: [A, !1 !== h && (0, i.jsx)("span", { className: g.ps, children: h })],
            });
            return u
                ? (0, i.jsx)("span", { className: g.Nu, children: e })
                : (0, i.jsx)(B.A, { delay: 150, tooltipClassName: a, className: g.Nu, children: e });
        })(),
    });
}
var j = n(835072),
    W = n(935154),
    Y = n(652215),
    K = n(75604),
    $ = n(10862);
function z(e) {
    let {
            channel: t,
            textVariant: n,
            textClassName: r,
            iconClassName: a,
            hideText: l = !1,
            hideTooltip: o = !1,
            canTruncate: d = !0,
            showChannelName: c = !1,
            showPopout: u = !1,
            isStreaming: _ = !1,
        } = e,
        E = (0, W.S3)(Y.clD.ONLINE),
        f = (0, w.Ay)(t),
        A = t.isDM() || t.isGroupDM(),
        h = u && !o && t.isGuildVocal(),
        I = _
            ? L.intl.string(L.t.eXan7B)
            : A
              ? L.intl.string(L.t["9FaEzi"])
              : t.isGuildStageVoice()
                ? L.intl.string(L.t.QygGCN)
                : L.intl.string(L.t.msxteM),
        p = null != f ? `${I} (${f})` : I,
        m = c ? p : I,
        T = (0, i.jsx)(k.A, {
            icon: _
                ? (0, i.jsx)(x.A, { icon: U.TvIcon, className: a })
                : (0, i.jsx)($.A, { size: "custom", color: E, channel: t, className: s()(g.Kk, a) }),
            text: m,
            tooltipText: o ? void 0 : l ? p : A || c ? void 0 : (f ?? void 0),
            textVariant: n,
            textClassName: r,
            hideTooltip: o || h,
            canTruncate: d,
            "aria-label": p,
            hideText: l,
        });
    return h ? (0, i.jsx)(K.T, { channel: t, childWrapperClassName: g.dU, children: T }) : T;
}
function X(e) {
    let { textVariant: t, className: n, hasCustomStatusText: r, totalActivityCount: a } = e;
    return (0, i.jsxs)(c.E, {
        variant: t,
        className: s()(n, g.qi),
        color: r ? "status-positive" : "none",
        children: ["+", a - 1],
    });
}
function q(e) {
    let { textVariant: t, className: n } = e;
    return (0, i.jsx)(c.E, { variant: t, className: s()(g.Om, n), "aria-hidden": !0, children: "\u2022" });
}
function Q(e) {
    let {
        user: t,
        activities: n,
        applicationStream: a,
        voiceChannel: c,
        textClassName: I,
        iconClassName: p,
        textSize: m = "xs",
        animateEmoji: C = !0,
        showVoiceLabelWithActivity: O = !1,
        hasQuest: R = !1,
        hideEmoji: y = !1,
        hideTooltip: L = !1,
    } = e;
    (0, E.A)(t?.id);
    let b = a?.discoverable !== !1 ? a : null,
        { enabled: v } = N.useConfig(
            { location: "ActivityStatus" },
            { autoTrackExposure: null != c || null != b || (n?.length ?? 0) > 0 },
        ),
        P = v && null != c,
        U = P ? null : b,
        w = (0, A.AO)(U),
        G = r.useMemo(() => {
            let e = n?.find((e) => {
                let { type: t } = e;
                return t === o.$.CUSTOM_STATUS;
            });
            if (null == e) return null;
            let t = e.state?.trim() ?? null;
            return null == ("" === t ? null : t) && null == e.emoji ? null : e;
        }, [n]),
        x = (0, h.Uk)("ActivityStatus"),
        k = r.useMemo(() => (null != G, null), [G, x]),
        B = r.useMemo(
            () =>
                (0, l.uniqWith)(
                    n?.filter((e) => {
                        let { type: t, name: n } = e;
                        return t !== o.$.CUSTOM_STATUS && t !== o.$.HANG_STATUS && n !== w?.name;
                    }) ?? [],
                    (e, t) =>
                        (null != e.application_id &&
                            null != t.application_id &&
                            e.application_id === t.application_id) ||
                        (null != e.name && null != t.name && e.name === t.name),
                ),
            [n, w?.name],
        ),
        V = n?.find((e) => e.name === w?.name),
        W = t?.bot === !0,
        Y = (0, d.bG)([S.A], () => S.A.isBlockedOrIgnored(t?.id)),
        K = G?.state != null,
        $ = null != U,
        Q = !P && !$ && null != c,
        J = B.length + ($ || Q ? 1 : 0),
        Z = J > 1,
        ee = G?.state != null && "xs" === m,
        et = J > 0 || (G?.state?.trim().length ?? 0) > 0 || (!y && G?.emoji != null),
        en = O ? K : et,
        ei = v && !L && !W && null != t && B.length > 0 && null == U;
    if (Y) return null;
    function er(e) {
        return null == c
            ? null
            : (0, i.jsx)(z, {
                  channel: c,
                  textVariant: `body-${m}/medium`,
                  textClassName: I,
                  iconClassName: p,
                  hideText: P ? en : ee,
                  hideTooltip: e,
                  showPopout: P,
                  isStreaming: null != b,
              });
    }
    function ea() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            t = !0 === e || L || ei;
        if (null != U)
            return (0, i.jsx)(F, {
                stream: U,
                game: V,
                textVariant: `body-${m}/medium`,
                textClassName: I,
                iconClassName: p,
                hideText: ee,
                hideIcon: W,
                hideTooltip: t,
            });
        let n = B?.[0];
        return null != n
            ? (0, i.jsx)(j.A, {
                  activity: n,
                  textVariant: `body-${m}/medium`,
                  textClassName: I,
                  iconClassName: p,
                  hideText: ee,
                  hideIcon: W,
                  hideTooltip: t,
              })
            : Q
              ? er(t)
              : null;
    }
    function es() {
        return (0, i.jsx)(X, {
            textVariant: `body-${m}/medium`,
            className: I,
            hasCustomStatusText: K,
            totalActivityCount: J,
        });
    }
    function el(e) {
        let r = (function () {
            if (0 === J) return null;
            if (Z && !W) {
                let e, t;
                return L || ei
                    ? (0, i.jsxs)("div", { className: s()(g.ht, ee && g.e7), children: [ea(), es()] })
                    : (0, i.jsx)(u.m, {
                          delay: 150,
                          __unsupportedReactNodeAsText:
                              ((e = []),
                              (t = {
                                  textVariant: "body-sm/medium",
                                  hideTooltip: !0,
                                  hideIcon: !1,
                                  hideText: !1,
                                  canTruncate: !1,
                              }),
                              null != U &&
                                  e.push(
                                      (0, i.jsx)(
                                          F,
                                          { stream: U, game: n?.find(_.A), ...t, showChannelName: !0 },
                                          "stream",
                                      ),
                                  ),
                              B.forEach((n, r) => {
                                  e.push((0, i.jsx)(j.A, { activity: n, ...t }, `activity-${r}`));
                              }),
                              Q && e.push((0, i.jsx)(z, { channel: c, ...t, showChannelName: !0 }, "voice")),
                              e),
                          children: (0, i.jsxs)("div", { className: s()(g.ht, ee && g.e7), children: [ea(!0), es()] }),
                      });
            }
            return ea();
        })();
        return (0, i.jsxs)(i.Fragment, {
            children: [
                P && er(L),
                P && e && (0, i.jsx)(q, { textVariant: `body-${m}/normal`, className: I }),
                ei && null != t
                    ? (0, i.jsx)(f.A, {
                          childWrapperClassName: s()(g.dU, Z && g.dr),
                          renderPopout: () => (0, i.jsx)(D, { user: t, activities: B, guildId: c?.guild_id }),
                          children: r,
                      })
                    : r,
            ],
        });
    }
    let eo = s()(g.kL, { [g.Dk]: "xs" === m, [g.WV]: "sm" === m });
    return null != k
        ? (0, i.jsxs)("div", {
              className: eo,
              children: [
                  null == k
                      ? null
                      : (0, i.jsx)(T, {
                            customStatusActivity: G,
                            textSize: m,
                            animateEmoji: C,
                            hideEmoji: y,
                            hideTooltip: L,
                            textClassName: I,
                            iconClassName: p,
                            tooltipClassName: eo,
                            userId: t?.id,
                        }),
                  (J > 0 || P) && (0, i.jsx)(q, { textVariant: `body-${m}/normal`, className: I }),
                  el(J > 0),
                  R && (0, i.jsx)(M, {}),
              ],
          })
        : (0, i.jsxs)("div", {
              className: eo,
              children: [
                  el(J > 0 || null != G),
                  null != G && J > 0 && (0, i.jsx)(q, { textVariant: `body-${m}/normal`, className: I }),
                  null == G
                      ? null
                      : (0, i.jsx)(H, {
                            customStatusActivity: G,
                            textSize: m,
                            animateEmoji: C,
                            hideEmoji: y,
                            hideTooltip: L,
                            textClassName: I,
                            iconClassName: p,
                            tooltipClassName: eo,
                        }),
                  R && (0, i.jsx)(M, {}),
              ],
          });
}
