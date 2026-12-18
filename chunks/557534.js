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
    A = n(435183),
    p = n(44757),
    C = n(698441),
    f = n(855687),
    E = n(816662),
    _ = n(648787),
    I = n(446600),
    x = n(728321),
    S = n(95701),
    N = n(616356),
    b = n(71393),
    G = n(576705),
    y = n(967198),
    T = n(652215),
    j = n(146587),
    L = n(964306);
function v(e, t, n) {
    return null != t && !!t && !(0, p.ws)(n, e.type);
}
function R(e, t) {
    return null == t ? L.fx : e > t ? L.mU : L.TR;
}
function U(e) {
    let { channel: t, disableManageChannels: n, tabIndex: l, forceShowButtons: s, hasChannelInfo: u = !1 } = e;
    return (0, a.bG)(
        [G.A, y.A],
        () =>
            n ||
            (0, _.s8)(y.A.getGuildId()) ||
            (!G.A.can(T.xBc.MANAGE_CHANNELS, t) &&
                !G.A.can(T.xBc.MANAGE_ROLES, t) &&
                !G.A.can(T.xBc.MANAGE_WEBHOOKS, t)) ||
            ((0, S.tr)(t.type) && !G.A.can(T.xBc.VIEW_CHANNEL, t)) ||
            (t.isGuildVocal() && !G.A.can(T.xBc.CONNECT, t)) ||
            !S.bk.has(t.type) ||
            t.isModeratorReportChannel(),
    )
        ? null
        : (0, i.jsx)(o.m, {
              asContainer: !0,
              text: j.intl.string(j.t["3gUsJb"]),
              ariaHidden: !0,
              children: (0, i.jsx)(d.D, {
                  className: r()(L.Xs, { [L.Tf]: s, [L.bw]: u, [L.UI]: !u }),
                  onClick: function () {
                      A.Ay.open(t.id);
                  },
                  tabIndex: l,
                  "aria-label": j.intl.string(j.t["3gUsJb"]),
                  focusProps: { offset: 2 },
                  children: (0, i.jsx)(c.SettingsIcon, { size: "xs", color: "currentColor", className: L.gE }),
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
            hasChannelInfo: A = !1,
        } = e,
        p = (0, a.bG)([b.A], () => b.A.getGuild(t.getGuildId())),
        E = (0, a.bG)([I.A], () => I.A.getStageInstanceByChannel(t.id), [t.id]),
        _ = (0, a.bG)([C.Ay], () => C.Ay.getActiveEventByChannel(t.id), [t.id]),
        S = (0, a.bG)([G.A], () => (0, f.K)(G.A, p, t, E)),
        y = (0, a.bG)([], () =>
            t?.type === T.rbe.GUILD_VOICE ? j.intl.string(j.t["EE+P0H"]) : j.intl.string(j.t["0jeAXt"]),
        ),
        v = l.useRef(null);
    if (c || !S || t.isModeratorReportChannel() || t.isThread()) return null;
    let R = (0, i.jsx)(h.UserPlusIcon, { size: "xs", className: L.gE, "aria-hidden": !0, color: "currentColor" });
    return (
        s &&
            (R = (0, i.jsx)(x.A, {
                childRef: v,
                tutorialId: "instant-invite",
                position: "left",
                children: (0, i.jsx)("div", { ref: v, children: R }),
            })),
        (0, i.jsx)(o.m, {
            asContainer: !0,
            text: y,
            ariaHidden: !0,
            children: (0, i.jsx)(d.D, {
                className: r()(L.Xs, { [L.Tf]: g, [L.bw]: A, [L.UI]: !A }),
                onClick: function () {
                    if (null != p) {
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
                                    guild: p,
                                    channel: t,
                                    streamUserId: 1 === e.length ? e[0].ownerId : null,
                                    source: T.PE1.GUILD_CHANNELS,
                                    guildScheduledEvent: _,
                                });
                        });
                    }
                },
                tabIndex: m,
                "aria-label": y,
                focusProps: { offset: 2 },
                children: R,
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
            className: L.Xs,
            onClick: function () {
                (0, E.Ol)(t.guild_id, t.id);
            },
            "aria-label": j.intl.string(j.t["ROh4T+"]),
            focusProps: { offset: 2 },
            children: (0, i.jsx)(m.XSmallIcon, { size: "xs", color: "currentColor", className: L.gE }),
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
            className: L.Xs,
            onClick: function () {
                (0, E.jA)(t.guild_id, t.id, !0, { section: T.JJy.CHANNEL_LIST });
            },
            "aria-label": j.intl.string(j.t["N2c/Un"]),
            focusProps: { offset: 2 },
            children: (0, i.jsx)(g.CheckmarkLargeIcon, { size: "xs", color: "currentColor", className: L.gE }),
        }),
    });
}
class P extends l.PureComponent {
    static defaultProps = { isDefaultChannel: !1 };
    renderEditButton() {
        return (0, i.jsx)(U, { ...this.props });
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
        return R(e, t);
    }
    isDisabled() {
        let { channel: e, sorting: t, sortingType: n } = this.props;
        return v(e, t, n);
    }
}
n.d(t, {}, { Ay: P, Jd: U, O6: R, gQ: D, h$: v });
