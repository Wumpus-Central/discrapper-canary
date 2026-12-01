a.d(t, { default: () => l });
var o = a(477900);
a(582128);
var c = a(87719),
    n = a(968969),
    r = a(214754),
    i = a(682901),
    s = a(652215),
    p = a(792996),
    d = a(787452);
function l(e) {
    let { onClose: t, source: a, ...l } = e,
        f = n.Qg.useConfig({ location: "per_server_profile_roadblock" }),
        _ = p.intl.format(p.t.WMO9po, {
            onAndMore: function () {
                (t(), (0, c.e)());
            },
        });
    return (0, o.jsx)(r.A, {
        artURL: "https://cdn.discordapp.com/assets/content/cebaa07ffa781bd4cb680a3dcfeb8fe4a6efc48bfb7fc4c80068e875049e2961.png",
        brandRefresh: f
            ? {
                  appearance: "per-server-profile",
                  graphic: { type: "image", src: d.A, aspectRatio: "16/9" },
                  subtitle: p.intl.string(p.t.F7sgFH),
                  secondaryCTA: p.intl.string(p.t["ETE/oC"]),
                  onSecondaryClick: t,
              }
            : void 0,
        type: i.e.PREMIUM_GUILD_IDENTITY_MODAL,
        title: p.intl.string(f ? p.t.dMaDFX : p.t.kOEBKP),
        body: _,
        glowUp: _,
        analyticsSource: a,
        analyticsLocation: { section: s.JJy.PREMIUM_GUILD_MEMBER_PROFILE_UPSELL_MODAL, object: s.ZSU.BUTTON_CTA },
        onClose: t,
        ...l,
    });
}
