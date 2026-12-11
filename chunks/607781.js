(n.d(t, { A: () => m }), n(321073));
var i,
    r = n(477900),
    a = n(582128),
    s = n(43990),
    l = n(477782),
    o = n(265872),
    d = n(165862),
    c = n(900797),
    u = n(847374),
    _ = n(964486),
    E = n(37948),
    A = n(129230),
    f = n(652215),
    h = (((i = {}).PRIMARY = "primary"), (i.SECONDARY = "secondary"), i);
function I(e) {
    let { analyticsLocations: t, distributor: n, gameId: i, level: r } = e;
    A.default.track(f.HAw.PLAY_CTA_IMPRESSION, { location_stack: t, distributor: n, game_id: i, level: r });
}
var p = n(146587);
function m(e) {
    let {
            distributorCTAConfigs: t,
            applicationId: n,
            analyticsLocations: i,
            buttonVariant: m = "secondary",
            fullWidth: g = !0,
            stopPropagation: T = !1,
            onAction: S,
            onClose: N,
        } = e,
        C = (0, E.A)(),
        O = a.useRef(null),
        [R, y] = a.useState(!1);
    if (
        ((0, _.Ay)(() => {
            0 !== t.length &&
                (!(function (e) {
                    let { analyticsLocations: t, gameId: n, distributors: i } = e;
                    A.default.track(f.HAw.PLAY_CTA_DISPLAYED, { location_stack: t, game_id: n, distributors: i });
                })({
                    analyticsLocations: i,
                    gameId: n,
                    distributors: t.map((e) => {
                        let { ctaConfig: t } = e;
                        return t.distributor;
                    }),
                }),
                1 === t.length &&
                    I({ analyticsLocations: i, distributor: t[0].ctaConfig.distributor, gameId: n, level: h.PRIMARY }));
        }),
        0 === t.length)
    )
        return null;
    function L(e, t, r, a) {
        (!(function (e) {
            let { analyticsLocations: t, distributor: n, gameId: i, level: r } = e;
            A.default.track(f.HAw.PLAY_CTA_CLICKED, { location_stack: t, distributor: n, game_id: i, level: r });
        })({ analyticsLocations: i, distributor: t, gameId: n, level: a }),
            S?.({ action: r }),
            N?.(),
            C(e));
    }
    if (1 === t.length) {
        let { ctaConfig: e, skuId: n } = t[0];
        return (0, r.jsx)(s.$, {
            variant: m,
            size: "sm",
            icon: e.icon,
            text: e.getLabel(),
            fullWidth: g,
            onClick: (t) => {
                (T && t.stopPropagation(), L(e.getStoreUrl(n), e.distributor, e.analyticsAction, h.PRIMARY));
            },
        });
    }
    let b = t.flatMap((e, t) => {
        let { ctaConfig: n, skuId: i } = e,
            a = [];
        return (
            t > 0 && a.push((0, r.jsx)(l.bX, {}, `sep-${n.distributor}`)),
            a.push(
                (0, r.jsx)(
                    l.Dr,
                    {
                        id: `distributor-${n.distributor}`,
                        label: n.getStoreName(),
                        iconLeft: n.icon,
                        leadingAccessory: { type: "icon", icon: n.icon },
                        action: () => L(n.getStoreUrl(i), n.distributor, n.analyticsAction, h.SECONDARY),
                    },
                    n.distributor,
                ),
            ),
            a
        );
    });
    return (0, r.jsx)(o.Y, {
        targetElementRef: O,
        position: "bottom",
        onRequestOpen: function () {
            for (let { ctaConfig: e } of (y(!0), t))
                I({ analyticsLocations: i, distributor: e.distributor, gameId: n, level: h.SECONDARY });
        },
        onRequestClose: () => y(!1),
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, r.jsx)("div", {
                onClick: (e) => e.stopPropagation(),
                style: { width: "fit-content", minWidth: O.current?.offsetWidth },
                children: (0, r.jsx)(d.W, {
                    "data-menu-migrated": !0,
                    navId: "play-on-distributor-menu",
                    onClose: t,
                    onSelect: void 0,
                    "aria-label": p.intl.string(p.t["3XhYOS"]),
                    children: (0, r.jsx)(l.rX, { children: b }),
                }),
            });
        },
        children: (e) =>
            (0, r.jsx)(s.$, {
                buttonRef: O,
                variant: m,
                size: "sm",
                icon: R ? c.ChevronSmallUpIcon : u.ChevronSmallDownIcon,
                iconPosition: "end",
                text: p.intl.string(p.t.nSHoxC),
                fullWidth: g,
                ...e,
                onClick: (t) => {
                    (T && t.stopPropagation(), e.onClick?.(t));
                },
            }),
    });
}
