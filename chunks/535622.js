var i = n(477900),
    s = n(582128),
    l = n(406810),
    r = n(27232),
    o = n(369606),
    a = n(460905),
    c = n(413249),
    u = n(141060),
    d = n(687966),
    m = n(115979),
    E = n(524501),
    f = n(926268),
    I = n(138134),
    g = n(403581),
    h = n(732139);
let A = s.memo(function (e) {
    let { categoryId: t, ...n } = e,
        s = (function (e) {
            switch (e) {
                case h.R2.RECENT:
                    return l.ClockIcon;
                case h.R2.FAVORITES:
                    return r.StarIcon;
                case h.R2.TOP_GUILD_EMOJI:
                    return o.TrophyIcon;
                case h.R2.PEOPLE:
                    return a.ReactionIcon;
                case h.R2.NATURE:
                    return c.NatureIcon;
                case h.R2.FOOD:
                    return u.FoodIcon;
                case h.R2.ACTIVITY:
                    return d.GameControllerIcon;
                case h.R2.TRAVEL:
                    return m.BicycleIcon;
                case h.R2.OBJECTS:
                    return E.ObjectIcon;
                case h.R2.SYMBOLS:
                    return f.HeartIcon;
                case h.R2.FLAGS:
                    return I.FlagIcon;
                case h.R2.PREMIUM_UPSELL:
                    return g.NitroWheelIcon;
                default:
                    return;
            }
        })(t);
    return null == s ? null : (0, i.jsx)(s, { color: "currentColor", ...n });
});
n.d(t, {}, { A: A });
