n.d(t, {
    lg: () => Q,
    c3: () => W,
    IH: () => X,
    nG: () => Z,
    OS: () => z,
    Y9: () => $,
    vw: () => er,
    N_: () => et,
    Q7: () => K,
    KJ: () => J,
    TT: () => en,
    Jv: () => ee,
    M2: () => q,
});
var i = n(477900),
    r = n(582128),
    l = n(503698),
    s = n.n(l),
    a = n(855986),
    o = n(939249),
    c = n(97808),
    u = n(778712),
    d = n(685761),
    h = n(173936),
    _ = n(99677),
    A = n(194261),
    C = n(34188),
    E = n(577473),
    f = n(403581),
    g = n(323384),
    p = n(625903),
    m = n(659421),
    T = n(152367),
    N = n(834730),
    S = n(329308),
    I = n(571694),
    O = n(47167),
    L = n(713654),
    b = n(260498),
    U = n(845079),
    v = n(313537),
    x = n(62986);
let R = function (e) {
    let { value: t = 0, text: n, className: r, lowImportance: l, ...a } = e;
    return null != n
        ? (0, i.jsx)("div", { className: s()(x.i, r, l && x.H), ...a, children: n })
        : t > 0
          ? (0, i.jsx)("div", { className: s()(x.i, r, l && x.H), ...a, children: t })
          : null;
};
var D = n(769015),
    j = n(106191),
    y = n(682163),
    k = n(376943),
    M = n(636585),
    P = n(71393),
    w = n(994500),
    G = n(287809),
    V = n(147036),
    F = n(427262),
    B = n(146587),
    H = n(215380),
    Y = n(445388);
class K extends r.PureComponent {
    node;
    componentDidMount() {
        let { focused: e, onFocus: t } = this.props,
            { node: n } = this;
        e && null != n && t(n);
    }
    componentDidUpdate(e) {
        let { focused: t, onFocus: n } = this.props,
            { node: i } = this;
        null != i && t && !e.focused && n(i);
    }
    handleClick = (e) => {
        e.preventDefault();
        let { onClick: t } = this.props,
            { node: n } = this;
        null != n && t(e, n);
    };
    handleMouseEnter = (e) => {
        let { onMouseEnter: t } = this.props,
            { node: n } = this;
        null != n && t(e, n);
    };
    setRef = (e) => {
        this.node = e;
    };
    render() {
        let { focused: e, children: t, score: n, onContextMenu: r, id: l, "aria-label": a, className: c } = this.props;
        return (0, i.jsxs)(o.D, {
            role: "option",
            id: l,
            "aria-label": a,
            "aria-selected": e,
            focusProps: { enabled: !1 },
            tabIndex: -1,
            innerRef: this.setRef,
            className: s()(Y.Ke, c),
            onClick: this.handleClick,
            onMouseEnter: this.handleMouseEnter,
            onContextMenu: r,
            children: [t, null != n ? (0, i.jsx)("div", { className: Y.fN, children: 0 | n }) : null],
        });
    }
}
class z extends r.Component {
    renderIcon() {
        let { guild: e } = this.props;
        return (0, i.jsx)("div", {
            className: Y._C,
            children: (0, i.jsx)(y.Ay, { tabIndex: -1, guild: e, size: y.Ay.Sizes.MINI, className: Y.$f }),
        });
    }
    renderName() {
        let { guild: e, inlineLabel: t } = this.props;
        return (0, i.jsxs)("div", {
            className: Y.UU,
            children: [
                (0, i.jsx)("span", { className: Y.YW, children: e.name }),
                null != t ? (0, i.jsx)("span", { className: Y.N4, children: t }) : null,
            ],
        });
    }
    renderContent() {
        let { unread: e, children: t } = this.props;
        return (0, i.jsxs)("div", {
            className: e ? Y.XB : Y.xr,
            children: [this.renderIcon(), this.renderName(), (0, i.jsx)("div", { className: Y.Lr, children: t })],
        });
    }
    getAccessibilityLabel() {
        let { guild: e } = this.props;
        return B.intl.formatToPlainString(B.t.WVq3Lr, { name: e.name });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: l, score: s, id: a } = this.props;
        return (0, i.jsx)(K, {
            id: a,
            "aria-label": this.getAccessibilityLabel(),
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: l,
            score: s,
            children: this.renderContent(),
        });
    }
}
class W extends r.Component {
    static defaultProps = { unread: !1 };
    renderIcon() {
        let { channel: e } = this.props,
            t = (0, L.gU)(e);
        if (null == t) return null;
        let n = (0, V.Jg)(e) ?? "";
        return (0, i.jsx)("div", {
            className: Y.zc,
            role: "img",
            "aria-label": n,
            children: (0, i.jsx)(t, { className: Y.Kk, size: "xs", color: "currentColor" }),
        });
    }
    renderName() {
        let e,
            t,
            { mentions: n, category: r, channel: l, isMentionLowImportance: s } = this.props;
        return (
            null != n && n > 0 && (e = (0, i.jsx)(R, { className: Y.qS, value: n, lowImportance: s })),
            null != r && (t = (0, i.jsx)("span", { className: Y.N4, children: (0, O.m1)(r, G.default, w.A) })),
            (0, i.jsxs)("div", {
                className: Y.UU,
                children: [
                    (0, i.jsx)("span", { className: Y.YW, children: (0, O.m1)(l, G.default, w.A) }),
                    e,
                    this.renderVoiceStates(),
                    t,
                ],
            })
        );
    }
    renderVoiceStates() {
        let { voiceStates: e, channel: t } = this.props;
        return null == e
            ? null
            : (0, i.jsx)(M.A, {
                  className: Y.x7,
                  guildId: t.guild_id,
                  users: e.map((e) => {
                      let { user: t } = e;
                      return { user: t };
                  }),
                  max: 4,
              });
    }
    renderContent() {
        let { unread: e, mentions: t, children: n } = this.props;
        return (0, i.jsxs)("div", {
            "aria-hidden": !0,
            className: e || (null != t && t > 0) ? Y.XB : Y.xr,
            children: [this.renderIcon(), this.renderName(), (0, i.jsx)("div", { className: Y.Lr, children: n })],
        });
    }
    getAccessibilityLabel() {
        let { channel: e } = this.props,
            t = P.A.getGuild(this.props.channel.guild_id)?.name,
            n = (0, O.m1)(e, G.default, w.A),
            i = (0, V.Jg)(e);
        return B.intl.formatToPlainString(B.t["Vw/da+"], { name: n, type: i, guild: t });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: l, score: s, id: a } = this.props;
        return (0, i.jsx)(K, {
            id: a,
            "aria-label": this.getAccessibilityLabel(),
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: l,
            score: s,
            children: this.renderContent(),
        });
    }
}
class Z extends r.Component {
    renderIcon() {
        let { channel: e, status: t } = this.props;
        return (0, i.jsx)("div", {
            className: Y.IU,
            children: (0, i.jsx)(c.eu, { src: (0, I.Y)(e), size: u._3.SIZE_20, "aria-hidden": !0, status: t }),
        });
    }
    renderName() {
        let e,
            { mentions: t, channel: n } = this.props;
        return (
            null != t && t > 0 && (e = (0, i.jsx)(R, { className: Y.qS, value: t })),
            (0, i.jsxs)("div", {
                className: Y.UU,
                children: [(0, i.jsx)("span", { className: Y.YW, children: (0, O.m1)(n, G.default, w.A) }), e],
            })
        );
    }
    renderContent() {
        let { mentions: e, children: t } = this.props;
        return (0, i.jsxs)("div", {
            className: null != e && e > 0 ? Y.XB : Y.xr,
            children: [this.renderIcon(), this.renderName(), (0, i.jsx)("div", { className: Y.Lr, children: t })],
        });
    }
    getAccessibilityLabel() {
        let { channel: e, mentions: t } = this.props,
            n = (0, O.m1)(e, G.default, w.A);
        return null != t && t > 0
            ? B.intl.formatToPlainString(B.t.LYdVfN, { name: n, mentions: t })
            : B.intl.formatToPlainString(B.t.lLSbno, { name: n });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: l, score: s, id: a } = this.props;
        return (0, i.jsx)(K, {
            id: a,
            "aria-label": this.getAccessibilityLabel(),
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: l,
            score: s,
            children: this.renderContent(),
        });
    }
}
function q(e, t) {
    let n;
    return (
        ((n = t === e.tag || null == t || "" === t ? e.username : t) === e.username || n === e.id) &&
            (n = w.A.getNickname(e.id) ?? F.Ay.getName(e)),
        n
    );
}
class J extends r.Component {
    renderIcon() {
        let { user: e, status: t, isMobile: n } = this.props;
        return (0, i.jsx)("div", {
            className: Y.zc,
            children: (0, i.jsx)(c.eu, {
                src: e.getAvatarURL(void 0, 20),
                "aria-hidden": !0,
                size: u._3.SIZE_20,
                status: t,
                isMobile: n,
            }),
        });
    }
    getDisplayNickname() {
        return q(this.props.user, this.props.comparator);
    }
    renderName() {
        let e,
            { user: t, mentions: n } = this.props,
            r = this.getDisplayNickname();
        return (
            null != n && n > 0 && (e = (0, i.jsx)(R, { className: Y.qS, value: n })),
            (0, i.jsxs)("div", {
                className: Y.UU,
                children: [
                    (0, i.jsx)("span", { className: Y.YW, children: r }),
                    e,
                    (0, i.jsx)("span", { className: Y.Xh, children: F.Ay.getUserTag(t) }),
                ],
            })
        );
    }
    renderContent() {
        let { children: e, mentions: t } = this.props;
        return (0, i.jsxs)("div", {
            className: null != t && t > 0 ? Y.XB : Y.xr,
            children: [this.renderIcon(), this.renderName(), (0, i.jsx)("div", { className: Y.Lr, children: e })],
        });
    }
    getAccessibilityLabel() {
        let { mentions: e, user: t } = this.props,
            n = this.getDisplayNickname(),
            i = F.Ay.getUserTag(t);
        return null != e && e > 0
            ? B.intl.formatToPlainString(B.t["6b9UrR"], { name: n, id: i, mentions: e })
            : B.intl.formatToPlainString(B.t.GWYOAY, { name: n, id: i });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: l, score: s, id: a } = this.props;
        return (0, i.jsx)(K, {
            id: a,
            "aria-label": this.getAccessibilityLabel(),
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: l,
            score: s,
            children: this.renderContent(),
        });
    }
}
class Q extends r.Component {
    renderContent() {
        let { children: e, application: t } = this.props;
        return (0, i.jsxs)("div", {
            className: Y.xr,
            children: [
                (0, i.jsx)("div", {
                    className: Y.zc,
                    children: (0, i.jsx)(D.A, { tabIndex: -1, className: Y.Gt, game: t, size: Y.D0 }),
                }),
                t.name,
                (0, i.jsx)("div", { className: Y.Lr, children: e }),
            ],
        });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, focused: r, id: l } = this.props;
        return (0, i.jsx)(K, {
            id: l,
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            focused: r,
            children: this.renderContent(),
        });
    }
}
function X(e) {
    let { game: t, onMouseEnter: n, onClick: r, onFocus: l, focused: s, id: a, inlineLabel: o, children: c } = e;
    return (0, i.jsx)(K, {
        id: a,
        onMouseEnter: n,
        onClick: r,
        onFocus: l,
        focused: s,
        children: (0, i.jsxs)("div", {
            className: Y.xr,
            children: [
                (0, i.jsx)("div", {
                    className: Y.zc,
                    children: (0, i.jsx)(j.A, { game: t, iconClassName: Y.bN, withBackground: !0 }),
                }),
                (0, i.jsxs)("div", {
                    className: Y.UU,
                    children: [
                        (0, i.jsx)("span", { className: Y.YW, children: t.name }),
                        null != o ? (0, i.jsx)("span", { className: Y.N4, children: o }) : null,
                    ],
                }),
                (0, i.jsx)("div", { className: Y.Lr, children: c }),
            ],
        }),
    });
}
class $ extends r.Component {
    render() {
        return (0, i.jsx)("div", {
            className: Y.__invalid_resultDefault,
            children: (0, i.jsx)("div", {
                className: Y.xr,
                children: (0, i.jsx)("div", { className: Y.wx, children: this.props.children }),
            }),
        });
    }
}
function ee(e) {
    if (null != e.inviteCode) return { label: B.intl.string(B.t.w6QG3F), Icon: d.MagicDoorIcon };
    let t = (0, k.vu)(e.path);
    return null == t || void 0 === t.messageId
        ? { label: B.intl.string(B.t.qbSCqj), Icon: h.LinkIcon }
        : (0, k.r9)(t)
          ? { label: B.intl.string(B.t["6Fd/j1"]), Icon: _.ChatArrowRightIcon }
          : { label: B.intl.string(B.t.jQRwp4), Icon: A.LockIcon };
}
class et extends r.Component {
    renderContent() {
        let { link: e, children: t } = this.props,
            { label: n, Icon: r } = ee(e);
        return (0, i.jsxs)("div", {
            className: Y.xr,
            children: [
                (0, i.jsx)("div", { className: Y.zc, children: (0, i.jsx)(r, { size: "xs", color: "currentColor" }) }),
                n,
                (0, i.jsx)("div", { className: Y.Lr, children: t }),
            ],
        });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: l, score: s, id: a } = this.props;
        return (0, i.jsx)(K, {
            id: a,
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: l,
            score: s,
            children: this.renderContent(),
        });
    }
}
function en(e) {
    switch (e.type) {
        case S.t1.SHOP:
            return { label: B.intl.string(B.t.pWG4ze), Icon: C.ShopIcon };
        case S.t1.SHOP_ORBS_TAB:
            return { label: B.intl.string(B.t.fG3RIg), Icon: C.ShopIcon };
        case S.t1.QUEST_ORBS:
            return { label: `${B.intl.string(B.t.ElYQFS)} ${B.intl.string(B.t.JALI2K)}`, Icon: E.QuestsIcon };
        case S.t1.NITRO_HOME:
            return { label: B.intl.string(B.t.Ipxkog), Icon: f.NitroWheelIcon };
        case S.t1.QUEST_HOME:
            return { label: B.intl.string(B.t.JALI2K), Icon: E.QuestsIcon };
        case S.t1.APPS_HOME:
            return { label: B.intl.string(B.t.PHjkRE), Icon: g.AppsIcon };
        case S.t1.SETTINGS:
            return { label: e.label ?? B.intl.string(B.t["3D5yo/"]), Icon: p.SettingsIcon };
        case S.t1.PLAYGROUND:
            return { label: e.label ?? `${e.collectionId} Playground`, Icon: e.IconComponent ?? m.PotionIcon };
        case S.t1.CONJURE_HOME:
            return { label: B.intl.string(H.default.uk6jhJ), Icon: T.MagicWandIcon };
        case S.t1.CONJURE_PROJECT:
            return { label: e.label ?? B.intl.string(H.default.r1LjAe), Icon: T.MagicWandIcon };
        default:
            return { label: e.id, Icon: h.LinkIcon };
    }
}
function ei(e) {
    let {
            navigationRecord: t,
            children: n,
            onMouseEnter: r,
            onClick: l,
            onFocus: s,
            onContextMenu: o,
            focused: c,
            score: u,
            id: d,
        } = e,
        { project: h, guildName: _ } = (0, a.cf)(
            [b.Ay, P.A],
            () => {
                let e = null != t.projectId ? b.Ay.getProject(t.projectId) : null,
                    n = (0, v.fL)(e);
                return { project: e, guildName: null != n ? (P.A.getGuild(n)?.name ?? null) : null };
            },
            [t.projectId],
        ),
        A = h?.name ?? t.label ?? B.intl.string(H.default.r1LjAe),
        C = B.intl.string(H.default.r1LjAe),
        E = _ ?? B.intl.string(H.default.KxFFKT),
        f = `${A}, ${C}, ${E}`;
    return (0, i.jsx)(K, {
        id: d,
        "aria-label": f,
        onMouseEnter: r,
        onClick: l,
        onFocus: s,
        onContextMenu: o,
        focused: c,
        score: u,
        children: (0, i.jsxs)("div", {
            "aria-hidden": !0,
            className: Y.xr,
            children: [
                (0, i.jsx)("div", {
                    className: Y.zc,
                    children:
                        null != h
                            ? (0, i.jsx)(U.A, { project: h, size: "header" })
                            : (0, i.jsx)(T.MagicWandIcon, { size: "xs", color: "currentColor" }),
                }),
                (0, i.jsxs)("div", {
                    className: Y.UU,
                    children: [
                        (0, i.jsx)("span", { className: Y.YW, children: A }),
                        (0, i.jsx)("span", { className: Y.N4, children: C }),
                    ],
                }),
                (0, i.jsx)("div", {
                    className: Y.Lr,
                    children:
                        n ??
                        (0, i.jsx)(N.E, { variant: "body-sm/medium", color: "text-muted", lineClamp: 1, children: E }),
                }),
            ],
        }),
    });
}
class er extends r.Component {
    renderContent() {
        let { navigationRecord: e, children: t } = this.props,
            { label: n, Icon: r } = en(e),
            l = (0, i.jsx)(r, { size: "xs", color: "currentColor" });
        return (0, i.jsxs)("div", {
            className: Y.xr,
            children: [
                (0, i.jsx)("div", { className: Y.zc, children: l }),
                (0, i.jsx)("div", { className: Y.UU, children: n }),
                (0, i.jsx)("div", { className: Y.Lr, children: t }),
            ],
        });
    }
    render() {
        if (this.props.navigationRecord.type === S.t1.CONJURE_PROJECT) return (0, i.jsx)(ei, { ...this.props });
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: l, score: s, id: a } = this.props;
        return (0, i.jsx)(K, {
            id: a,
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: l,
            score: s,
            children: this.renderContent(),
        });
    }
}
