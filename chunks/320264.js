n.d(t, {
    lg: () => Y,
    c3: () => G,
    IH: () => K,
    nG: () => F,
    OS: () => V,
    Y9: () => z,
    vw: () => Q,
    N_: () => Z,
    Q7: () => P,
    KJ: () => H,
    TT: () => q,
    Jv: () => W,
    M2: () => B,
});
var i = n(477900),
    r = n(582128),
    s = n(503698),
    l = n.n(s),
    a = n(939249),
    o = n(97808),
    c = n(778712),
    d = n(685761),
    u = n(173936),
    h = n(99677),
    C = n(194261),
    E = n(34188),
    A = n(577473),
    _ = n(403581),
    T = n(323384),
    p = n(625903),
    g = n(659421),
    f = n(329308),
    m = n(571694),
    N = n(47167),
    I = n(713654),
    S = n(62986);
let O = function (e) {
    let { value: t = 0, text: n, className: r, lowImportance: s, ...a } = e;
    return null != n
        ? (0, i.jsx)("div", { className: l()(S.i, r, s && S.H), ...a, children: n })
        : t > 0
          ? (0, i.jsx)("div", { className: l()(S.i, r, s && S.H), ...a, children: t })
          : null;
};
var L = n(769015),
    U = n(106191),
    x = n(682163),
    v = n(376943),
    R = n(636585),
    b = n(71393),
    D = n(994500),
    y = n(287809),
    j = n(147036),
    k = n(427262),
    M = n(146587),
    w = n(445388);
class P extends r.PureComponent {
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
        let { focused: e, children: t, score: n, onContextMenu: r, id: s, "aria-label": o, className: c } = this.props;
        return (0, i.jsxs)(a.D, {
            role: "option",
            id: s,
            "aria-label": o,
            "aria-selected": e,
            focusProps: { enabled: !1 },
            tabIndex: -1,
            innerRef: this.setRef,
            className: l()(w.Ke, c),
            onClick: this.handleClick,
            onMouseEnter: this.handleMouseEnter,
            onContextMenu: r,
            children: [t, null != n ? (0, i.jsx)("div", { className: w.fN, children: 0 | n }) : null],
        });
    }
}
class V extends r.Component {
    renderIcon() {
        let { guild: e } = this.props;
        return (0, i.jsx)("div", {
            className: w._C,
            children: (0, i.jsx)(x.Ay, { tabIndex: -1, guild: e, size: x.Ay.Sizes.MINI, className: w.$f }),
        });
    }
    renderName() {
        let { guild: e, inlineLabel: t } = this.props;
        return (0, i.jsxs)("div", {
            className: w.UU,
            children: [
                (0, i.jsx)("span", { className: w.YW, children: e.name }),
                null != t ? (0, i.jsx)("span", { className: w.N4, children: t }) : null,
            ],
        });
    }
    renderContent() {
        let { unread: e, children: t } = this.props;
        return (0, i.jsxs)("div", {
            className: e ? w.XB : w.xr,
            children: [this.renderIcon(), this.renderName(), (0, i.jsx)("div", { className: w.Lr, children: t })],
        });
    }
    getAccessibilityLabel() {
        let { guild: e } = this.props;
        return M.intl.formatToPlainString(M.t.WVq3Lr, { name: e.name });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: s, score: l, id: a } = this.props;
        return (0, i.jsx)(P, {
            id: a,
            "aria-label": this.getAccessibilityLabel(),
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: s,
            score: l,
            children: this.renderContent(),
        });
    }
}
class G extends r.Component {
    static defaultProps = { unread: !1 };
    renderIcon() {
        let { channel: e } = this.props,
            t = (0, I.gU)(e);
        if (null == t) return null;
        let n = (0, j.Jg)(e) ?? "";
        return (0, i.jsx)("div", {
            className: w.zc,
            role: "img",
            "aria-label": n,
            children: (0, i.jsx)(t, { className: w.Kk, size: "xs", color: "currentColor" }),
        });
    }
    renderName() {
        let e,
            t,
            { mentions: n, category: r, channel: s, isMentionLowImportance: l } = this.props;
        return (
            null != n && n > 0 && (e = (0, i.jsx)(O, { className: w.qS, value: n, lowImportance: l })),
            null != r && (t = (0, i.jsx)("span", { className: w.N4, children: (0, N.m1)(r, y.default, D.A) })),
            (0, i.jsxs)("div", {
                className: w.UU,
                children: [
                    (0, i.jsx)("span", { className: w.YW, children: (0, N.m1)(s, y.default, D.A) }),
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
            : (0, i.jsx)(R.A, {
                  className: w.x7,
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
            className: e || (null != t && t > 0) ? w.XB : w.xr,
            children: [this.renderIcon(), this.renderName(), (0, i.jsx)("div", { className: w.Lr, children: n })],
        });
    }
    getAccessibilityLabel() {
        let { channel: e } = this.props,
            t = b.A.getGuild(this.props.channel.guild_id)?.name,
            n = (0, N.m1)(e, y.default, D.A),
            i = (0, j.Jg)(e);
        return M.intl.formatToPlainString(M.t["Vw/da+"], { name: n, type: i, guild: t });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: s, score: l, id: a } = this.props;
        return (0, i.jsx)(P, {
            id: a,
            "aria-label": this.getAccessibilityLabel(),
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: s,
            score: l,
            children: this.renderContent(),
        });
    }
}
class F extends r.Component {
    renderIcon() {
        let { channel: e, status: t } = this.props;
        return (0, i.jsx)("div", {
            className: w.IU,
            children: (0, i.jsx)(o.eu, { src: (0, m.Y)(e), size: c._3.SIZE_20, "aria-hidden": !0, status: t }),
        });
    }
    renderName() {
        let e,
            { mentions: t, channel: n } = this.props;
        return (
            null != t && t > 0 && (e = (0, i.jsx)(O, { className: w.qS, value: t })),
            (0, i.jsxs)("div", {
                className: w.UU,
                children: [(0, i.jsx)("span", { className: w.YW, children: (0, N.m1)(n, y.default, D.A) }), e],
            })
        );
    }
    renderContent() {
        let { mentions: e, children: t } = this.props;
        return (0, i.jsxs)("div", {
            className: null != e && e > 0 ? w.XB : w.xr,
            children: [this.renderIcon(), this.renderName(), (0, i.jsx)("div", { className: w.Lr, children: t })],
        });
    }
    getAccessibilityLabel() {
        let { channel: e, mentions: t } = this.props,
            n = (0, N.m1)(e, y.default, D.A);
        return null != t && t > 0
            ? M.intl.formatToPlainString(M.t.LYdVfN, { name: n, mentions: t })
            : M.intl.formatToPlainString(M.t.lLSbno, { name: n });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: s, score: l, id: a } = this.props;
        return (0, i.jsx)(P, {
            id: a,
            "aria-label": this.getAccessibilityLabel(),
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: s,
            score: l,
            children: this.renderContent(),
        });
    }
}
function B(e, t) {
    let n;
    return (
        ((n = t === e.tag || null == t || "" === t ? e.username : t) === e.username || n === e.id) &&
            (n = D.A.getNickname(e.id) ?? k.Ay.getName(e)),
        n
    );
}
class H extends r.Component {
    renderIcon() {
        let { user: e, status: t, isMobile: n } = this.props;
        return (0, i.jsx)("div", {
            className: w.zc,
            children: (0, i.jsx)(o.eu, {
                src: e.getAvatarURL(void 0, 20),
                "aria-hidden": !0,
                size: c._3.SIZE_20,
                status: t,
                isMobile: n,
            }),
        });
    }
    getDisplayNickname() {
        return B(this.props.user, this.props.comparator);
    }
    renderName() {
        let e,
            { user: t, mentions: n } = this.props,
            r = this.getDisplayNickname();
        return (
            null != n && n > 0 && (e = (0, i.jsx)(O, { className: w.qS, value: n })),
            (0, i.jsxs)("div", {
                className: w.UU,
                children: [
                    (0, i.jsx)("span", { className: w.YW, children: r }),
                    e,
                    (0, i.jsx)("span", { className: w.Xh, children: k.Ay.getUserTag(t) }),
                ],
            })
        );
    }
    renderContent() {
        let { children: e, mentions: t } = this.props;
        return (0, i.jsxs)("div", {
            className: null != t && t > 0 ? w.XB : w.xr,
            children: [this.renderIcon(), this.renderName(), (0, i.jsx)("div", { className: w.Lr, children: e })],
        });
    }
    getAccessibilityLabel() {
        let { mentions: e, user: t } = this.props,
            n = this.getDisplayNickname(),
            i = k.Ay.getUserTag(t);
        return null != e && e > 0
            ? M.intl.formatToPlainString(M.t["6b9UrR"], { name: n, id: i, mentions: e })
            : M.intl.formatToPlainString(M.t.GWYOAY, { name: n, id: i });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: s, score: l, id: a } = this.props;
        return (0, i.jsx)(P, {
            id: a,
            "aria-label": this.getAccessibilityLabel(),
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: s,
            score: l,
            children: this.renderContent(),
        });
    }
}
class Y extends r.Component {
    renderContent() {
        let { children: e, application: t } = this.props;
        return (0, i.jsxs)("div", {
            className: w.xr,
            children: [
                (0, i.jsx)("div", {
                    className: w.zc,
                    children: (0, i.jsx)(L.A, { tabIndex: -1, className: w.Gt, game: t, size: w.D0 }),
                }),
                t.name,
                (0, i.jsx)("div", { className: w.Lr, children: e }),
            ],
        });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, focused: r, id: s } = this.props;
        return (0, i.jsx)(P, {
            id: s,
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            focused: r,
            children: this.renderContent(),
        });
    }
}
function K(e) {
    let { game: t, onMouseEnter: n, onClick: r, onFocus: s, focused: l, id: a, inlineLabel: o, children: c } = e;
    return (0, i.jsx)(P, {
        id: a,
        onMouseEnter: n,
        onClick: r,
        onFocus: s,
        focused: l,
        children: (0, i.jsxs)("div", {
            className: w.xr,
            children: [
                (0, i.jsx)("div", {
                    className: w.zc,
                    children: (0, i.jsx)(U.A, { game: t, iconClassName: w.bN, withBackground: !0 }),
                }),
                (0, i.jsxs)("div", {
                    className: w.UU,
                    children: [
                        (0, i.jsx)("span", { className: w.YW, children: t.name }),
                        null != o ? (0, i.jsx)("span", { className: w.N4, children: o }) : null,
                    ],
                }),
                (0, i.jsx)("div", { className: w.Lr, children: c }),
            ],
        }),
    });
}
class z extends r.Component {
    render() {
        return (0, i.jsx)("div", {
            className: w.__invalid_resultDefault,
            children: (0, i.jsx)("div", {
                className: w.xr,
                children: (0, i.jsx)("div", { className: w.wx, children: this.props.children }),
            }),
        });
    }
}
function W(e) {
    if (null != e.inviteCode) return { label: M.intl.string(M.t.w6QG3F), Icon: d.MagicDoorIcon };
    let t = (0, v.vu)(e.path);
    return null == t || void 0 === t.messageId
        ? { label: M.intl.string(M.t.qbSCqj), Icon: u.LinkIcon }
        : (0, v.r9)(t)
          ? { label: M.intl.string(M.t["6Fd/j1"]), Icon: h.ChatArrowRightIcon }
          : { label: M.intl.string(M.t.jQRwp4), Icon: C.LockIcon };
}
class Z extends r.Component {
    renderContent() {
        let { link: e, children: t } = this.props,
            { label: n, Icon: r } = W(e);
        return (0, i.jsxs)("div", {
            className: w.xr,
            children: [
                (0, i.jsx)("div", { className: w.zc, children: (0, i.jsx)(r, { size: "xs", color: "currentColor" }) }),
                n,
                (0, i.jsx)("div", { className: w.Lr, children: t }),
            ],
        });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: s, score: l, id: a } = this.props;
        return (0, i.jsx)(P, {
            id: a,
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: s,
            score: l,
            children: this.renderContent(),
        });
    }
}
function q(e) {
    switch (e.type) {
        case f.t1.SHOP:
            return { label: M.intl.string(M.t.pWG4ze), Icon: E.ShopIcon };
        case f.t1.SHOP_ORBS_TAB:
            return { label: M.intl.string(M.t.fG3RIg), Icon: E.ShopIcon };
        case f.t1.QUEST_ORBS:
            return { label: `${M.intl.string(M.t.ElYQFS)} ${M.intl.string(M.t.JALI2K)}`, Icon: A.QuestsIcon };
        case f.t1.NITRO_HOME:
            return { label: M.intl.string(M.t.Ipxkog), Icon: _.NitroWheelIcon };
        case f.t1.QUEST_HOME:
            return { label: M.intl.string(M.t.JALI2K), Icon: A.QuestsIcon };
        case f.t1.APPS_HOME:
            return { label: M.intl.string(M.t.PHjkRE), Icon: T.AppsIcon };
        case f.t1.SETTINGS:
            return { label: e.label ?? M.intl.string(M.t["3D5yo/"]), Icon: p.SettingsIcon };
        case f.t1.PLAYGROUND:
            return { label: e.label ?? `${e.collectionId} Playground`, Icon: e.IconComponent ?? g.PotionIcon };
        default:
            return { label: e.id, Icon: u.LinkIcon };
    }
}
class Q extends r.Component {
    renderContent() {
        let { navigationRecord: e, children: t } = this.props,
            { label: n, Icon: r } = q(e),
            s = (0, i.jsx)(r, { size: "xs", color: "currentColor" });
        return (0, i.jsxs)("div", {
            className: w.xr,
            children: [
                (0, i.jsx)("div", { className: w.zc, children: s }),
                (0, i.jsx)("div", { className: w.UU, children: n }),
                (0, i.jsx)("div", { className: w.Lr, children: t }),
            ],
        });
    }
    render() {
        let { onMouseEnter: e, onClick: t, onFocus: n, onContextMenu: r, focused: s, score: l, id: a } = this.props;
        return (0, i.jsx)(P, {
            id: a,
            onMouseEnter: e,
            onClick: t,
            onFocus: n,
            onContextMenu: r,
            focused: s,
            score: l,
            children: this.renderContent(),
        });
    }
}
