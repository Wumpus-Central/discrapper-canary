var i = n(477900),
    l = n(582128),
    s = n(406810),
    r = n(27232),
    o = n(369606),
    a = n(460905),
    c = n(413249),
    u = n(141060),
    d = n(687966),
    m = n(115979),
    f = n(524501),
    h = n(926268),
    g = n(138134),
    E = n(403581),
    p = n(732139);
let I = l.memo(function (e) {
    let { categoryId: t, ...n } = e,
        l = (function (e) {
            switch (e) {
                case p.R2.RECENT:
                    return s.ClockIcon;
                case p.R2.FAVORITES:
                    return r.StarIcon;
                case p.R2.TOP_GUILD_EMOJI:
                    return o.TrophyIcon;
                case p.R2.PEOPLE:
                    return a.ReactionIcon;
                case p.R2.NATURE:
                    return c.NatureIcon;
                case p.R2.FOOD:
                    return u.FoodIcon;
                case p.R2.ACTIVITY:
                    return d.GameControllerIcon;
                case p.R2.TRAVEL:
                    return m.BicycleIcon;
                case p.R2.OBJECTS:
                    return f.ObjectIcon;
                case p.R2.SYMBOLS:
                    return h.HeartIcon;
                case p.R2.FLAGS:
                    return g.FlagIcon;
                case p.R2.PREMIUM_UPSELL:
                    return E.NitroWheelIcon;
                default:
                    return;
            }
        })(t);
    return null == l ? null : (0, i.jsx)(l, { color: "currentColor", ...n });
});
n.d(t, {}, { A: I });
