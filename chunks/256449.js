(n(321073), n(667532));
var l = n(582128),
    i = n(855986),
    s = n(931991),
    r = n(683973),
    o = n(253932),
    a = n(71393),
    c = n(967198),
    u = n(711014),
    d = n(287809),
    m = n(473145),
    f = n(488926),
    g = n(361670),
    h = n(631576),
    E = n(931959),
    p = n(898578),
    I = n(832628),
    A = n(378058),
    y = n(652215),
    x = n(146587);
function S() {
    l.useEffect(() => {
        (0, h.YB)();
    }, []);
}
let C = [];
function _() {
    let e = (0, r.k)();
    return e.favoriteStickers?.stickerIds ?? C;
}
function j() {
    let e = _();
    return (0, i.yK)(
        [p.A],
        () => e.map((e) => p.A.getStickerById(e)).filter((e) => null != e && (!(0, A.Xw)(e) || (0, A.Y4)(e))),
        [e],
    );
}
n.d(
    t,
    {},
    {
        Gc: j,
        Sr: function (e) {
            S();
            let t = (0, i.bG)([p.A], () => p.A.hasLoadedStickerPacks);
            l.useEffect(() => {
                t && null == p.A.getStickerPack(e) && (0, h.zk)(e);
            }, [e, t]);
        },
        Th: function (e) {
            let t = o.S0.useSetting();
            return (0, A.Qn)(t, e);
        },
        UT: function () {
            let e,
                t,
                n =
                    ((e = (0, r.k)()),
                    (t = C),
                    e?.stickerFrecency?.stickers != null && (t = Object.keys(e?.stickerFrecency?.stickers)),
                    t);
            return (0, i.yK)([p.A], () => n.map((e) => p.A.getStickerById(e)).filter((e) => void 0 !== e), [n]);
        },
        XQ: S,
        ZO: function (e) {
            return !0;
        },
        Zq: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                n = (0, i.bG)([p.A], () => p.A.getStickerById(e.id)),
                [s, r] = l.useState(!0),
                [o, a] = l.useState(!1),
                c = (0, A.Xw)(e) || (0, A.FD)(e),
                u = {
                    hasFetched: o,
                    isReturnable: c,
                    renderableSticker: e,
                    shouldFetch: s,
                    stickersStoreDefinition: n,
                },
                d = l.useRef(u);
            return (l.useEffect(() => {
                d.current = u;
            }),
            l.useEffect(() => {
                (async () => {
                    let {
                        hasFetched: e,
                        isReturnable: n,
                        renderableSticker: l,
                        shouldFetch: i,
                        stickersStoreDefinition: s,
                    } = d.current;
                    if (t && !n && null == s && i && !e) {
                        r(!1);
                        try {
                            await (0, h.AO)(l.id);
                        } catch {}
                        a(!0);
                    }
                })();
            }, [t]),
            c)
                ? [e, o]
                : [n ?? null, o];
        },
        _c: function (e) {
            let {
                collapsedStickersCategories: t,
                filteredStickers: n,
                listPaddingRight: i = 0,
                listWidth: r = 0,
                stickerNodeMargin: o = 0,
                stickerNodeWidth: u,
                stickersCategories: d,
                collapsePremiumSearchSection: f = !1,
            } = e;
            return l.useMemo(() => {
                let e = Math.floor((r - i + o) / (u + o)),
                    l = Math.floor(Math.max(o, (r - i - u * e) / (e - 1))),
                    g = [],
                    h = [],
                    E = [],
                    p = 0,
                    y = 0,
                    S = 0;
                if (0 !== r) {
                    function C(t, n) {
                        let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                            i = (0, A.Xw)(t[0]) ? a.A.getGuild(t[0].guild_id) : void 0,
                            { canCreateExpressions: r } = (0, s.ie)(i),
                            o = c.A.getGuildId(),
                            u = d.findIndex((e) => e.type === I.Z2.FAVORITE),
                            f = d.findIndex((e) => e.type === I.Z2.RECENT),
                            C = t.length;
                        null != i && o === i.id && r && t.length < (0, m.aG)(i.premiumTier) && C++;
                        let _ = Math.ceil(C / e);
                        h[y] = l ? 0 : _;
                        for (let s = 0; s < _; s++) {
                            let r = s * e,
                                o = r + e,
                                a = t
                                    .slice(r, o)
                                    .map((e, t) => ({
                                        type: I.op.STICKER,
                                        sticker: e,
                                        packId: (0, A.FD)(e) ? e.pack_id : "TODO - fix",
                                        gridSectionIndex: y,
                                        rowIndex: p,
                                        columnIndex: t,
                                        visibleRowIndex: S,
                                        category: n,
                                    }));
                            (y > f &&
                                y > u &&
                                null != i &&
                                C > t.length &&
                                a.push({
                                    type: I.op.CREATE_STICKER,
                                    guild_id: i.id,
                                    name: x.intl.string(x.t["UwF+Cw"]),
                                    gridSectionIndex: y,
                                    rowIndex: p,
                                    columnIndex: a.length,
                                    visibleRowIndex: S,
                                }),
                                l || (S++, E.push(a), g.push(a.length)),
                                p++);
                        }
                        y++;
                    }
                    if (null == n)
                        for (let e of d)
                            e.stickers.length > 0
                                ? (p++, C(e.stickers, e.type, t?.has(e.id) === !0))
                                : e.type === I.Z2.EMPTY_GUILD_UPSELL && ((h[y] = 0), y++);
                    else
                        (n.sendable.length > 0 && C(n.sendable, I.Z2.SEARCH_RESULTS),
                            n.sendableWithPremium.length > 0 && C(n.sendableWithPremium, I.Z2.SEARCH_RESULTS, f));
                }
                return { rowCount: p, rowCountBySection: h, stickersGrid: E, gutterWidth: l, columnCounts: g };
            }, [t, n, i, r, o, u, d, f]);
        },
        ln: _,
        pD: function (e) {
            let t = (function (e) {
                let t,
                    n,
                    r,
                    o = j(),
                    { packs: c, frequentlyUsedStickers: m } = (0, i.cf)(
                        [p.A, E.A],
                        () => ({
                            packs: p.A.getPremiumPacks(),
                            frequentlyUsedStickers: E.A.stickerFrecencyWithoutFetchingLatest.frequently,
                        }),
                        [],
                    ),
                    h = (0, i.bG)([d.default], () => d.default.getCurrentUser()),
                    S =
                        ((t = (0, i.bG)([p.A], () => p.A.getAllGuildStickers())),
                        (n = (0, i.yK)(
                            [u.Ay, a.A],
                            () => {
                                let e = u.Ay.getFlattenedGuildIds(),
                                    t = [];
                                return (
                                    e.forEach((e) => {
                                        let n = a.A.getGuild(e);
                                        null != n && t.push(n);
                                    }),
                                    t
                                );
                            },
                            [],
                        )),
                        (r = (0, i.bG)([d.default], () => d.default.getCurrentUser())),
                        l.useMemo(() => {
                            let l = [];
                            for (let { name: e, id: i } of n) {
                                let n = t.get(i);
                                null != n &&
                                    0 !== n.length &&
                                    l.push({ type: I.Z2.GUILD, id: i, name: e, stickers: n });
                            }
                            if (e?.getGuildId() != null) {
                                let t = a.A.getGuild(e.getGuildId()),
                                    { canManageAllExpressions: n } = (0, s.ie)(t),
                                    i = l.findIndex((t) => t.id === e.getGuildId());
                                (i >= 1
                                    ? l.unshift(l.splice(i, 1)[0])
                                    : -1 === i &&
                                      null != t &&
                                      n &&
                                      l.unshift({
                                          type: I.Z2.EMPTY_GUILD_UPSELL,
                                          id: t.id,
                                          name: t.name,
                                          stickers: [],
                                      }),
                                    null == r ||
                                        f.$3({ permission: y.xBc.USE_EXTERNAL_EMOJIS, user: r, context: e }) ||
                                        (l = l.filter((t) => t.id === e.getGuildId())));
                            }
                            return l;
                        }, [t, n, r, e]));
                return l.useMemo(() => {
                    let t = c.map(A.T5);
                    return [
                        { type: I.Z2.FAVORITE, id: I.Z2.FAVORITE, name: x.intl.string(x.t.y3LQCG), stickers: o },
                        {
                            type: I.Z2.RECENT,
                            id: I.Z2.RECENT,
                            name: x.intl.string(x.t["6hjpXW"]),
                            stickers:
                                m?.filter((t) =>
                                    (0, A.Xw)(t)
                                        ? (p.A.getStickersByGuildId(t.guild_id)?.some((e) => e.id === t.id) ?? !1) &&
                                          (0, g.W$)(t, h, e) !== g.Ux.NONSENDABLE
                                        : (0, A.FD)(t)
                                          ? c.some((e) => e.id === t.pack_id)
                                          : void 0,
                                ) ?? [],
                        },
                        ...S,
                        ...t,
                    ];
                }, [c, o, m, S, h, e]);
            })(e);
            return l.useMemo(
                () => t.filter((e) => e.type === I.Z2.EMPTY_GUILD_UPSELL || e.stickers.length > 0, []),
                [t],
            );
        },
    },
);
