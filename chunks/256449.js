(n(321073), n(667532));
var i = n(582128),
    l = n(855986),
    s = n(931991),
    r = n(683973),
    a = n(253932),
    o = n(71393),
    c = n(967198),
    u = n(711014),
    d = n(287809),
    m = n(473145),
    f = n(488926),
    h = n(361670),
    g = n(631576),
    E = n(931959),
    p = n(898578),
    I = n(832628),
    A = n(378058),
    y = n(652215),
    x = n(792996);
function j() {
    i.useEffect(() => {
        (0, g.YB)();
    }, []);
}
let N = [];
function C() {
    let e = (0, r.k)();
    return e.favoriteStickers?.stickerIds ?? N;
}
function S() {
    let e = C();
    return (0, l.yK)(
        [p.A],
        () => e.map((e) => p.A.getStickerById(e)).filter((e) => null != e && (!(0, A.Xw)(e) || (0, A.Y4)(e))),
        [e],
    );
}
n.d(
    t,
    {},
    {
        Gc: S,
        Sr: function (e) {
            j();
            let t = (0, l.bG)([p.A], () => p.A.hasLoadedStickerPacks);
            i.useEffect(() => {
                t && null == p.A.getStickerPack(e) && (0, g.zk)(e);
            }, [e, t]);
        },
        Th: function (e) {
            let t = a.S0.useSetting();
            return (0, A.Qn)(t, e);
        },
        UT: function () {
            let e,
                t,
                n =
                    ((e = (0, r.k)()),
                    (t = N),
                    e?.stickerFrecency?.stickers != null && (t = Object.keys(e?.stickerFrecency?.stickers)),
                    t);
            return (0, l.yK)([p.A], () => n.map((e) => p.A.getStickerById(e)).filter((e) => void 0 !== e), [n]);
        },
        XQ: j,
        ZO: function (e) {
            return !0;
        },
        Zq: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                n = (0, l.bG)([p.A], () => p.A.getStickerById(e.id)),
                [s, r] = i.useState(!0),
                [a, o] = i.useState(!1),
                c = (0, A.Xw)(e) || (0, A.FD)(e),
                u = {
                    hasFetched: a,
                    isReturnable: c,
                    renderableSticker: e,
                    shouldFetch: s,
                    stickersStoreDefinition: n,
                },
                d = i.useRef(u);
            return (i.useEffect(() => {
                d.current = u;
            }),
            i.useEffect(() => {
                (async () => {
                    let {
                        hasFetched: e,
                        isReturnable: n,
                        renderableSticker: i,
                        shouldFetch: l,
                        stickersStoreDefinition: s,
                    } = d.current;
                    if (t && !n && null == s && l && !e) {
                        r(!1);
                        try {
                            await (0, g.AO)(i.id);
                        } catch {}
                        o(!0);
                    }
                })();
            }, [t]),
            c)
                ? [e, a]
                : [n ?? null, a];
        },
        _c: function (e) {
            let {
                collapsedStickersCategories: t,
                filteredStickers: n,
                listPaddingRight: l = 0,
                listWidth: r = 0,
                stickerNodeMargin: a = 0,
                stickerNodeWidth: u,
                stickersCategories: d,
                collapsePremiumSearchSection: f = !1,
            } = e;
            return i.useMemo(() => {
                let e = Math.floor((r - l + a) / (u + a)),
                    i = Math.floor(Math.max(a, (r - l - u * e) / (e - 1))),
                    h = [],
                    g = [],
                    E = [],
                    p = 0,
                    y = 0,
                    j = 0;
                if (0 !== r) {
                    function N(t, n) {
                        let i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                            l = (0, A.Xw)(t[0]) ? o.A.getGuild(t[0].guild_id) : void 0,
                            { canCreateExpressions: r } = (0, s.ie)(l),
                            a = c.A.getGuildId(),
                            u = d.findIndex((e) => e.type === I.Z2.FAVORITE),
                            f = d.findIndex((e) => e.type === I.Z2.RECENT),
                            N = t.length;
                        null != l && a === l.id && r && t.length < (0, m.aG)(l.premiumTier) && N++;
                        let C = Math.ceil(N / e);
                        g[y] = i ? 0 : C;
                        for (let s = 0; s < C; s++) {
                            let r = s * e,
                                a = r + e,
                                o = t
                                    .slice(r, a)
                                    .map((e, t) => ({
                                        type: I.op.STICKER,
                                        sticker: e,
                                        packId: (0, A.FD)(e) ? e.pack_id : "TODO - fix",
                                        gridSectionIndex: y,
                                        rowIndex: p,
                                        columnIndex: t,
                                        visibleRowIndex: j,
                                        category: n,
                                    }));
                            (y > f &&
                                y > u &&
                                null != l &&
                                N > t.length &&
                                o.push({
                                    type: I.op.CREATE_STICKER,
                                    guild_id: l.id,
                                    name: x.intl.string(x.t["UwF+Cw"]),
                                    gridSectionIndex: y,
                                    rowIndex: p,
                                    columnIndex: o.length,
                                    visibleRowIndex: j,
                                }),
                                i || (j++, E.push(o), h.push(o.length)),
                                p++);
                        }
                        y++;
                    }
                    if (null == n)
                        for (let e of d)
                            e.stickers.length > 0
                                ? (p++, N(e.stickers, e.type, t?.has(e.id) === !0))
                                : e.type === I.Z2.EMPTY_GUILD_UPSELL && ((g[y] = 0), y++);
                    else
                        (n.sendable.length > 0 && N(n.sendable, I.Z2.SEARCH_RESULTS),
                            n.sendableWithPremium.length > 0 && N(n.sendableWithPremium, I.Z2.SEARCH_RESULTS, f));
                }
                return { rowCount: p, rowCountBySection: g, stickersGrid: E, gutterWidth: i, columnCounts: h };
            }, [t, n, l, r, a, u, d, f]);
        },
        ln: C,
        pD: function (e) {
            let t = (function (e) {
                let t,
                    n,
                    r,
                    a = S(),
                    { packs: c, frequentlyUsedStickers: m } = (0, l.cf)(
                        [p.A, E.A],
                        () => ({
                            packs: p.A.getPremiumPacks(),
                            frequentlyUsedStickers: E.A.stickerFrecencyWithoutFetchingLatest.frequently,
                        }),
                        [],
                    ),
                    g = (0, l.bG)([d.default], () => d.default.getCurrentUser()),
                    j =
                        ((t = (0, l.bG)([p.A], () => p.A.getAllGuildStickers())),
                        (n = (0, l.yK)(
                            [u.Ay, o.A],
                            () => {
                                let e = u.Ay.getFlattenedGuildIds(),
                                    t = [];
                                return (
                                    e.forEach((e) => {
                                        let n = o.A.getGuild(e);
                                        null != n && t.push(n);
                                    }),
                                    t
                                );
                            },
                            [],
                        )),
                        (r = (0, l.bG)([d.default], () => d.default.getCurrentUser())),
                        i.useMemo(() => {
                            let i = [];
                            for (let { name: e, id: l } of n) {
                                let n = t.get(l);
                                null != n &&
                                    0 !== n.length &&
                                    i.push({ type: I.Z2.GUILD, id: l, name: e, stickers: n });
                            }
                            if (e?.getGuildId() != null) {
                                let t = o.A.getGuild(e.getGuildId()),
                                    { canManageAllExpressions: n } = (0, s.ie)(t),
                                    l = i.findIndex((t) => t.id === e.getGuildId());
                                (l >= 1
                                    ? i.unshift(i.splice(l, 1)[0])
                                    : -1 === l &&
                                      null != t &&
                                      n &&
                                      i.unshift({
                                          type: I.Z2.EMPTY_GUILD_UPSELL,
                                          id: t.id,
                                          name: t.name,
                                          stickers: [],
                                      }),
                                    null == r ||
                                        f.$3({ permission: y.xBc.USE_EXTERNAL_EMOJIS, user: r, context: e }) ||
                                        (i = i.filter((t) => t.id === e.getGuildId())));
                            }
                            return i;
                        }, [t, n, r, e]));
                return i.useMemo(() => {
                    let t = c.map(A.T5);
                    return [
                        { type: I.Z2.FAVORITE, id: I.Z2.FAVORITE, name: x.intl.string(x.t.y3LQCG), stickers: a },
                        {
                            type: I.Z2.RECENT,
                            id: I.Z2.RECENT,
                            name: x.intl.string(x.t["6hjpXW"]),
                            stickers:
                                m?.filter((t) =>
                                    (0, A.Xw)(t)
                                        ? (p.A.getStickersByGuildId(t.guild_id)?.some((e) => e.id === t.id) ?? !1) &&
                                          (0, h.W$)(t, g, e) !== h.Ux.NONSENDABLE
                                        : (0, A.FD)(t)
                                          ? c.some((e) => e.id === t.pack_id)
                                          : void 0,
                                ) ?? [],
                        },
                        ...j,
                        ...t,
                    ];
                }, [c, a, m, j, g, e]);
            })(e);
            return i.useMemo(
                () => t.filter((e) => e.type === I.Z2.EMPTY_GUILD_UPSELL || e.stickers.length > 0, []),
                [t],
            );
        },
    },
);
