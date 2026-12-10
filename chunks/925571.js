i.d(e, { default: () => S });
var n = i(477900);
i(582128);
var a = i(87719),
    o = i(968969),
    c = i(620295),
    s = i(617020),
    r = i(403581),
    l = i(964486),
    d = i(793574),
    p = i(688810),
    u = i(495867),
    _ = i(129230),
    b = i(927578),
    g = i(694080),
    A = i(82498),
    f = i(423814),
    E = i(77528),
    U = i(783420),
    D = i(572079),
    k = i(511484),
    C = i(682901),
    L = i(652215),
    O = i(792996);
let M = C.pe.TIER_2,
    v = { page: L.liQ.PREMIUM_UPSELL_MODAL_VIDEO_BACKGROUNDS, object: L.ZSU.BUTTON_CTA };
function y(t) {
    let { analyticsSource: e, subtitle: i, onViewAllPerks: a, onClose: o, ...c } = t,
        y = (0, E.V)(),
        I = (0, b.LE)(y, M),
        R = (0, f.O)(),
        { analyticsLocations: S } = (0, p.Ay)(d.A.PREMIUM_UPSELL_MODAL),
        h = O.intl.string(O.t.pj0XBN);
    null != I
        ? (h = I)
        : (0, k.U9)(R, M) && null != R && (h = O.intl.formatToPlainString(O.t.bkQ4bH, { percent: R.discount.amount }));
    let { buttonText: T, disabled: m } = (0, D.A)({ subscriptionTier: M, buttonTextOverride: h });
    return (
        (0, l.Ay)(() => {
            (_.default.track(L.HAw.PREMIUM_UPSELL_VIEWED, {
                type: C.e.VIDEO_BACKGROUNDS_MODAL,
                source: e,
                location: v,
                location_stack: S,
                sku_id: M,
                voice_guild_id: u.A.getGuildId() ?? null,
            }),
                (0, g.sq)(L.U7l.PREMIUM_UPSELL_VIEWED, S, () => (0, A.uq)(C.e.VIDEO_BACKGROUNDS_MODAL)));
        }),
        (0, n.jsx)(U.A, {
            subscriptionTier: M,
            premiumModalAnalyticsLocation: v,
            onClick: o,
            children: (t) => {
                let { onClick: e } = t;
                return (0, n.jsx)(s.k, {
                    ...c,
                    onClose: o,
                    title: O.intl.string(O.t.fHqiDW),
                    subtitle: i,
                    graphic: {
                        type: "image",
                        src: "https://cdn.discordapp.com/assets/content/bb6cef786066b656da1254585792bb6df2c9a0e7f8b2ad8518df13427536644c.svg",
                    },
                    gradientColor: "nitro-pink",
                    badge: null != I ? { type: "free_trial", variant: "expressive" } : void 0,
                    actions: [
                        { text: O.intl.string(O.t.ZnqyZ2), variant: "secondary", size: "md", onClick: a },
                        { text: T, variant: "expressive", size: "md", icon: r.NitroWheelIcon, disabled: m, onClick: e },
                    ],
                });
            },
        })
    );
}
var I = i(214754),
    R = i(960329);
function S(t) {
    let { onClose: e, analyticsSource: i, onLearnMore: s, ...r } = t,
        l = o.HW.useConfig({ location: "video_background_roadblock" }),
        d = c.R.useConfig({ location: "video_background_roadblock" }, { autoTrackExposure: !l });
    function p() {
        (s?.(), e(), (0, a.e)());
    }
    let u = C.pe.TIER_2,
        _ = O.intl.format(O.t.hDMlqD, { onLearnMore: p });
    return d && !l
        ? (0, n.jsx)(y, { ...r, onClose: e, analyticsSource: i, subtitle: _, onViewAllPerks: p })
        : (0, n.jsx)(I.A, {
              artURL: "https://cdn.discordapp.com/assets/content/2d563ce5f261ca4793e70ca87ccd10fd2b224ba302a5cd36414a5e4b4a374725.svg",
              brandRefresh: l
                  ? {
                        appearance: "video-background",
                        graphic: {
                            type: "image",
                            src: "https://cdn.discordapp.com/assets/content/23197646a32c50a0567843254b454f9364f63488e409760a48fcef695e177401.svg",
                            aspectRatio: "6/4",
                        },
                        subtitle: O.intl.string(O.t["3AhdkK"]),
                        secondaryCTA: O.intl.string(O.t.ZnqyZ2),
                        onSecondaryClick: () => {
                            (s?.(), (0, a.x)(e));
                        },
                    }
                  : void 0,
              artContainerClassName: R.z,
              type: C.e.VIDEO_BACKGROUNDS_MODAL,
              title: O.intl.string(O.t.fHqiDW),
              body: _,
              glowUp: _,
              analyticsSource: i,
              analyticsLocation: { page: L.liQ.PREMIUM_UPSELL_MODAL_VIDEO_BACKGROUNDS, object: L.ZSU.BUTTON_CTA },
              onClose: e,
              subscriptionTier: u,
              ...r,
          });
}
