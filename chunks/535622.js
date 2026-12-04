var i = n(477900),
    l = n(582128),
    s = n(406810),
    r = n(27232),
    a = n(369606),
    o = n(460905),
    c = n(413249),
    u = n(141060),
    d = n(687966),
    m = n(115979),
    f = n(524501),
    h = n(926268),
    g = n(138134),
    E = n(403581),
    I = n(732139);
let p = l.memo(function (e) {
    let { categoryId: t, ...n } = e,
        l = (function (e) {
            switch (e) {
                case I.R2.RECENT:
                    return s.ClockIcon;
                case I.R2.FAVORITES:
                    return r.StarIcon;
                case I.R2.TOP_GUILD_EMOJI:
                    return a.TrophyIcon;
                case I.R2.PEOPLE:
                    return o.ReactionIcon;
                case I.R2.NATURE:
                    return c.NatureIcon;
                case I.R2.FOOD:
                    return u.FoodIcon;
                case I.R2.ACTIVITY:
                    return d.GameControllerIcon;
                case I.R2.TRAVEL:
                    return m.BicycleIcon;
                case I.R2.OBJECTS:
                    return f.ObjectIcon;
                case I.R2.SYMBOLS:
                    return h.HeartIcon;
                case I.R2.FLAGS:
                    return g.FlagIcon;
                case I.R2.PREMIUM_UPSELL:
                    return E.NitroWheelIcon;
                default:
                    return;
            }
        })(t);
    return null == l ? null : (0, i.jsx)(l, { color: "currentColor", ...n });
});
n.d(t, {}, { A: p });
