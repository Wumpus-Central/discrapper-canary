var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(855986),
    o = n(866665),
    d = n(939249),
    c = n(625903),
    u = n(192308),
    h = n(283973),
    m = n(789645),
    g = n(933832),
    p = n(435183),
    A = n(44757),
    C = n(698441),
    f = n(855687),
    E = n(816662),
    _ = n(648787),
    I = n(446600),
    x = n(728321),
    S = n(95701),
    N = n(616356),
    b = n(71393),
    y = n(576705),
    G = n(967198),
    T = n(652215),
    j = n(146587),
    v = n(964306);
function L(e, t, n) {
    return null != t && !!t && !(0, A.ws)(n, e.type);
}
function U(e, t) {
    return null == t ? v.fx : e > t ? v.mU : v.TR;
}
function R(e) {
    let { channel: t, disableManageChannels: n, tabIndex: l, forceShowButtons: s, hasChannelInfo: u = !1 } = e;
    return (0, a.bG)(
        [y.A, G.A],
        () =>
            n ||
            (0, _.s8)(G.A.getGuildId()) ||
            (!y.A.can(T.xBc.MANAGE_CHANNELS, t) &&
                !y.A.can(T.xBc.MANAGE_ROLES, t) &&
                !y.A.can(T.xBc.MANAGE_WEBHOOKS, t)) ||
            ((0, S.tr)(t.type) && !y.A.can(T.xBc.VIEW_CHANNEL, t)) ||
            (t.isGuildVocal() && !y.A.can(T.xBc.CONNECT, t)) ||
            !S.bk.has(t.type) ||
            t.isModeratorReportChannel(),
    )
        ? null
        : (0, i.jsx)(o.m, {
              asContainer: !0,
              text: j.intl.string(j.t["3gUsJb"]),
              ariaHidden: !0,
              children: (0, i.jsx)(d.D, {
                  className: r()(v.Xs, { [v.Tf]: s, [v.bw]: u, [v.UI]: !u }),
                  onClick: function () {
                      p.Ay.open(t.id);
                  },
                  tabIndex: l,
                  "aria-label": j.intl.string(j.t["3gUsJb"]),
                  focusProps: { offset: 2 },
                  children: (0, i.jsx)(c.SettingsIcon, { size: "xs", color: "currentColor", className: v.gE }),
              }),
          });
}
function D(e) {
    let {
            channel: t,
            isDefaultChannel: s = !1,
            locked: c,
            tabIndex: m,
            forceShowButtons: g,
            hasChannelInfo: p = !1,
        } = e,
        A = (0, a.bG)([b.A], () => b.A.getGuild(t.getGuildId())),
        E = (0, a.bG)([I.A], () => I.A.getStageInstanceByChannel(t.id), [t.id]),
        _ = (0, a.bG)([C.Ay], () => C.Ay.getActiveEventByChannel(t.id), [t.id]),
        S = (0, a.bG)([y.A], () => (0, f.K)(y.A, A, t, E)),
        G = (0, a.bG)([], () =>
            t?.type === T.rbe.GUILD_VOICE ? j.intl.string(j.t["EE+P0H"]) : j.intl.string(j.t["0jeAXt"]),
        ),
        L = l.useRef(null);
    if (c || !S || t.isModeratorReportChannel() || t.isThread()) return null;
    let U = (0, i.jsx)(h.UserPlusIcon, { size: "xs", className: v.gE, "aria-hidden": !0, color: "currentColor" });
    return (
        s &&
            (U = (0, i.jsx)(x.A, {
                childRef: L,
                tutorialId: "instant-invite",
                position: "left",
                children: (0, i.jsx)("div", { ref: L, children: U }),
            })),
        (0, i.jsx)(o.m, {
            asContainer: !0,
            text: G,
            ariaHidden: !0,
            children: (0, i.jsx)(d.D, {
                className: r()(v.Xs, { [v.Tf]: g, [v.bw]: p, [v.UI]: !p }),
                onClick: function () {
                    if (null != A) {
                        let e = N.A.getAllActiveStreams().filter(
                            (e) => e.state !== T.XYD.ENDED && e.channelId === t.id,
                        );
                        (0, u.mM)(async () => {
                            let { default: l } = await Promise.all([
                                n.e(683621),
                                n.e(711162),
                                n.e(159957),
                                n.e(728136),
                                n.e(680029),
                                n.e(635864),
                                n.e(447864),
                                n.e(794704),
                            ]).then(n.bind(n, 137811));
                            return (n) =>
                                (0, i.jsx)(l, {
                                    ...n,
                                    guild: A,
                                    channel: t,
                                    streamUserId: 1 === e.length ? e[0].ownerId : null,
                                    source: T.PE1.GUILD_CHANNELS,
                                    guildScheduledEvent: _,
                                });
                        });
                    }
                },
                tabIndex: m,
                "aria-label": G,
                focusProps: { offset: 2 },
                children: U,
            }),
        })
    );
}
function M(e) {
    let { channel: t } = e;
    return (0, i.jsx)(o.m, {
        asContainer: !0,
        text: j.intl.string(j.t["ROh4T+"]),
        ariaHidden: !0,
        children: (0, i.jsx)(d.D, {
            className: v.Xs,
            onClick: function () {
                (0, E.Ol)(t.guild_id, t.id);
            },
            "aria-label": j.intl.string(j.t["ROh4T+"]),
            focusProps: { offset: 2 },
            children: (0, i.jsx)(m.XSmallIcon, { size: "xs", color: "currentColor", className: v.gE }),
        }),
    });
}
function O(e) {
    let { channel: t } = e;
    return (0, i.jsx)(o.m, {
        asContainer: !0,
        text: j.intl.string(j.t["N2c/Un"]),
        ariaHidden: !0,
        children: (0, i.jsx)(d.D, {
            className: v.Xs,
            onClick: function () {
                (0, E.jA)(t.guild_id, t.id, !0, { section: T.JJy.CHANNEL_LIST });
            },
            "aria-label": j.intl.string(j.t["N2c/Un"]),
            focusProps: { offset: 2 },
            children: (0, i.jsx)(g.CheckmarkLargeIcon, { size: "xs", color: "currentColor", className: v.gE }),
        }),
    });
}
class P extends l.PureComponent {
    static defaultProps = { isDefaultChannel: !1 };
    renderEditButton() {
        return (0, i.jsx)(R, { ...this.props });
    }
    renderInviteButton() {
        return (0, i.jsx)(D, { ...this.props });
    }
    renderRemoveSuggestionButton() {
        return (0, i.jsx)(M, { ...this.props });
    }
    renderAcceptSuggestionButton() {
        return (0, i.jsx)(O, { ...this.props });
    }
    getClassName() {
        let { position: e, sortingPosition: t } = this.props;
        return U(e, t);
    }
    isDisabled() {
        let { channel: e, sorting: t, sortingType: n } = this.props;
        return L(e, t, n);
    }
}
n.d(t, {}, { Ay: P, Jd: R, O6: U, gQ: D, h$: L });
