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
    g = n(789645),
    m = n(933832),
    p = n(435183),
    A = n(44757),
    C = n(698441),
    f = n(855687),
    E = n(816662),
    I = n(648787),
    _ = n(446600),
    x = n(728321),
    S = n(95701),
    N = n(616356),
    b = n(71393),
    y = n(576705),
    G = n(967198),
    v = n(652215),
    T = n(146587),
    j = n(964306);
function L(e, t, n) {
    return null != t && !!t && !(0, A.ws)(n, e.type);
}
function U(e, t) {
    return null == t ? j.fx : e > t ? j.mU : j.TR;
}
function R(e) {
    let {
        channel: t,
        disableManageChannels: n,
        tabIndex: l,
        forceShowButtons: s,
        hasChannelInfo: u = !1,
        hoverOnly: h = !1,
    } = e;
    return (0, a.bG)(
        [y.A, G.A],
        () =>
            n ||
            (0, I.s8)(G.A.getGuildId()) ||
            (!y.A.can(v.xBc.MANAGE_CHANNELS, t) &&
                !y.A.can(v.xBc.MANAGE_ROLES, t) &&
                !y.A.can(v.xBc.MANAGE_WEBHOOKS, t)) ||
            ((0, S.tr)(t.type) && !y.A.can(v.xBc.VIEW_CHANNEL, t)) ||
            (t.isGuildVocal() && !y.A.can(v.xBc.CONNECT, t)) ||
            !S.bk.has(t.type) ||
            t.isModeratorReportChannel(),
    )
        ? null
        : (0, i.jsx)(o.m, {
              asContainer: !0,
              text: T.intl.string(T.t["3gUsJb"]),
              ariaHidden: !0,
              children: (0, i.jsx)(d.D, {
                  className: r()(j.Xs, { [j.Tf]: s, [j.bw]: !h && u, [j.UI]: !h && !u }),
                  onClick: function () {
                      p.Ay.open(t.id);
                  },
                  tabIndex: l,
                  "aria-label": T.intl.string(T.t["3gUsJb"]),
                  focusProps: { offset: 2 },
                  children: (0, i.jsx)(c.SettingsIcon, { size: "xs", color: "currentColor", className: j.gE }),
              }),
          });
}
function D(e) {
    let {
            channel: t,
            isDefaultChannel: s = !1,
            locked: c,
            tabIndex: g,
            forceShowButtons: m,
            hasChannelInfo: p = !1,
        } = e,
        A = (0, a.bG)([b.A], () => b.A.getGuild(t.getGuildId())),
        E = (0, a.bG)([_.A], () => _.A.getStageInstanceByChannel(t.id), [t.id]),
        I = (0, a.bG)([C.Ay], () => C.Ay.getActiveEventByChannel(t.id), [t.id]),
        S = (0, a.bG)([y.A], () => (0, f.K)(y.A, A, t, E)),
        G = (0, a.bG)([], () =>
            t?.type === v.rbe.GUILD_VOICE ? T.intl.string(T.t["EE+P0H"]) : T.intl.string(T.t["0jeAXt"]),
        ),
        L = l.useRef(null);
    if (c || !S || t.isModeratorReportChannel() || t.isThread()) return null;
    let U = (0, i.jsx)(h.UserPlusIcon, { size: "xs", className: j.gE, "aria-hidden": !0, color: "currentColor" });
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
                className: r()(j.Xs, { [j.Tf]: m, [j.bw]: p, [j.UI]: !p }),
                onClick: function () {
                    if (null != A) {
                        let e = N.A.getAllActiveStreams().filter(
                            (e) => e.state !== v.XYD.ENDED && e.channelId === t.id,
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
                                    source: v.PE1.GUILD_CHANNELS,
                                    guildScheduledEvent: I,
                                });
                        });
                    }
                },
                tabIndex: g,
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
        text: T.intl.string(T.t["ROh4T+"]),
        ariaHidden: !0,
        children: (0, i.jsx)(d.D, {
            className: j.Xs,
            onClick: function () {
                (0, E.Ol)(t.guild_id, t.id);
            },
            "aria-label": T.intl.string(T.t["ROh4T+"]),
            focusProps: { offset: 2 },
            children: (0, i.jsx)(g.XSmallIcon, { size: "xs", color: "currentColor", className: j.gE }),
        }),
    });
}
function O(e) {
    let { channel: t } = e;
    return (0, i.jsx)(o.m, {
        asContainer: !0,
        text: T.intl.string(T.t["N2c/Un"]),
        ariaHidden: !0,
        children: (0, i.jsx)(d.D, {
            className: j.Xs,
            onClick: function () {
                (0, E.jA)(t.guild_id, t.id, !0, { section: v.JJy.CHANNEL_LIST });
            },
            "aria-label": T.intl.string(T.t["N2c/Un"]),
            focusProps: { offset: 2 },
            children: (0, i.jsx)(m.CheckmarkLargeIcon, { size: "xs", color: "currentColor", className: j.gE }),
        }),
    });
}
class P extends l.PureComponent {
    static defaultProps = { isDefaultChannel: !1 };
    renderEditButton(e) {
        return (0, i.jsx)(R, { ...this.props, hoverOnly: e?.hoverOnly });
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
